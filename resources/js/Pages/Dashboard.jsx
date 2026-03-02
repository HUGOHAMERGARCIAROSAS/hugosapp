import AppLayout from '@/Layouts/AppLayout';
import { Link } from '@inertiajs/react';

const StatCard = ({ label, amount, color, icon, sub }) => (
    <div className={`relative overflow-hidden rounded-2xl p-5 ${color} text-white shadow-lg max-h-32`}>
        <div className="flex items-start justify-between">
            <div>
                <p className="text-sm font-medium opacity-80">{label}</p>
                <p className="text-2xl font-bold mt-1">S/ {Number(amount).toLocaleString('es-PE', { minimumFractionDigits: 2 })}</p>
                {sub && <p className="text-xs opacity-70 mt-1">{sub}</p>}
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                {icon}
            </div>
        </div>
        {/* Decorative circle */}
        <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-white/10" />
    </div>
);

const TaskItem = ({ task }) => {
    const priorityColor = {
        high:   'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
        medium: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400',
        low:    'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
    };

    return (
        <div className="flex items-center gap-3 py-3 border-b border-slate-100 dark:border-gray-800 last:border-0">
            <div className={`w-2 h-2 rounded-full flex-shrink-0 ${task.priority === 'high' ? 'bg-red-500' : task.priority === 'medium' ? 'bg-amber-500' : 'bg-green-500'}`} />
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-700 dark:text-gray-200 truncate">{task.title}</p>
                {task.due_date && (
                    <p className="text-xs text-slate-400 dark:text-gray-500">Vence: {new Date(task.due_date).toLocaleDateString('es-PE')}</p>
                )}
            </div>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${priorityColor[task.priority]}`}>
                {task.priority === 'high' ? 'Alta' : task.priority === 'medium' ? 'Media' : 'Baja'}
            </span>
        </div>
    );
};

const PaymentItem = ({ payment }) => {
    const daysLeft = Math.ceil((new Date(payment.next_due_date) - new Date()) / (1000 * 60 * 60 * 24));
    const isUrgent = daysLeft <= 3;

    return (
        <div className="flex items-center gap-3 py-3 border-b border-slate-100 dark:border-gray-800 last:border-0">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${isUrgent ? 'bg-red-100 dark:bg-red-900/30' : 'bg-violet-100 dark:bg-violet-900/30'}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={`w-4 h-4 ${isUrgent ? 'text-red-500' : 'text-violet-500'}`}>
                    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l4 2" />
                </svg>
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-700 dark:text-gray-200 truncate">{payment.name}</p>
                <p className="text-xs text-slate-400 dark:text-gray-500">
                    {daysLeft === 0 ? '¡Vence hoy!' : daysLeft < 0 ? 'Vencido' : `En ${daysLeft} día${daysLeft !== 1 ? 's' : ''}`}
                </p>
            </div>
            {payment.amount && (
                <span className="text-sm font-semibold text-slate-700 dark:text-gray-200">
                    S/ {Number(payment.amount).toFixed(2)}
                </span>
            )}
        </div>
    );
};

export default function Dashboard({ summary, pendingTasks, upcomingPayments, wishlistCount }) {
    return (
        <AppLayout title="Dashboard">
            <div className="max-w-6xl mx-auto space-y-6">

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <StatCard
                        label="Ingresos del mes"
                        amount={summary?.income ?? 0}
                        color="bg-gradient-to-br from-emerald-500 to-teal-600"
                        sub="Este mes"
                        icon={<svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2} className="w-5 h-5"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>}
                    />
                    <StatCard
                        label="Gastos del mes"
                        amount={summary?.expense ?? 0}
                        color="bg-gradient-to-br from-rose-500 to-pink-600"
                        sub="Este mes"
                        icon={<svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2} className="w-5 h-5"><path d="M20 12V22H4V12"/><path d="M22 7H2v5h20V7z"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>}
                    />
                    <StatCard
                        label="Balance"
                        amount={summary?.balance ?? 0}
                        color={summary?.balance >= 0 ? 'bg-gradient-to-br from-violet-500 to-indigo-600' : 'bg-gradient-to-br from-orange-500 to-red-600'}
                        sub={summary?.balance >= 0 ? 'Positivo ✓' : 'Negativo ✗'}
                        icon={<svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2} className="w-5 h-5"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>}
                    />
                </div>

                {/* Contenido principal */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* Tareas pendientes */}
                    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-slate-200 dark:border-gray-800 p-5">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="font-semibold text-slate-800 dark:text-white">Tareas pendientes</h2>
                            <Link href="/tasks" className="text-xs text-violet-500 hover:text-violet-600 font-medium">Ver todas →</Link>
                        </div>
                        {pendingTasks?.length > 0 ? (
                            pendingTasks.slice(0, 5).map(task => <TaskItem key={task.id} task={task} />)
                        ) : (
                            <p className="text-sm text-slate-400 dark:text-gray-500 text-center py-6">Sin tareas pendientes 🎉</p>
                        )}
                    </div>

                    {/* Pagos próximos */}
                    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-slate-200 dark:border-gray-800 p-5">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="font-semibold text-slate-800 dark:text-white">Pagos próximos</h2>
                            <Link href="/recurring-payments" className="text-xs text-violet-500 hover:text-violet-600 font-medium">Ver todos →</Link>
                        </div>
                        {upcomingPayments?.length > 0 ? (
                            upcomingPayments.slice(0, 5).map(p => <PaymentItem key={p.id} payment={p} />)
                        ) : (
                            <p className="text-sm text-slate-400 dark:text-gray-500 text-center py-6">Sin pagos próximos</p>
                        )}
                    </div>
                </div>

                {/* Quick actions */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                        { label: 'Nueva transacción', href: '/transactions', color: 'from-emerald-500 to-teal-500' },
                        { label: 'Nueva tarea', href: '/tasks', color: 'from-violet-500 to-indigo-500' },
                        { label: 'Pago recurrente', href: '/recurring-payments', color: 'from-amber-500 to-orange-500' },
                        { label: `Wishlist (${wishlistCount ?? 0})`, href: '/wishlist', color: 'from-rose-500 to-pink-500' },
                    ].map((action) => (
                        <Link
                            key={action.href}
                            href={action.href}
                            className={`bg-gradient-to-br ${action.color} text-white rounded-2xl p-4 text-sm font-medium text-center hover:opacity-90 transition-opacity shadow-md`}
                        >
                            {action.label}
                        </Link>
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}