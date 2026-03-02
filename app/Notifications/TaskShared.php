<?php

namespace App\Notifications;

use App\Models\Task;
use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class TaskShared extends Notification implements ShouldQueue
{
    use Queueable;

    public function __construct(public Task $task, public User $sharedBy) {}

    public function via(object $notifiable): array
    {
        return ['mail', 'database'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject("🤝 {$this->sharedBy->name} te compartió una tarea")
            ->greeting("Hola {$notifiable->name},")
            ->line("**{$this->sharedBy->name}** te ha invitado a colaborar en una tarea.")
            ->line("**{$this->task->title}**")
            ->when($this->task->description, fn($m) => $m->line($this->task->description))
            ->when($this->task->due_date, fn($m) => $m->line("Fecha límite: " . $this->task->due_date->format('d/m/Y')))
            ->action('Ver tarea', url('/tasks'))
            ->line('FinanzasApp — Tu gestor financiero personal.');
    }

    public function toArray(object $notifiable): array
    {
        return [
            'type'    => 'task_shared',
            'title'   => "{$this->sharedBy->name} te compartió una tarea",
            'message' => $this->task->title,
            'url'     => '/tasks',
            'icon'    => 'users',
        ];
    }
}
