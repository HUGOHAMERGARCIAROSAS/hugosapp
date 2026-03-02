<?php

namespace App\Policies;

use App\Models\Task;
use App\Models\User;

class TaskPolicy
{
    // Solo el creador puede editar o eliminar la tarea
    public function update(User $user, Task $task): bool
    {
        return $user->id === $task->created_by;
    }

    public function delete(User $user, Task $task): bool
    {
        return $user->id === $task->created_by;
    }

    // Cualquier participante puede ver la tarea
    public function view(User $user, Task $task): bool
    {
        return $task->users()->where('users.id', $user->id)->exists();
    }
}
