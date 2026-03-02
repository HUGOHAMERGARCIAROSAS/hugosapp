import { useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { router, useForm } from '@inertiajs/react';

const TYPES = { income: 'Ingreso', expense: 'Gasto' };
const TYPE_COLORS = {
    income:  'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    expense: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
};

function Modal({ open, onClose, title, children }) {
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
            <div className="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md p-6 border border-slate-200 dark:border-gray-700">
                <div className="flex items-center justify-between mb-5">
                    <h2 className="font-bold text-slate-800 dark:text-white text-lg">{title}</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-gray-200">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
                            <path d="M18 6 6 18M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                {children}
            </div>
        </div>
    );
}

function TransactionForm({ form, categories, onSubmit, onCancel }) {
    return (
        <form onSubmit={onSubmit} className="space-y-4">
            {/* Tipo */}
            <div className="grid grid-cols-2 gap-2">
                {['income', 'expense'].map(t => (
                    <button
                        key={t}
                        type="button"
                        onClick={() => form.setData('type', t)}
                        className={`py-2.5 rounded-xl text-sm font-semibold transition-all border-2 ${
                            form.data.type === t
                                ? t === 'income'
                                    ? 'bg-emerald-500 border-emerald-500 text-white'
                                    : 'bg-rose-500 border-rose-500 text-white'
                                : 'border-slate-200 dark:border-gray-700 text-slate-500 dark:text-gray-400 hover:border-slate-300'
                        }`}
                    >
                        {t === 'income' ? '↑ Ingreso' : '↓ Gasto'}
                    </button>
                ))}
            </div>
            {form.errors.type && <p className="text-xs text-red-500">{form.errors.type}</p>}

            {/* Descripción */}
            <div>
                <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Descripción</label>
                <input
                    type="text"
                    value={form.data.description}
                    onChange={e => form.setData('description', e.target.value)}
                    placeholder="Ej: Pago de luz"
                    className="mt-1 w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
                {form.errors.description && <p className="text-xs text-red-500 mt-1">{form.errors.description}</p>}
            </div>

            {/* Monto y fecha */}
            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Monto (S/)</label>
                    <input
                        type="number"
                        step="0.01"
                        min="0.01"
                        value={form.data.amount}
                        onChange={e => form.setData('amount', e.target.value)}
                        placeholder="0.00"
                        className="mt-1 w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                    {form.errors.amount && <p className="text-xs text-red-500 mt-1">{form.errors.amount}</p>}
                </div>
                <div>
                    <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Fecha</label>
                    <input
                        type="date"
                        value={form.data.date}
                        onChange={e => form.setData('date', e.target.value)}
                        className="mt-1 w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                    {form.errors.date && <p className="text-xs text-red-500 mt-1">{form.errors.date}</p>}
                </div>
            </div>

            {/* Categoría */}
            <div>
                <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Categoría</label>
                <select
                    value={form.data.category_id}
                    onChange={e => form.setData('category_id', e.target.value)}
                    className="mt-1 w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                >
                    <option value="">Sin categoría</option>
                    {categories
                        .filter(c => c.type === form.data.type)
                        .map(c => <option key={c.id} value={c.id}>{c.name}</option>)
                    }
                </select>
            </div>

            {/* Notas */}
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

            {/* Botones */}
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

export default function TransactionsIndex({ transactions, summary, categories }) {
    const [showModal, setShowModal]   = useState(false);
    const [editing, setEditing]       = useState(null);
    const [filterType, setFilterType] = useState('');

    const form = useForm({
        type: 'expense', description: '', amount: '', date: new Date().toISOString().split('T')[0],
        category_id: '', notes: '',
    });

    const openCreate = () => { form.reset(); form.setData('date', new Date().toISOString().split('T')[0]); setEditing(null); setShowModal(true); };
    const openEdit   = (t) => { form.setData({ type: t.type, description: t.description, amount: t.amount, date: t.date?.split('T')[0] ?? t.date, category_id: t.category_id ?? '', notes: t.notes ?? '' }); setEditing(t); setShowModal(true); };
    const closeModal = () => { setShowModal(false); setEditing(null); form.reset(); };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editing) {
            form.put(`/transactions/${editing.id}`, { onSuccess: closeModal });
        } else {
            form.post('/transactions', { onSuccess: closeModal });
        }
    };

    const handleDelete = (id) => {
        if (confirm('¿Eliminar esta transacción?')) {
            router.delete(`/transactions/${id}`);
        }
    };

    const filtered = filterType ? transactions.data.filter(t => t.type === filterType) : transactions.data;

    return (
        <AppLayout title="Transacciones">
            <div className="max-w-4xl mx-auto space-y-5">

                {/* Resumen */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                        { label: 'Ingresos', amount: summary.income,  color: 'from-emerald-500 to-teal-500' },
                        { label: 'Gastos',   amount: summary.expense, color: 'from-rose-500 to-pink-500' },
                        { label: 'Balance',  amount: summary.balance, color: summary.balance >= 0 ? 'from-violet-500 to-indigo-500' : 'from-orange-500 to-red-500' },
                    ].map(s => (
                        <div key={s.label} className={`bg-gradient-to-br ${s.color} rounded-2xl p-4 text-white shadow-lg`}>
                            <p className="text-xs font-medium opacity-80">{s.label}</p>
                            <p className="text-xl font-bold mt-1">S/ {Number(s.amount).toLocaleString('es-PE', { minimumFractionDigits: 2 })}</p>
                        </div>
                    ))}
                </div>

                {/* Filtros y botón */}
                <div className="flex items-center gap-3">
                    <div className="flex gap-2">
                        {[['', 'Todos'], ['income', 'Ingresos'], ['expense', 'Gastos']].map(([val, label]) => (
                            <button
                                key={val}
                                onClick={() => setFilterType(val)}
                                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${filterType === val ? 'bg-violet-500 text-white' : 'bg-white dark:bg-gray-900 text-slate-600 dark:text-gray-300 border border-slate-200 dark:border-gray-700 hover:bg-slate-50 dark:hover:bg-gray-800'}`}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                    <button onClick={openCreate} className="ml-auto flex items-center gap-2 px-4 py-2 bg-violet-500 hover:bg-violet-600 text-white rounded-xl text-sm font-semibold transition-colors shadow-md shadow-violet-500/30">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-4 h-4"><path d="M12 5v14M5 12h14"/></svg>
                        Nueva
                    </button>
                </div>

                {/* Lista */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl border border-slate-200 dark:border-gray-800 overflow-hidden">
                    {filtered.length === 0 ? (
                        <div className="text-center py-16 text-slate-400 dark:text-gray-500">
                            <p className="text-4xl mb-3">💸</p>
                            <p className="text-sm">No hay transacciones aún</p>
                        </div>
                    ) : (
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-slate-100 dark:border-gray-800">
                                    <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Descripción</th>
                                    <th className="text-left px-3 py-3 text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide hidden sm:table-cell">Categoría</th>
                                    <th className="text-left px-3 py-3 text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide hidden md:table-cell">Fecha</th>
                                    <th className="text-right px-3 py-3 text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Monto</th>
                                    <th className="px-4 py-3" />
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-gray-800">
                                {filtered.map(t => (
                                    <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-gray-800/50 transition-colors">
                                        <td className="px-5 py-3.5">
                                            <div className="flex items-center gap-3">
                                                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${TYPE_COLORS[t.type]}`}>
                                                    {TYPES[t.type]}
                                                </span>
                                                <span className="text-sm text-slate-700 dark:text-gray-200 font-medium truncate max-w-[150px]">{t.description}</span>
                                            </div>
                                        </td>
                                        <td className="px-3 py-3.5 hidden sm:table-cell">
                                            <span className="text-xs text-slate-500 dark:text-gray-400">{t.category?.name ?? '—'}</span>
                                        </td>
                                        <td className="px-3 py-3.5 hidden md:table-cell">
                                            <span className="text-xs text-slate-500 dark:text-gray-400">{new Date(t.date).toLocaleDateString('es-PE')}</span>
                                        </td>
                                        <td className="px-3 py-3.5 text-right">
                                            <span className={`text-sm font-bold ${t.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                                                {t.type === 'income' ? '+' : '-'} S/ {Number(t.amount).toFixed(2)}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <div className="flex items-center gap-2 justify-end">
                                                <button onClick={() => openEdit(t)} className="p-1.5 rounded-lg text-slate-400 hover:text-violet-500 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-colors">
                                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                                                </button>
                                                <button onClick={() => handleDelete(t.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors">
                                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* Paginación */}
                {transactions.last_page > 1 && (
                    <div className="flex justify-center gap-2">
                        {transactions.links.map((link, i) => (
                            <button
                                key={i}
                                onClick={() => link.url && router.get(link.url)}
                                disabled={!link.url}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                                className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${link.active ? 'bg-violet-500 text-white' : 'bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-700 text-slate-600 dark:text-gray-300 hover:bg-slate-50 disabled:opacity-40'}`}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* Modal */}
            <Modal open={showModal} onClose={closeModal} title={editing ? 'Editar transacción' : 'Nueva transacción'}>
                <TransactionForm form={form} categories={categories} onSubmit={handleSubmit} onCancel={closeModal} />
            </Modal>
        </AppLayout>
    );
}