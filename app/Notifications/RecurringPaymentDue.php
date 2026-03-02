<?php

namespace App\Notifications;

use App\Models\RecurringPayment;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class RecurringPaymentDue extends Notification implements ShouldQueue
{
    use Queueable;

    public function __construct(public RecurringPayment $payment) {}

    public function via(object $notifiable): array
    {
        return ['mail', 'database'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        $daysLeft = now()->diffInDays($this->payment->next_due_date, false);
        $daysText = $daysLeft === 0 ? 'hoy' : "en {$daysLeft} día(s)";

        return (new MailMessage)
            ->subject("⏰ Pago próximo: {$this->payment->name}")
            ->greeting("Hola {$notifiable->name},")
            ->line("Tu pago **{$this->payment->name}** vence {$daysText}.")
            ->when($this->payment->amount, fn($m) => $m->line("Monto: S/ " . number_format($this->payment->amount, 2)))
            ->line("Fecha de vencimiento: " . $this->payment->next_due_date->format('d/m/Y'))
            ->action('Ver pagos recurrentes', url('/recurring-payments'))
            ->line('FinanzasApp — Tu gestor financiero personal.');
    }

    public function toArray(object $notifiable): array
    {
        return [
            'type'    => 'recurring_payment_due',
            'title'   => "Pago próximo: {$this->payment->name}",
            'message' => "Vence el {$this->payment->next_due_date->format('d/m/Y')}" . ($this->payment->amount ? " · S/ " . number_format($this->payment->amount, 2) : ''),
            'url'     => '/recurring-payments',
            'icon'    => 'clock',
        ];
    }
}
