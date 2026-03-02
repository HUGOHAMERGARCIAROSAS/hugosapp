import { useRef, useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { useForm, router } from '@inertiajs/react';

function Section({ title, description, children }) {
    return (
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-slate-200 dark:border-gray-800 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-gray-800">
                <h2 className="text-sm font-semibold text-slate-800 dark:text-white">{title}</h2>
                {description && <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">{description}</p>}
            </div>
            <div className="p-6">{children}</div>
        </div>
    );
}

function InputField({ label, error, ...props }) {
    return (
        <div>
            <label className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">{label}</label>
            <input
                {...props}
                className="mt-1 w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all"
            />
            {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
        </div>
    );
}

function SaveButton({ processing, label = 'Guardar cambios' }) {
    return (
        <div className="flex justify-end mt-5">
            <button
                type="submit"
                disabled={processing}
                className="px-5 py-2.5 bg-violet-500 hover:bg-violet-600 text-white rounded-xl text-sm font-semibold transition-colors disabled:opacity-60 shadow-md shadow-violet-500/20"
            >
                {processing ? 'Guardando...' : label}
            </button>
        </div>
    );
}

function SuccessAlert({ message }) {
    if (!message) return null;
    return (
        <div className="flex items-center gap-2 px-4 py-3 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl text-emerald-700 dark:text-emerald-400 text-sm mb-4">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4 flex-shrink-0">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
            {message}
        </div>
    );
}

export default function ProfileEdit({ user }) {
    const fileRef = useRef(null);
    const [preview, setPreview] = useState(user.avatar_url ?? null);
    const [flash, setFlash] = useState({});

    const showFlash = (key, msg) => {
        setFlash(f => ({ ...f, [key]: msg }));
        setTimeout(() => setFlash(f => ({ ...f, [key]: null })), 4000);
    };

    // Formulario info
    const infoForm = useForm({ name: user.name, email: user.email });
    const submitInfo = (e) => {
        e.preventDefault();
        infoForm.patch(route('profile.info'), { onSuccess: () => showFlash('info', 'Información actualizada.') });
    };

    // Formulario password
    const passForm = useForm({ current_password: '', password: '', password_confirmation: '' });
    const submitPass = (e) => {
        e.preventDefault();
        passForm.patch(route('profile.password'), {
            onSuccess: () => { passForm.reset(); showFlash('pass', 'Contraseña actualizada.'); }
        });
    };

    // Formulario avatar
    const avatarForm = useForm({ avatar: null });
    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        avatarForm.setData('avatar', file);
        setPreview(URL.createObjectURL(file));
    };
    const submitAvatar = (e) => {
        e.preventDefault();
        avatarForm.post(route('profile.avatar'), {
            onSuccess: () => showFlash('avatar', 'Foto actualizada.'),
        });
    };

    // Eliminar cuenta
    const deleteForm = useForm({ password: '' });
    const [showDelete, setShowDelete] = useState(false);
    const submitDelete = (e) => {
        e.preventDefault();
        if (!confirm('¿Estás seguro? Esta acción no se puede deshacer.')) return;
        deleteForm.delete(route('profile.destroy'));
    };

    const initials = user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

    return (
        <AppLayout title="Mi perfil">
            <div className="max-w-2xl mx-auto space-y-5">

                {/* Avatar */}
                <Section title="Foto de perfil" description="Sube una imagen JPG, PNG o WebP (máx. 2MB)">
                    <SuccessAlert message={flash.avatar} />
                    <form onSubmit={submitAvatar}>
                        <div className="flex items-center gap-6">
                            <div
                                onClick={() => fileRef.current?.click()}
                                className="relative w-20 h-20 rounded-2xl overflow-hidden cursor-pointer group flex-shrink-0"
                            >
                                {preview ? (
                                    <img src={preview} alt="Avatar" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold">
                                        {initials}
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2} className="w-6 h-6">
                                        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                                        <circle cx="12" cy="13" r="4"/>
                                    </svg>
                                </div>
                            </div>

                            <div className="flex-1">
                                <input
                                    ref={fileRef}
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    className="hidden"
                                    onChange={handleAvatarChange}
                                />
                                <button
                                    type="button"
                                    onClick={() => fileRef.current?.click()}
                                    className="px-4 py-2 rounded-xl border border-slate-200 dark:border-gray-700 text-sm font-medium text-slate-600 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800 transition-colors"
                                >
                                    Seleccionar imagen
                                </button>
                                {avatarForm.data.avatar && (
                                    <button
                                        type="submit"
                                        disabled={avatarForm.processing}
                                        className="ml-2 px-4 py-2 rounded-xl bg-violet-500 hover:bg-violet-600 text-white text-sm font-semibold transition-colors disabled:opacity-60"
                                    >
                                        {avatarForm.processing ? 'Subiendo...' : 'Guardar foto'}
                                    </button>
                                )}
                                {avatarForm.errors.avatar && <p className="text-xs text-red-500 mt-2">{avatarForm.errors.avatar}</p>}
                            </div>
                        </div>
                    </form>
                </Section>

                {/* Información personal */}
                <Section title="Información personal" description="Actualiza tu nombre y correo electrónico">
                    <SuccessAlert message={flash.info} />
                    <form onSubmit={submitInfo} className="space-y-4">
                        <InputField
                            label="Nombre"
                            type="text"
                            value={infoForm.data.name}
                            onChange={e => infoForm.setData('name', e.target.value)}
                            error={infoForm.errors.name}
                            placeholder="Tu nombre completo"
                        />
                        <InputField
                            label="Correo electrónico"
                            type="email"
                            value={infoForm.data.email}
                            onChange={e => infoForm.setData('email', e.target.value)}
                            error={infoForm.errors.email}
                            placeholder="tu@email.com"
                        />
                        <SaveButton processing={infoForm.processing} />
                    </form>
                </Section>

                {/* Cambiar contraseña */}
                <Section title="Cambiar contraseña" description="Usa una contraseña segura de al menos 8 caracteres">
                    <SuccessAlert message={flash.pass} />
                    <form onSubmit={submitPass} className="space-y-4">
                        <InputField
                            label="Contraseña actual"
                            type="password"
                            value={passForm.data.current_password}
                            onChange={e => passForm.setData('current_password', e.target.value)}
                            error={passForm.errors.current_password}
                            placeholder="••••••••"
                        />
                        <InputField
                            label="Nueva contraseña"
                            type="password"
                            value={passForm.data.password}
                            onChange={e => passForm.setData('password', e.target.value)}
                            error={passForm.errors.password}
                            placeholder="••••••••"
                        />
                        <InputField
                            label="Confirmar nueva contraseña"
                            type="password"
                            value={passForm.data.password_confirmation}
                            onChange={e => passForm.setData('password_confirmation', e.target.value)}
                            error={passForm.errors.password_confirmation}
                            placeholder="••••••••"
                        />
                        <SaveButton processing={passForm.processing} label="Actualizar contraseña" />
                    </form>
                </Section>

                {/* Eliminar cuenta */}
                <Section title="Zona de peligro" description="Esta acción es irreversible">
                    {!showDelete ? (
                        <button
                            onClick={() => setShowDelete(true)}
                            className="px-4 py-2.5 rounded-xl border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                        >
                            Eliminar mi cuenta
                        </button>
                    ) : (
                        <form onSubmit={submitDelete} className="space-y-4">
                            <div className="p-4 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-xl">
                                <p className="text-sm text-red-700 dark:text-red-400 font-medium mb-1">⚠️ ¿Estás seguro?</p>
                                <p className="text-xs text-red-600 dark:text-red-500">Se eliminarán todos tus datos: transacciones, tareas, pagos y wishlist. Esta acción no se puede revertir.</p>
                            </div>
                            <InputField
                                label="Confirma tu contraseña para continuar"
                                type="password"
                                value={deleteForm.data.password}
                                onChange={e => deleteForm.setData('password', e.target.value)}
                                error={deleteForm.errors.password}
                                placeholder="••••••••"
                            />
                            <div className="flex gap-3 justify-end">
                                <button
                                    type="button"
                                    onClick={() => setShowDelete(false)}
                                    className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 text-sm font-medium text-slate-600 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800 transition-colors"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="submit"
                                    disabled={deleteForm.processing}
                                    className="px-4 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm font-semibold transition-colors disabled:opacity-60"
                                >
                                    {deleteForm.processing ? 'Eliminando...' : 'Sí, eliminar mi cuenta'}
                                </button>
                            </div>
                        </form>
                    )}
                </Section>
            </div>
        </AppLayout>
    );
}