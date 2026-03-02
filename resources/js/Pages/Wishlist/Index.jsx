import { useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { router, useForm } from '@inertiajs/react';

const PRIORITY_LABELS = { low: 'Baja', medium: 'Media', high: 'Alta' };
const PRIORITY_COLORS = {
    high:   'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
    medium: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400',
    low:    'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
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

function WishlistForm({ form, categories, onSubmit, onCancel }) {
    return (
        <form onSubmit={onSubmit} className="space-y-4">
            <div>
                <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Nombre</label>
                <input
                    type="text"
                    value={form.data.name}
                    onChange={e => form.setData('name', e.target.value)}
                    placeholder="Ej: Teclado mecánico"
                    className="mt-1 w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
                {form.errors.name && <p className="text-xs text-red-500 mt-1">{form.errors.name}</p>}
            </div>

            <div>
                <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Descripción</label>
                <textarea
                    value={form.data.description}
                    onChange={e => form.setData('description', e.target.value)}
                    rows={2}
                    placeholder="¿Por qué lo quieres?"
                    className="mt-1 w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none"
                />
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Precio estimado (S/)</label>
                    <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={form.data.estimated_price}
                        onChange={e => form.setData('estimated_price', e.target.value)}
                        placeholder="0.00"
                        className="mt-1 w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                </div>
                <div>
                    <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Prioridad</label>
                    <select
                        value={form.data.priority}
                        onChange={e => form.setData('priority', e.target.value)}
                        className="mt-1 w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                    >
                        {Object.entries(PRIORITY_LABELS).map(([val, label]) => (
                            <option key={val} value={val}>{label}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div>
                <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">URL del producto</label>
                <input
                    type="url"
                    value={form.data.url}
                    onChange={e => form.setData('url', e.target.value)}
                    placeholder="https://..."
                    className="mt-1 w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
            </div>

            <div>
                <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Imagen URL (opcional)</label>
                <input
                    type="url"
                    value={form.data.image_url}
                    onChange={e => form.setData('image_url', e.target.value)}
                    placeholder="https://..."
                    className="mt-1 w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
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

export default function WishlistIndex({ items, categories }) {
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing]     = useState(null);
    const [filter, setFilter]       = useState('pending');

    const form = useForm({
        name: '', description: '', estimated_price: '', priority: 'medium',
        url: '', image_url: '', category_id: '',
    });

    const openCreate = () => { form.reset(); form.setData('priority', 'medium'); setEditing(null); setShowModal(true); };
    const openEdit   = (item) => {
        form.setData({
            name: item.name, description: item.description ?? '',
            estimated_price: item.estimated_price ?? '', priority: item.priority,
            url: item.url ?? '', image_url: item.image_url ?? '',
            category_id: item.category_id ?? '',
        });
        setEditing(item);
        setShowModal(true);
    };
    const closeModal = () => { setShowModal(false); setEditing(null); form.reset(); };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editing) {
            form.put(`/wishlist/${editing.id}`, { onSuccess: closeModal });
        } else {
            form.post('/wishlist', { onSuccess: closeModal });
        }
    };

    const handleDelete = (id) => {
        if (confirm('¿Eliminar este ítem?')) router.delete(`/wishlist/${id}`);
    };

    const handlePurchased = (id) => {
        if (confirm('¿Marcar como comprado?')) router.patch(`/wishlist/${id}/purchased`, {}, { preserveScroll: true });
    };

    const pending   = items.filter(i => i.status === 'pending');
    const purchased = items.filter(i => i.status === 'purchased');
    const filtered  = filter === 'pending' ? pending : purchased;

    const totalEstimado = pending.reduce((sum, i) => sum + (Number(i.estimated_price) || 0), 0);

    return (
        <AppLayout title="Wishlist">
            <div className="max-w-4xl mx-auto space-y-5">

                {/* Resumen */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                        { label: 'Por comprar', value: pending.length, color: 'from-rose-500 to-pink-600' },
                        { label: 'Comprados',   value: purchased.length, color: 'from-emerald-500 to-teal-600' },
                        { label: 'Total estimado', value: `S/ ${totalEstimado.toLocaleString('es-PE', { minimumFractionDigits: 2 })}`, color: 'from-violet-500 to-indigo-600' },
                    ].map(s => (
                        <div key={s.label} className={`bg-gradient-to-br ${s.color} rounded-2xl p-4 text-white shadow-lg flex items-center gap-4`}>
                            <div>
                                <p className="text-xs font-medium opacity-80">{s.label}</p>
                                <p className="text-2xl font-bold mt-0.5">{s.value}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Filtros y botón */}
                <div className="flex items-center gap-3">
                    <div className="flex gap-2">
                        {[['pending', `Por comprar (${pending.length})`], ['purchased', `Comprados (${purchased.length})`]].map(([val, label]) => (
                            <button
                                key={val}
                                onClick={() => setFilter(val)}
                                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${filter === val ? 'bg-violet-500 text-white' : 'bg-white dark:bg-gray-900 text-slate-600 dark:text-gray-300 border border-slate-200 dark:border-gray-700 hover:bg-slate-50 dark:hover:bg-gray-800'}`}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                    <button onClick={openCreate} className="ml-auto flex items-center gap-2 px-4 py-2 bg-violet-500 hover:bg-violet-600 text-white rounded-xl text-sm font-semibold transition-colors shadow-md shadow-violet-500/30">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-4 h-4"><path d="M12 5v14M5 12h14"/></svg>
                        Agregar
                    </button>
                </div>

                {/* Grid de items */}
                {filtered.length === 0 ? (
                    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-slate-200 dark:border-gray-800 text-center py-16 text-slate-400 dark:text-gray-500">
                        <p className="text-4xl mb-3">🛍️</p>
                        <p className="text-sm">{filter === 'pending' ? 'Tu wishlist está vacía' : 'Aún no has comprado nada'}</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {filtered.map(item => (
                            <div key={item.id} className={`bg-white dark:bg-gray-900 rounded-2xl border border-slate-200 dark:border-gray-800 overflow-hidden hover:shadow-lg dark:hover:shadow-none transition-all ${item.status === 'purchased' ? 'opacity-60' : ''}`}>
                                {/* Imagen */}
                                {item.image_url ? (
                                    <img src={item.image_url} alt={item.name} className="w-full h-36 object-cover" onError={e => e.target.style.display='none'} />
                                ) : (
                                    <div className="w-full h-36 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-gray-800 dark:to-gray-700 flex items-center justify-center">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-10 h-10 text-slate-300 dark:text-gray-600">
                                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                                        </svg>
                                    </div>
                                )}

                                <div className="p-4">
                                    <div className="flex items-start justify-between gap-2 mb-2">
                                        <p className={`text-sm font-semibold text-slate-800 dark:text-white ${item.status === 'purchased' ? 'line-through' : ''}`}>{item.name}</p>
                                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0 ${PRIORITY_COLORS[item.priority]}`}>
                                            {PRIORITY_LABELS[item.priority]}
                                        </span>
                                    </div>

                                    {item.description && (
                                        <p className="text-xs text-slate-500 dark:text-gray-400 line-clamp-2 mb-2">{item.description}</p>
                                    )}

                                    <div className="flex items-center justify-between mb-3">
                                        {item.estimated_price ? (
                                            <span className="text-base font-bold text-violet-600 dark:text-violet-400">
                                                S/ {Number(item.estimated_price).toFixed(2)}
                                            </span>
                                        ) : <span />}
                                        {item.url && (
                                            <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-xs text-violet-500 hover:text-violet-600 flex items-center gap-1">
                                                Ver →
                                            </a>
                                        )}
                                    </div>

                                    {/* Acciones */}
                                    <div className="flex items-center gap-2 pt-3 border-t border-slate-100 dark:border-gray-800">
                                        {item.status === 'pending' && (
                                            <button onClick={() => handlePurchased(item.id)} className="flex-1 py-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold hover:bg-emerald-200 dark:hover:bg-emerald-900/50 transition-colors">
                                                ✓ Comprado
                                            </button>
                                        )}
                                        <button onClick={() => openEdit(item)} className="p-1.5 rounded-lg text-slate-400 hover:text-violet-500 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-colors">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                                        </button>
                                        <button onClick={() => handleDelete(item.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <Modal open={showModal} onClose={closeModal} title={editing ? 'Editar ítem' : 'Agregar a wishlist'}>
                <WishlistForm form={form} categories={categories} onSubmit={handleSubmit} onCancel={closeModal} />
            </Modal>
        </AppLayout>
    );
}