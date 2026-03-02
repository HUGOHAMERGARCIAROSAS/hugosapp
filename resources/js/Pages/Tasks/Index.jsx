import { useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { router, useForm } from '@inertiajs/react';

const STATUS_LABELS   = { pending: 'Pendiente', in_progress: 'En progreso', done: 'Hecho', cancelled: 'Cancelado' };
const PRIORITY_LABELS = { low: 'Baja', medium: 'Media', high: 'Alta' };

const STATUS_COLORS = {
    pending:     'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
    in_progress: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    done:        'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    cancelled:   'bg-slate-100 text-slate-500 dark:bg-gray-800 dark:text-gray-400',
};

const PRIORITY_COLORS = {
    high:   'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
    medium: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400',
    low:    'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
};

const PRIORITY_DOT = { high: 'bg-red-500', medium: 'bg-amber-500', low: 'bg-green-500' };

function Modal({ open, onClose, title, children }) {
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
            <div className="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-lg p-6 border border-slate-200 dark:border-gray-700 max-h-[90vh] overflow-y-auto">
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

function TaskForm({ form, categories, onSubmit, onCancel }) {
    return (
        <form onSubmit={onSubmit} className="space-y-4">
            <div>
                <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Título</label>
                <input
                    type="text"
                    value={form.data.title}
                    onChange={e => form.setData('title', e.target.value)}
                    placeholder="¿Qué hay que hacer?"
                    className="mt-1 w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
                {form.errors.title && <p className="text-xs text-red-500 mt-1">{form.errors.title}</p>}
            </div>

            <div>
                <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Descripción</label>
                <textarea
                    value={form.data.description}
                    onChange={e => form.setData('description', e.target.value)}
                    rows={3}
                    placeholder="Detalles adicionales..."
                    className="mt-1 w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none"
                />
            </div>

            <div className="grid grid-cols-2 gap-3">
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
                <div>
                    <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Estado</label>
                    <select
                        value={form.data.status}
                        onChange={e => form.setData('status', e.target.value)}
                        className="mt-1 w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                    >
                        {Object.entries(STATUS_LABELS).map(([val, label]) => (
                            <option key={val} value={val}>{label}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Fecha límite</label>
                    <input
                        type="date"
                        value={form.data.due_date}
                        onChange={e => form.setData('due_date', e.target.value)}
                        className="mt-1 w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                </div>
                <div>
                    <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Recordatorio</label>
                    <input
                        type="datetime-local"
                        value={form.data.reminder_at}
                        onChange={e => form.setData('reminder_at', e.target.value)}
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

            {/* Colaboradores */}
            <div>
                <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">Compartir con (emails)</label>
                <input
                    type="text"
                    value={form.data.collaborators_input}
                    onChange={e => form.setData('collaborators_input', e.target.value)}
                    placeholder="email1@ejemplo.com, email2@ejemplo.com"
                    className="mt-1 w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
                <p className="text-xs text-slate-400 dark:text-gray-500 mt-1">Separa los emails con coma</p>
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

export default function TasksIndex({ tasks, categories }) {
    const [showModal, setShowModal]     = useState(false);
    const [editing, setEditing]         = useState(null);
    const [filterStatus, setFilterStatus] = useState('');

    const form = useForm({
        title: '', description: '', status: 'pending', priority: 'medium',
        due_date: '', reminder_at: '', category_id: '', collaborators_input: '',
    });

    const openCreate = () => { form.reset(); setEditing(null); setShowModal(true); };
    const openEdit   = (t) => {
        form.setData({
            title: t.title, description: t.description ?? '', status: t.status,
            priority: t.priority, due_date: t.due_date?.split('T')[0] ?? '',
            reminder_at: t.reminder_at ? t.reminder_at.slice(0, 16) : '',
            category_id: t.category_id ?? '', collaborators_input: '',
        });
        setEditing(t);
        setShowModal(true);
    };
    const closeModal = () => { setShowModal(false); setEditing(null); form.reset(); };

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = {
            ...form.data,
            collaborators: form.data.collaborators_input
                ? form.data.collaborators_input.split(',').map(e => e.trim()).filter(Boolean)
                : [],
        };
        if (editing) {
            form.put(`/tasks/${editing.id}`, { onSuccess: closeModal });
        } else {
            router.post('/tasks', data, { onSuccess: closeModal });
        }
    };

    const handleDelete = (id) => {
        if (confirm('¿Eliminar esta tarea?')) router.delete(`/tasks/${id}`);
    };

    const quickStatus = (task, status) => {
        router.patch(`/tasks/${task.id}`, { ...task, status }, { preserveScroll: true });
    };

    const filtered = filterStatus ? tasks.filter(t => t.status === filterStatus) : tasks;

    const counts = tasks.reduce((acc, t) => { acc[t.status] = (acc[t.status] || 0) + 1; return acc; }, {});

    return (
        <AppLayout title="Tareas">
            <div className="max-w-4xl mx-auto space-y-5">

                {/* Stats rápidos */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {Object.entries(STATUS_LABELS).map(([status, label]) => {
                        const dotColor = status === 'pending' ? '#f59e0b' : status === 'in_progress' ? '#3b82f6' : status === 'done' ? '#10b981' : '#94a3b8';
                        return (
                            <div key={status} className="bg-white dark:bg-gray-900 rounded-2xl border border-slate-200 dark:border-gray-800 p-4 flex items-center gap-3">
                                <div className="w-9 h-9 rounded-xl flex-shrink-0 flex items-center justify-center" style={{ backgroundColor: dotColor + '22' }}>
                                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: dotColor }} />
                                </div>
                                <div>
                                    <p className="text-xl font-bold text-slate-800 dark:text-white">{counts[status] ?? 0}</p>
                                    <p className="text-xs text-slate-500 dark:text-gray-400">{label}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Filtros y botón */}
                <div className="flex items-center gap-3 flex-wrap">
                    <div className="flex gap-2 flex-wrap">
                        {[['', 'Todas'], ...Object.entries(STATUS_LABELS)].map(([val, label]) => (
                            <button
                                key={val}
                                onClick={() => setFilterStatus(val)}
                                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${filterStatus === val ? 'bg-violet-500 text-white' : 'bg-white dark:bg-gray-900 text-slate-600 dark:text-gray-300 border border-slate-200 dark:border-gray-700 hover:bg-slate-50 dark:hover:bg-gray-800'}`}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                    <button onClick={openCreate} className="ml-auto flex items-center gap-2 px-4 py-2 bg-violet-500 hover:bg-violet-600 text-white rounded-xl text-sm font-semibold transition-colors shadow-md shadow-violet-500/30">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-4 h-4"><path d="M12 5v14M5 12h14"/></svg>
                        Nueva tarea
                    </button>
                </div>

                {/* Lista de tareas */}
                <div className="space-y-3">
                    {filtered.length === 0 ? (
                        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-slate-200 dark:border-gray-800 text-center py-16 text-slate-400 dark:text-gray-500">
                            <p className="text-4xl mb-3">✅</p>
                            <p className="text-sm">No hay tareas en esta categoría</p>
                        </div>
                    ) : filtered.map(task => (
                        <div key={task.id} className={`bg-white dark:bg-gray-900 rounded-2xl border border-slate-200 dark:border-gray-800 p-4 transition-all hover:shadow-md dark:hover:shadow-none ${task.status === 'done' ? 'opacity-60' : ''}`}>
                            <div className="flex items-start gap-3">
                                {/* Dot prioridad */}
                                <div className={`w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0 ${PRIORITY_DOT[task.priority]}`} />

                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2">
                                        <p className={`text-sm font-semibold text-slate-800 dark:text-white ${task.status === 'done' ? 'line-through' : ''}`}>
                                            {task.title}
                                        </p>
                                        <div className="flex items-center gap-1.5 flex-shrink-0">
                                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_COLORS[task.status]}`}>
                                                {STATUS_LABELS[task.status]}
                                            </span>
                                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${PRIORITY_COLORS[task.priority]}`}>
                                                {PRIORITY_LABELS[task.priority]}
                                            </span>
                                        </div>
                                    </div>

                                    {task.description && (
                                        <p className="text-xs text-slate-500 dark:text-gray-400 mt-1 line-clamp-2">{task.description}</p>
                                    )}

                                    <div className="flex items-center gap-4 mt-2 flex-wrap">
                                        {task.due_date && (
                                            <span className="text-xs text-slate-400 dark:text-gray-500 flex items-center gap-1">
                                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-3.5 h-3.5">
                                                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                                                </svg>
                                                {new Date(task.due_date).toLocaleDateString('es-PE')}
                                            </span>
                                        )}
                                        {task.users?.length > 1 && (
                                            <span className="text-xs text-violet-500 flex items-center gap-1">
                                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-3.5 h-3.5">
                                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                                                </svg>
                                                Compartida ({task.users.length})
                                            </span>
                                        )}
                                        {task.category && (
                                            <span className="text-xs text-slate-400 dark:text-gray-500">{task.category.name}</span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Acciones rápidas de estado */}
                            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100 dark:border-gray-800">
                                <div className="flex gap-1.5 flex-1 flex-wrap">
                                    {Object.entries(STATUS_LABELS).map(([s, l]) => (
                                        task.status !== s && (
                                            <button
                                                key={s}
                                                onClick={() => quickStatus(task, s)}
                                                className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-gray-800 text-slate-500 dark:text-gray-400 hover:bg-violet-100 dark:hover:bg-violet-900/20 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                                            >
                                                → {l}
                                            </button>
                                        )
                                    ))}
                                </div>
                                <button onClick={() => openEdit(task)} className="p-1.5 rounded-lg text-slate-400 hover:text-violet-500 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-colors">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                                </button>
                                <button onClick={() => handleDelete(task.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <Modal open={showModal} onClose={closeModal} title={editing ? 'Editar tarea' : 'Nueva tarea'}>
                <TaskForm form={form} categories={categories} onSubmit={handleSubmit} onCancel={closeModal} />
            </Modal>
        </AppLayout>
    );
}