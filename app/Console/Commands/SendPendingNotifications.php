<?php

namespace App\Console\Commands;

use App\Models\RecurringPayment;
use App\Models\Task;
use App\Notifications\RecurringPaymentDue;
use App\Notifications\TaskReminder;
use Illuminate\Console\Command;

class SendPendingNotifications extends Command
{
    protected $signature   = 'notifications:send';
    protected $description = 'Envía notificaciones de pagos próximos y recordatorios de tareas';

    public function handle(): void
    {
        $this->sendPaymentNotifications();
        $this->sendTaskReminders();
        $this->info('Notificaciones enviadas correctamente.');
    }

    private function sendPaymentNotifications(): void
    {
        // Pagos que vencen dentro del rango de reminder_days_before
        $payments = RecurringPayment::with('user')
            ->where('is_active', true)
            ->whereRaw('next_due_date <= DATE_ADD(CURDATE(), INTERVAL reminder_days_before DAY)')
            ->whereRaw('next_due_date >= CURDATE()')
            ->get();

        foreach ($payments as $payment) {
            // Evitar notificación duplicada en el mismo día
            $alreadyNotified = $payment->user->notifications()
                ->where('type', 'App\Notifications\RecurringPaymentDue')
                ->whereDate('created_at', today())
                ->whereJsonContains('data->type', 'recurring_payment_due')
                ->whereRaw("JSON_EXTRACT(data, '$.title') LIKE ?", ["%{$payment->name}%"])
                ->exists();

            if (!$alreadyNotified) {
                $payment->user->notify(new RecurringPaymentDue($payment));
                $this->line("  ✓ Pago: {$payment->name} → {$payment->user->email}");
            }
        }
    }

    private function sendTaskReminders(): void
    {
        // Tareas con reminder_at en los próximos 10 minutos o pasado (no completadas)
        $tasks = Task::with('users')
            ->whereNotNull('reminder_at')
            ->where('reminder_at', '<=', now())
            ->whereNotIn('status', ['done', 'cancelled'])
            ->get();

        foreach ($tasks as $task) {
            foreach ($task->users as $user) {
                $alreadyNotified = $user->notifications()
                    ->where('type', 'App\Notifications\TaskReminder')
                    ->whereDate('created_at', today())
                    ->whereRaw("JSON_EXTRACT(data, '$.title') LIKE ?", ["%{$task->title}%"])
                    ->exists();

                if (!$alreadyNotified) {
                    $user->notify(new TaskReminder($task));
                    $this->line("  ✓ Tarea: {$task->title} → {$user->email}");
                }
            }
        }
    }
}
