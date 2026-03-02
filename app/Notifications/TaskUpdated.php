<?php

namespace App\Notifications;

use App\Models\Task;
use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class TaskUpdated extends Notification implements ShouldQueue
{
    use Queueable;

    public function __construct(public Task $task, public User $updatedBy, public string $change) {}

    public function via(object $notifiable): array
    {
        return ['mail', 'database'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject("✏️ Tarea actualizada: {$this->task->title}")
            ->greeting("Hola {$notifiable->name},")
            ->line("**{$this->updatedBy->name}** actualizó una tarea compartida contigo.")
            ->line("**{$this->task->title}**")
            ->line("Cambio: {$this->change}")
            ->action('Ver tarea', url('/tasks'))
            ->line('FinanzasApp — Tu gestor financiero personal.');
    }

    public function toArray(object $notifiable): array
    {
        return [
            'type'    => 'task_updated',
            'title'   => "Tarea actualizada: {$this->task->title}",
            'message' => "{$this->updatedBy->name}: {$this->change}",
            'url'     => '/tasks',
            'icon'    => 'edit',
        ];
    }
}
