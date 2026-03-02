<?php

namespace App\Http\Controllers;

use App\Models\Task;
use App\Models\User;
use App\Models\Category;
use App\Notifications\TaskShared;
use App\Notifications\TaskUpdated;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TaskController extends Controller
{
    public function index()
    {
        $tasks = Task::whereHas('users', fn($q) => $q->where('users.id', auth()->id()))
            ->with(['creator', 'users', 'category'])
            ->orderBy('due_date')
            ->get();

        return Inertia::render('Tasks/Index', [
            'tasks'      => $tasks,
            'categories' => Category::where('user_id', auth()->id())->where('type', 'task')->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title'           => 'required|string|max:255',
            'description'     => 'nullable|string',
            'status'          => 'in:pending,in_progress,done,cancelled',
            'priority'        => 'in:low,medium,high',
            'due_date'        => 'nullable|date',
            'reminder_at'     => 'nullable|date',
            'category_id'     => 'nullable|exists:categories,id',
            'collaborators'   => 'nullable|array',
            'collaborators.*' => 'email|exists:users,email',
        ]);

        $task = Task::create([
            ...$validated,
            'created_by' => auth()->id(),
        ]);

        // Agregar creador como owner
        $task->users()->attach(auth()->id(), ['role' => 'owner', 'accepted_at' => now()]);

        // Agregar colaboradores y notificarles
        if (!empty($validated['collaborators'])) {
            foreach ($validated['collaborators'] as $email) {
                $user = User::where('email', $email)->first();
                if ($user && $user->id !== auth()->id()) {
                    $task->users()->attach($user->id, ['role' => 'collaborator']);
                    $user->notify(new TaskShared($task, auth()->user()));
                }
            }
        }

        return back()->with('success', 'Tarea creada.');
    }

    public function update(Request $request, Task $task)
    {
        $this->authorize('update', $task);

        $validated = $request->validate([
            'title'       => 'required|string|max:255',
            'description' => 'nullable|string',
            'status'      => 'in:pending,in_progress,done,cancelled',
            'priority'    => 'in:low,medium,high',
            'due_date'    => 'nullable|date',
            'reminder_at' => 'nullable|date',
            'category_id' => 'nullable|exists:categories,id',
        ]);

        // Detectar cambio de estado para notificar colaboradores
        $statusChanged = $task->status !== ($validated['status'] ?? $task->status);
        $oldStatus     = $task->status;

        if ($validated['status'] === 'done' && $task->status !== 'done') {
            $validated['completed_at'] = now();
        }

        $task->update($validated);

        // Notificar a los demás participantes si cambió el estado
        if ($statusChanged) {
            $statusLabels = ['pending' => 'Pendiente', 'in_progress' => 'En progreso', 'done' => 'Hecho', 'cancelled' => 'Cancelado'];
            $change = "Estado: {$statusLabels[$oldStatus]} → {$statusLabels[$validated['status']]}";

            $task->users()
                ->where('users.id', '!=', auth()->id())
                ->get()
                ->each(fn($user) => $user->notify(new TaskUpdated($task, auth()->user(), $change)));
        }

        return back()->with('success', 'Tarea actualizada.');
    }

    public function destroy(Task $task)
    {
        $this->authorize('delete', $task);
        $task->delete();

        return back()->with('success', 'Tarea eliminada.');
    }
}
