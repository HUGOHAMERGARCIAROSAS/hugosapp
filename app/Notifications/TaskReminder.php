<?php

namespace App\Notifications;

use App\Models\Task;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class TaskReminder extends Notification implements ShouldQueue
{
    use Queueable;

    public function __construct(public Task $task) {}

    public function via(object $notifiable): array
    {
        return ['mail', 'database'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        $priority = match($this->task->priority) {
            'high'   => '🔴 Alta',
            'medium' => '🟡 Media',
            default  => '🟢 Baja',
        };

        return (new MailMessage)
            ->subject("📋 Recordatorio: {$this->task->title}")
            ->greeting("Hola {$notifiable->name},")
            ->line("Tienes una tarea pendiente con recordatorio activo.")
            ->line("**{$this->task->title}**")
            ->line("Prioridad: {$priority}")
            ->when($this->task->due_date, fn($m) => $m->line("Fecha límite: " . $this->task->due_date->format('d/m/Y')))
            ->when($this->task->description, fn($m) => $m->line($this->task->description))
            ->action('Ver tarea', url('/tasks'))
            ->line('FinanzasApp — Tu gestor financiero personal.');
    }

    public function toArray(object $notifiable): array
    {
        return [
            'type'    => 'task_reminder',
            'title'   => "Recordatorio: {$this->task->title}",
            'message' => $this->task->due_date ? "Vence el {$this->task->due_date->format('d/m/Y')}" : 'Tarea pendiente',
            'url'     => '/tasks',
            'icon'    => 'check-square',
        ];
    }
}
