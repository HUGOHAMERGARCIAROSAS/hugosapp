import { useState } from 'react';
import { router, usePage } from '@inertiajs/react';

const ICONS = {
    clock:       <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>,
    'check-square': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>,
    users:       <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    edit:        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
};

export default function NotificationBell({ notifications = [] }) {
    const [open, setOpen] = useState(false);
    const unread = notifications.filter(n => !n.read_at).length;

    const markAsRead = (id) => {
        router.post(`/notifications/${id}/read`, {}, { preserveScroll: true });
    };

    const markAllRead = () => {
        router.post('/notifications/read-all', {}, { preserveScroll: true });
    };

    return (
        <div className="relative">
            <button
                onClick={() => setOpen(!open)}
                className="relative p-2 rounded-xl bg-slate-100 dark:bg-gray-800 text-slate-600 dark:text-gray-300 hover:bg-slate-200 dark:hover:bg-gray-700 transition-all"
            >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                </svg>
                {unread > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                        {unread > 9 ? '9+' : unread}
                    </span>
                )}
            </button>

            {open && (
                <>
                    <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
                    <div className="absolute right-0 top-12 w-80 bg-white dark:bg-gray-900 rounded-2xl border border-slate-200 dark:border-gray-700 shadow-xl z-40 overflow-hidden">
                        {/* Header */}
                        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-gray-800">
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Notificaciones</h3>
                            {unread > 0 && (
                                <button onClick={markAllRead} className="text-xs text-violet-500 hover:text-violet-600 font-medium">
                                    Marcar todas leídas
                                </button>
                            )}
                        </div>

                        {/* Lista */}
                        <div className="max-h-96 overflow-y-auto divide-y divide-slate-100 dark:divide-gray-800">
                            {notifications.length === 0 ? (
                                <div className="text-center py-10 text-slate-400 dark:text-gray-500">
                                    <p className="text-2xl mb-2">🔔</p>
                                    <p className="text-xs">Sin notificaciones</p>
                                </div>
                            ) : notifications.map(n => (
                                <div
                                    key={n.id}
                                    onClick={() => { markAsRead(n.id); if (n.data.url) router.visit(n.data.url); setOpen(false); }}
                                    className={`flex items-start gap-3 px-4 py-3 cursor-pointer hover:bg-slate-50 dark:hover:bg-gray-800 transition-colors ${!n.read_at ? 'bg-violet-50/50 dark:bg-violet-900/10' : ''}`}
                                >
                                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${!n.read_at ? 'bg-violet-100 dark:bg-violet-900/30 text-violet-500' : 'bg-slate-100 dark:bg-gray-800 text-slate-400'}`}>
                                        {ICONS[n.data.icon] ?? ICONS.clock}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className={`text-xs font-semibold truncate ${!n.read_at ? 'text-slate-800 dark:text-white' : 'text-slate-600 dark:text-gray-300'}`}>
                                            {n.data.title}
                                        </p>
                                        <p className="text-xs text-slate-400 dark:text-gray-500 mt-0.5 line-clamp-2">{n.data.message}</p>
                                        <p className="text-[10px] text-slate-300 dark:text-gray-600 mt-1">{new Date(n.created_at).toLocaleDateString('es-PE')}</p>
                                    </div>
                                    {!n.read_at && <div className="w-2 h-2 rounded-full bg-violet-500 flex-shrink-0 mt-2" />}
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
