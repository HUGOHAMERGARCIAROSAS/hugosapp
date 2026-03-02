import { useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    useEffect(() => {
        return () => reset('password', 'password_confirmation');
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('register'));
    };

    return (
        <>
            <Head title="Crear cuenta" />

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
                * { box-sizing: border-box; margin: 0; padding: 0; }
                body { font-family: 'DM Sans', sans-serif; background: #0a0a0f; min-height: 100vh; }

                .login-wrapper { min-height: 100vh; display: grid; grid-template-columns: 1fr 1fr; }
                @media (max-width: 768px) { .login-wrapper { grid-template-columns: 1fr; } .panel-left { display: none; } }

                .panel-left {
                    position: relative; overflow: hidden;
                    background: linear-gradient(135deg, #0f0f1a 0%, #0d1a2e 50%, #1a0a2e 100%);
                    display: flex; flex-direction: column; justify-content: space-between; padding: 3rem;
                }
                .panel-left::before {
                    content: ''; position: absolute; width: 600px; height: 600px; border-radius: 50%;
                    background: radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 70%);
                    top: -100px; right: -100px; pointer-events: none;
                }
                .panel-left::after {
                    content: ''; position: absolute; width: 400px; height: 400px; border-radius: 50%;
                    background: radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%);
                    bottom: -50px; left: -50px; pointer-events: none;
                }
                .grid-overlay {
                    position: absolute; inset: 0;
                    background-image: linear-gradient(rgba(16,185,129,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.04) 1px, transparent 1px);
                    background-size: 40px 40px; pointer-events: none; z-index: 0;
                }
                .brand-logo { display: flex; align-items: center; gap: 12px; position: relative; z-index: 1; }
                .brand-icon {
                    width: 40px; height: 40px; border-radius: 12px;
                    background: linear-gradient(135deg, #10b981, #059669);
                    display: flex; align-items: center; justify-content: center;
                    box-shadow: 0 8px 24px rgba(16,185,129,0.4);
                }
                .brand-name { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.25rem; color: white; letter-spacing: -0.5px; }
                .brand-name span { color: #10b981; }

                .hero-content { position: relative; z-index: 1; }
                .hero-title { font-family: 'Syne', sans-serif; font-size: 2.75rem; font-weight: 800; line-height: 1.1; color: white; margin-bottom: 1.5rem; letter-spacing: -1px; }
                .hero-title .accent { background: linear-gradient(135deg, #10b981, #8b5cf6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
                .hero-desc { color: rgba(255,255,255,0.5); font-size: 1rem; line-height: 1.7; max-width: 340px; }

                .steps { list-style: none; display: flex; flex-direction: column; gap: 16px; position: relative; z-index: 1; }
                .step { display: flex; align-items: flex-start; gap: 14px; }
                .step-num {
                    width: 28px; height: 28px; border-radius: 8px; flex-shrink: 0;
                    background: rgba(16,185,129,0.15); border: 1px solid rgba(16,185,129,0.2);
                    display: flex; align-items: center; justify-content: center;
                    font-family: 'Syne', sans-serif; font-size: 0.75rem; font-weight: 700; color: #10b981;
                }
                .step-text { color: rgba(255,255,255,0.5); font-size: 0.875rem; line-height: 1.5; padding-top: 4px; }

                .panel-right {
                    background: #0a0a0f; display: flex; align-items: center;
                    justify-content: center; padding: 3rem 2rem; position: relative;
                }
                .panel-right::before {
                    content: ''; position: absolute; width: 300px; height: 300px; border-radius: 50%;
                    background: radial-gradient(circle, rgba(16,185,129,0.05) 0%, transparent 70%);
                    top: 50%; left: 50%; transform: translate(-50%, -50%); pointer-events: none;
                }
                .form-container { width: 100%; max-width: 420px; position: relative; z-index: 1; }
                .form-header { margin-bottom: 2rem; }
                .form-title { font-family: 'Syne', sans-serif; font-size: 1.75rem; font-weight: 700; color: white; letter-spacing: -0.5px; margin-bottom: 0.5rem; }
                .form-subtitle { color: rgba(255,255,255,0.4); font-size: 0.875rem; }

                .field { margin-bottom: 1.125rem; }
                .field label { display: block; font-size: 0.75rem; font-weight: 500; color: rgba(255,255,255,0.5); text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 8px; }
                .field input {
                    width: 100%; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);
                    border-radius: 12px; padding: 13px 16px; color: white; font-size: 0.9375rem;
                    font-family: 'DM Sans', sans-serif; transition: all 0.2s; outline: none;
                }
                .field input:focus { border-color: rgba(16,185,129,0.5); background: rgba(16,185,129,0.04); box-shadow: 0 0 0 3px rgba(16,185,129,0.08); }
                .field input::placeholder { color: rgba(255,255,255,0.2); }
                .field-error { color: #f87171; font-size: 0.75rem; margin-top: 6px; }

                .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }

                .btn-submit {
                    width: 100%; padding: 14px; margin-top: 1.5rem;
                    background: linear-gradient(135deg, #10b981, #059669);
                    border: none; border-radius: 12px; color: white;
                    font-family: 'Syne', sans-serif; font-size: 0.9375rem; font-weight: 600;
                    letter-spacing: 0.02em; cursor: pointer; transition: all 0.2s;
                    box-shadow: 0 8px 24px rgba(16,185,129,0.3);
                }
                .btn-submit:hover { transform: translateY(-1px); box-shadow: 0 12px 32px rgba(16,185,129,0.4); }
                .btn-submit:active { transform: translateY(0); }
                .btn-submit:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

                .login-row { text-align: center; margin-top: 1.5rem; font-size: 0.875rem; color: rgba(255,255,255,0.35); }
                .login-row a { color: #10b981; text-decoration: none; font-weight: 500; transition: color 0.2s; }
                .login-row a:hover { color: #34d399; }

                .shape { position: absolute; border-radius: 50%; pointer-events: none; opacity: 0.4; }
                .shape-1 { width: 70px; height: 70px; background: rgba(16,185,129,0.12); top: 12%; right: 8%; animation: float1 7s ease-in-out infinite; }
                .shape-2 { width: 45px; height: 45px; background: rgba(139,92,246,0.1); bottom: 18%; left: 6%; animation: float2 9s ease-in-out infinite; }
                @keyframes float1 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-14px); } }
                @keyframes float2 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
            `}</style>

            <div className="login-wrapper">
                {/* Panel izquierdo */}
                <div className="panel-left">
                    <div className="grid-overlay" />

                    <div className="brand-logo">
                        <div className="brand-icon">
                            <svg viewBox="0 0 24 24" fill="white" width="20" height="20">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
                            </svg>
                        </div>
                        <span className="brand-name">Finanzas<span>App</span></span>
                    </div>

                    <div className="hero-content">
                        <h1 className="hero-title">
                            Empieza a<br />
                            <span className="accent">tomar el control</span><br />
                            hoy mismo.
                        </h1>
                        <p className="hero-desc">
                            Crea tu cuenta gratis y comienza a gestionar tus finanzas personales de manera inteligente.
                        </p>
                    </div>

                    <ol className="steps">
                        {[
                            'Crea tu cuenta en segundos',
                            'Registra tus ingresos y gastos',
                            'Configura recordatorios de pagos',
                            'Mantén todo bajo control',
                        ].map((step, i) => (
                            <li key={i} className="step">
                                <div className="step-num">{i + 1}</div>
                                <p className="step-text">{step}</p>
                            </li>
                        ))}
                    </ol>
                </div>

                {/* Panel derecho */}
                <div className="panel-right">
                    <div className="shape shape-1" />
                    <div className="shape shape-2" />

                    <div className="form-container">
                        <div className="form-header">
                            <h2 className="form-title">Crear cuenta</h2>
                            <p className="form-subtitle">Completa los datos para comenzar</p>
                        </div>

                        <form onSubmit={submit}>
                            <div className="field">
                                <label>Nombre completo</label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={e => setData('name', e.target.value)}
                                    placeholder="Tu nombre"
                                    autoComplete="name"
                                    autoFocus
                                />
                                {errors.name && <p className="field-error">{errors.name}</p>}
                            </div>

                            <div className="field">
                                <label>Correo electrónico</label>
                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={e => setData('email', e.target.value)}
                                    placeholder="tu@email.com"
                                    autoComplete="username"
                                />
                                {errors.email && <p className="field-error">{errors.email}</p>}
                            </div>

                            <div className="grid-2">
                                <div className="field">
                                    <label>Contraseña</label>
                                    <input
                                        type="password"
                                        value={data.password}
                                        onChange={e => setData('password', e.target.value)}
                                        placeholder="••••••••"
                                        autoComplete="new-password"
                                    />
                                    {errors.password && <p className="field-error">{errors.password}</p>}
                                </div>
                                <div className="field">
                                    <label>Confirmar</label>
                                    <input
                                        type="password"
                                        value={data.password_confirmation}
                                        onChange={e => setData('password_confirmation', e.target.value)}
                                        placeholder="••••••••"
                                        autoComplete="new-password"
                                    />
                                    {errors.password_confirmation && <p className="field-error">{errors.password_confirmation}</p>}
                                </div>
                            </div>

                            <button type="submit" className="btn-submit" disabled={processing}>
                                {processing ? 'Creando cuenta...' : 'Crear cuenta gratis'}
                            </button>
                        </form>

                        <p className="login-row">
                            ¿Ya tienes cuenta?{' '}
                            <Link href={route('login')}>Inicia sesión</Link>
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}