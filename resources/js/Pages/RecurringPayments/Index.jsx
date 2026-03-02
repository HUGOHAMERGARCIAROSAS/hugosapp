import { useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { router, useForm } from '@inertiajs/react';

const FREQUENCY_LABELS = {
    daily: 'Diario', weekly: 'Semanal', monthly: 'Mensual', yearly: 'Anual', custom: 'Personalizado',
};

function Modal({ open, onClose, title, children }) {
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
            <div className="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md p-6 border border-slate-200 dark:border-gray-700 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-5">
                    <h2 className="font-bold text-slate-800 dark:text-white text-lg">{title}</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-gray-200">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5"><path d="M18 6 6 18M6 6l12 12" /></svg>
                    </button>
                </div>
                {children}
            </div>
        </div>
    );
}

function PaymentForm({ form, categories, onSubmit, onCancel }) {
    return (
        <form onSubmit={onSubmit} className="space-y-4">
            <div>
                <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Nombre</label>
                <input
                    type="text"
                    value={form.data.name}
                    onChange={e => form.setData('name', e.target.value)}
                    placeholder="Ej: Recibo de luz"
                    className="mt-1 w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
                {form.errors.name && <p className="text-xs text-red-500 mt-1">{form.errors.name}</p>}
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Monto (S/)</label>
                    <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={form.data.amount}
                        onChange={e => form.setData('amount', e.target.value)}
                        placeholder="0.00 (opcional)"
                        className="mt-1 w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                </div>
                <div>
                    <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Frecuencia</label>
                    <select
                        value={form.data.frequency}
                        onChange={e => form.setData('frequency', e.target.value)}
                        className="mt-1 w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                    >
                        {Object.entries(FREQUENCY_LABELS).map(([val, label]) => (
                            <option key={val} value={val}>{label}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Próximo vencimiento</label>
                    <input
                        type="date"
                        value={form.data.next_due_date}
                        onChange={e => form.setData('next_due_date', e.target.value)}
                        className="mt-1 w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                    {form.errors.next_due_date && <p className="text-xs text-red-500 mt-1">{form.errors.next_due_date}</p>}
                </div>
                <div>
                    <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Recordar (días antes)</label>
                    <input
                        type="number"
                        min="1"
                        max="30"
                        value={form.data.reminder_days_before}
                        onChange={e => form.setData('reminder_days_before', e.target.value)}
                        className="mt-1 w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                </div>
            </div>

            <div>
                <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Categoría</label>
                <select
                    value={form.data.category_id}
                    onChange={e => form.setData('category_id', e.target.value)}
                    className="mt-1 w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                >
                    <option value="">Sin categoría</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
            </div>

            <div>
                <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Notas (opcional)</label>
                <textarea
                    value={form.data.notes}
                    onChange={e => form.setData('notes', e.target.value)}
                    rows={2}
                    placeholder="Observaciones..."
                    className="mt-1 w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none"
                />
            </div>

            <div className="flex gap-3 pt-2">
                <button type="button" onClick={onCancel} className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 text-sm font-medium text-slate-600 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800 transition-colors">
                    Cancelar
                </button>
                <button type="submit" disabled={form.processing} className="flex-1 py-2.5 rounded-xl bg-violet-500 hover:bg-violet-600 text-white text-sm font-semibold transition-colors disabled:opacity-60">
                    {form.processing ? 'Guardando...' : 'Guardar'}
                </button>
            </div>
        </form>
    );
}

function DaysChip({ nextDueDate }) {
    const daysLeft = Math.ceil((new Date(nextDueDate) - new Date()) / (1000 * 60 * 60 * 24));
    const isOverdue  = daysLeft < 0;
    const isToday    = daysLeft === 0;
    const isUrgent   = daysLeft <= 3 && daysLeft >= 0;

    const label = isOverdue ? 'Vencido' : isToday ? '¡Hoy!' : `${daysLeft}d`;
    const color = isOverdue || isToday
        ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
        : isUrgent
            ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400'
            : 'bg-slate-100 text-slate-500 dark:bg-gray-800 dark:text-gray-400';

    return <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${color}`}>{label}</span>;
}

export default function RecurringPaymentsIndex({ payments, categories }) {
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing]     = useState(null);

    const form = useForm({
        name: '', amount: '', frequency: 'monthly', next_due_date: new Date().toISOString().split('T')[0],
        reminder_days_before: 3, category_id: '', notes: '', is_active: true,
    });

    const openCreate = () => { form.reset(); form.setData({ frequency: 'monthly', reminder_days_before: 3, next_due_date: new Date().toISOString().split('T')[0], is_active: true }); setEditing(null); setShowModal(true); };
    const openEdit   = (p) => { form.setData({ name: p.name, amount: p.amount ?? '', frequency: p.frequency, next_due_date: p.next_due_date?.split('T')[0] ?? p.next_due_date, reminder_days_before: p.reminder_days_before, category_id: p.category_id ?? '', notes: p.notes ?? '', is_active: p.is_active }); setEditing(p); setShowModal(true); };
    const closeModal = () => { setShowModal(false); setEditing(null); form.reset(); };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editing) {
            form.put(`/recurring-payments/${editing.id}`, { onSuccess: closeModal });
        } else {
            form.post('/recurring-payments', { onSuccess: closeModal });
        }
    };

    const handleDelete = (id) => {
        if (confirm('¿Eliminar este pago recurrente?')) {
            router.delete(`/recurring-payments/${id}`);
        }
    };

    const toggleActive = (p) => {
        router.patch(`/recurring-payments/${p.id}`, { is_active: !p.is_active }, { preserveScroll: true });
    };

    const active   = payments.filter(p => p.is_active);
    const inactive = payments.filter(p => !p.is_active);

    return (
        <AppLayout title="Pagos Recurrentes">
            <div className="max-w-4xl mx-auto space-y-5">

                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm text-slate-500 dark:text-gray-400">{active.length} activos · {inactive.length} inactivos</p>
                    </div>
                    <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2 bg-violet-500 hover:bg-violet-600 text-white rounded-xl text-sm font-semibold transition-colors shadow-md shadow-violet-500/30">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-4 h-4"><path d="M12 5v14M5 12h14"/></svg>
                        Nuevo pago
                    </button>
                </div>

                {/* Lista activos */}
                {active.length > 0 && (
                    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-slate-200 dark:border-gray-800 overflow-hidden">
                        <div className="px-5 py-3 border-b border-slate-100 dark:border-gray-800">
                            <h2 className="text-sm font-semibold text-slate-700 dark:text-gray-200">Activos</h2>
                        </div>
                        <div className="divide-y divide-slate-100 dark:divide-gray-800">
                            {active.map(p => (
                                <div key={p.id} className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50 dark:hover:bg-gray-800/50 transition-colors">
                                    <div className="w-10 h-10 rounded-xl bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center flex-shrink-0">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5 text-violet-500">
                                            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l4 2" />
                                        </svg>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-slate-700 dark:text-gray-200">{p.name}</p>
                                        <p className="text-xs text-slate-400 dark:text-gray-500">
                                            {FREQUENCY_LABELS[p.frequency]} · {p.category?.name ?? 'Sin categoría'}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <DaysChip nextDueDate={p.next_due_date} />
                                        {p.amount && (
                                            <span className="text-sm font-bold text-slate-700 dark:text-gray-200 hidden sm:block">
                                                S/ {Number(p.amount).toFixed(2)}
                                            </span>
                                        )}
                                        <button onClick={() => openEdit(p)} className="p-1.5 rounded-lg text-slate-400 hover:text-violet-500 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-colors">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                                        </button>
                                        <button onClick={() => toggleActive(p)} className="p-1.5 rounded-lg text-slate-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors" title="Desactivar">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4"><path d="M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636m12.728 12.728L5.636 5.636"/></svg>
                                        </button>
                                        <button onClick={() => handleDelete(p.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Lista inactivos */}
                {inactive.length > 0 && (
                    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-slate-200 dark:border-gray-800 overflow-hidden opacity-60">
                        <div className="px-5 py-3 border-b border-slate-100 dark:border-gray-800">
                            <h2 className="text-sm font-semibold text-slate-500 dark:text-gray-400">Inactivos</h2>
                        </div>
                        <div className="divide-y divide-slate-100 dark:divide-gray-800">
                            {inactive.map(p => (
                                <div key={p.id} className="flex items-center gap-4 px-5 py-4">
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-slate-500 dark:text-gray-400 line-through">{p.name}</p>
                                        <p className="text-xs text-slate-400 dark:text-gray-500">{FREQUENCY_LABELS[p.frequency]}</p>
                                    </div>
                                    <button onClick={() => toggleActive(p)} className="text-xs px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400 font-medium hover:bg-emerald-200 transition-colors">
                                        Reactivar
                                    </button>
                                    <button onClick={() => handleDelete(p.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 transition-colors">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {payments.length === 0 && (
                    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-slate-200 dark:border-gray-800 text-center py-16 text-slate-400 dark:text-gray-500">
                        <p className="text-4xl mb-3">🔔</p>
                        <p className="text-sm">No tienes pagos recurrentes registrados</p>
                    </div>
                )}
            </div>

            <Modal open={showModal} onClose={closeModal} title={editing ? 'Editar pago' : 'Nuevo pago recurrente'}>
                <PaymentForm form={form} categories={categories} onSubmit={handleSubmit} onCancel={closeModal} />
            </Modal>
        </AppLayout>
    );
}