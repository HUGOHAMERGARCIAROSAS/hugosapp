import { useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { router, useForm } from '@inertiajs/react';

const TYPE_LABELS = { income: 'Ingreso', expense: 'Gasto', task: 'Tarea', wishlist: 'Wishlist' };
const TYPE_COLORS = {
    income:  'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    expense: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
    task:    'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400',
    wishlist:'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400',
};

const PRESET_COLORS = [
    '#10b981','#06b6d4','#8b5cf6','#f59e0b','#3b82f6',
    '#ef4444','#ec4899','#6366f1','#f97316','#14b8a6',
    '#a855f7','#84cc16','#0ea5e9','#d946ef','#fb923c',
];

function Modal({ open, onClose, title, children }) {
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
            <div className="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md p-6 border border-slate-200 dark:border-gray-700">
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

function CategoryForm({ form, onSubmit, onCancel }) {
    return (
        <form onSubmit={onSubmit} className="space-y-4">
            <div>
                <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Nombre</label>
                <input
                    type="text"
                    value={form.data.name}
                    onChange={e => form.setData('name', e.target.value)}
                    placeholder="Ej: Alimentación"
                    className="mt-1 w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
                {form.errors.name && <p className="text-xs text-red-500 mt-1">{form.errors.name}</p>}
            </div>

            <div>
                <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Tipo</label>
                <div className="grid grid-cols-2 gap-2 mt-1">
                    {Object.entries(TYPE_LABELS).map(([val, label]) => (
                        <button
                            key={val}
                            type="button"
                            onClick={() => form.setData('type', val)}
                            className={`py-2 rounded-xl text-sm font-medium transition-all border-2 ${
                                form.data.type === val
                                    ? 'border-violet-500 bg-violet-50 dark:bg-violet-900/20 text-violet-600 dark:text-violet-400'
                                    : 'border-slate-200 dark:border-gray-700 text-slate-500 dark:text-gray-400 hover:border-slate-300'
                            }`}
                        >
                            {label}
                        </button>
                    ))}
                </div>
                {form.errors.type && <p className="text-xs text-red-500 mt-1">{form.errors.type}</p>}
            </div>

            <div>
                <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Color</label>
                <div className="flex flex-wrap gap-2 mt-2">
                    {PRESET_COLORS.map(color => (
                        <button
                            key={color}
                            type="button"
                            onClick={() => form.setData('color', color)}
                            className={`w-7 h-7 rounded-full transition-transform hover:scale-110 ${form.data.color === color ? 'ring-2 ring-offset-2 ring-violet-500 scale-110' : ''}`}
                            style={{ backgroundColor: color }}
                        />
                    ))}
                </div>
                <div className="flex items-center gap-2 mt-2">
                    <div className="w-7 h-7 rounded-full border border-slate-200 dark:border-gray-700" style={{ backgroundColor: form.data.color }} />
                    <input
                        type="text"
                        value={form.data.color}
                        onChange={e => form.setData('color', e.target.value)}
                        placeholder="#000000"
                        className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                </div>
                {form.errors.color && <p className="text-xs text-red-500 mt-1">{form.errors.color}</p>}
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

export default function CategoriesIndex({ categories }) {
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing]     = useState(null);
    const [filterType, setFilterType] = useState('');

    const form = useForm({ name: '', type: 'expense', color: '#6366f1', icon: '' });

    const openCreate = () => { form.reset(); form.setData({ type: 'expense', color: '#6366f1' }); setEditing(null); setShowModal(true); };
    const openEdit   = (c) => { form.setData({ name: c.name, type: c.type, color: c.color, icon: c.icon ?? '' }); setEditing(c); setShowModal(true); };
    const closeModal = () => { setShowModal(false); setEditing(null); form.reset(); };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editing) {
            form.put(`/categories/${editing.id}`, { onSuccess: closeModal });
        } else {
            form.post('/categories', { onSuccess: closeModal });
        }
    };

    const handleDelete = (id) => {
        if (confirm('¿Eliminar esta categoría? Los registros asociados quedarán sin categoría.')) {
            router.delete(`/categories/${id}`);
        }
    };

    const filtered = filterType ? categories.filter(c => c.type === filterType) : categories;

    const counts = categories.reduce((acc, c) => { acc[c.type] = (acc[c.type] || 0) + 1; return acc; }, {});

    return (
        <AppLayout title="Categorías">
            <div className="max-w-4xl mx-auto space-y-5">

                {/* Stats por tipo */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {Object.entries(TYPE_LABELS).map(([type, label]) => {
                        const dotColor = type === 'income' ? '#10b981' : type === 'expense' ? '#ef4444' : type === 'task' ? '#8b5cf6' : '#ec4899';
                        return (
                            <div key={type} className="bg-white dark:bg-gray-900 rounded-2xl border border-slate-200 dark:border-gray-800 p-4 flex items-center gap-3">
                                <div className="w-9 h-9 rounded-xl flex-shrink-0 flex items-center justify-center" style={{ backgroundColor: dotColor + '22' }}>
                                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: dotColor }} />
                                </div>
                                <div>
                                    <p className="text-xl font-bold text-slate-800 dark:text-white">{counts[type] ?? 0}</p>
                                    <p className="text-xs text-slate-500 dark:text-gray-400">{label}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Filtros y botón */}
                <div className="flex items-center gap-3 flex-wrap">
                    <div className="flex gap-2 flex-wrap">
                        {[['', 'Todas'], ...Object.entries(TYPE_LABELS)].map(([val, label]) => (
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

                {/* Grid de categorías */}
                {filtered.length === 0 ? (
                    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-slate-200 dark:border-gray-800 text-center py-16 text-slate-400 dark:text-gray-500">
                        <p className="text-4xl mb-3">🏷️</p>
                        <p className="text-sm">No hay categorías en este tipo</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {filtered.map(cat => (
                            <div key={cat.id} className="bg-white dark:bg-gray-900 rounded-2xl border border-slate-200 dark:border-gray-800 p-4 flex items-center gap-3 hover:shadow-md dark:hover:shadow-none transition-all group">
                                {/* Color dot */}
                                <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center" style={{ backgroundColor: cat.color + '22' }}>
                                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: cat.color }} />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-slate-800 dark:text-white truncate">{cat.name}</p>
                                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${TYPE_COLORS[cat.type]}`}>
                                        {TYPE_LABELS[cat.type]}
                                    </span>
                                </div>

                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => openEdit(cat)} className="p-1.5 rounded-lg text-slate-400 hover:text-violet-500 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-colors">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                                    </button>
                                    <button onClick={() => handleDelete(cat.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <Modal open={showModal} onClose={closeModal} title={editing ? 'Editar categoría' : 'Nueva categoría'}>
                <CategoryForm form={form} onSubmit={handleSubmit} onCancel={closeModal} />
            </Modal>
        </AppLayout>
    );
}