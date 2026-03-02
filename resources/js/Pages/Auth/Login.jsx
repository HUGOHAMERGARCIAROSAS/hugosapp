import { useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => reset('password');
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <>
            <Head title="Iniciar sesión" />

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

                * { box-sizing: border-box; margin: 0; padding: 0; }

                body {
                    font-family: 'DM Sans', sans-serif;
                    background: #0a0a0f;
                    min-height: 100vh;
                }

                .login-wrapper {
                    min-height: 100vh;
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                }

                @media (max-width: 768px) {
                    .login-wrapper { grid-template-columns: 1fr; }
                    .panel-left { display: none; }
                }

                /* Panel izquierdo decorativo */
                .panel-left {
                    position: relative;
                    overflow: hidden;
                    background: linear-gradient(135deg, #0f0f1a 0%, #1a0a2e 50%, #0d1a2e 100%);
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    padding: 3rem;
                }

                .panel-left::before {
                    content: '';
                    position: absolute;
                    width: 600px;
                    height: 600px;
                    border-radius: 50%;
                    background: radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%);
                    top: -100px;
                    left: -100px;
                    pointer-events: none;
                }

                .panel-left::after {
                    content: '';
                    position: absolute;
                    width: 400px;
                    height: 400px;
                    border-radius: 50%;
                    background: radial-gradient(circle, rgba(16,185,129,0.1) 0%, transparent 70%);
                    bottom: -50px;
                    right: -50px;
                    pointer-events: none;
                }

                .brand-logo {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    position: relative;
                    z-index: 1;
                }

                .brand-icon {
                    width: 40px;
                    height: 40px;
                    border-radius: 12px;
                    background: linear-gradient(135deg, #8b5cf6, #6366f1);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 8px 24px rgba(139,92,246,0.4);
                }

                .brand-name {
                    font-family: 'Syne', sans-serif;
                    font-weight: 800;
                    font-size: 1.25rem;
                    color: white;
                    letter-spacing: -0.5px;
                }

                .brand-name span { color: #8b5cf6; }

                .hero-content {
                    position: relative;
                    z-index: 1;
                }

                .hero-title {
                    font-family: 'Syne', sans-serif;
                    font-size: 3rem;
                    font-weight: 800;
                    line-height: 1.1;
                    color: white;
                    margin-bottom: 1.5rem;
                    letter-spacing: -1px;
                }

                .hero-title .accent {
                    background: linear-gradient(135deg, #8b5cf6, #10b981);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .hero-desc {
                    color: rgba(255,255,255,0.5);
                    font-size: 1rem;
                    line-height: 1.7;
                    max-width: 340px;
                }

                .feature-list {
                    list-style: none;
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                    position: relative;
                    z-index: 1;
                }

                .feature-item {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    color: rgba(255,255,255,0.6);
                    font-size: 0.875rem;
                }

                .feature-dot {
                    width: 6px;
                    height: 6px;
                    border-radius: 50%;
                    background: #8b5cf6;
                    flex-shrink: 0;
                }

                /* Panel derecho - formulario */
                .panel-right {
                    background: #0a0a0f;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 3rem 2rem;
                    position: relative;
                }

                .panel-right::before {
                    content: '';
                    position: absolute;
                    width: 300px;
                    height: 300px;
                    border-radius: 50%;
                    background: radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%);
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    pointer-events: none;
                }

                .form-container {
                    width: 100%;
                    max-width: 400px;
                    position: relative;
                    z-index: 1;
                }

                .form-header {
                    margin-bottom: 2.5rem;
                }

                .form-title {
                    font-family: 'Syne', sans-serif;
                    font-size: 1.75rem;
                    font-weight: 700;
                    color: white;
                    letter-spacing: -0.5px;
                    margin-bottom: 0.5rem;
                }

                .form-subtitle {
                    color: rgba(255,255,255,0.4);
                    font-size: 0.875rem;
                }

                .status-msg {
                    background: rgba(16,185,129,0.1);
                    border: 1px solid rgba(16,185,129,0.2);
                    color: #10b981;
                    border-radius: 10px;
                    padding: 10px 14px;
                    font-size: 0.8125rem;
                    margin-bottom: 1.5rem;
                }

                .field {
                    margin-bottom: 1.25rem;
                }

                .field label {
                    display: block;
                    font-size: 0.75rem;
                    font-weight: 500;
                    color: rgba(255,255,255,0.5);
                    text-transform: uppercase;
                    letter-spacing: 0.08em;
                    margin-bottom: 8px;
                }

                .field input {
                    width: 100%;
                    background: rgba(255,255,255,0.04);
                    border: 1px solid rgba(255,255,255,0.08);
                    border-radius: 12px;
                    padding: 13px 16px;
                    color: white;
                    font-size: 0.9375rem;
                    font-family: 'DM Sans', sans-serif;
                    transition: all 0.2s;
                    outline: none;
                }

                .field input:focus {
                    border-color: rgba(139,92,246,0.5);
                    background: rgba(139,92,246,0.05);
                    box-shadow: 0 0 0 3px rgba(139,92,246,0.1);
                }

                .field input::placeholder { color: rgba(255,255,255,0.2); }

                .field-error {
                    color: #f87171;
                    font-size: 0.75rem;
                    margin-top: 6px;
                }

                .remember-row {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 1.75rem;
                }

                .remember-label {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    cursor: pointer;
                }

                .remember-label input[type="checkbox"] {
                    width: 16px;
                    height: 16px;
                    border-radius: 4px;
                    accent-color: #8b5cf6;
                    cursor: pointer;
                }

                .remember-label span {
                    font-size: 0.875rem;
                    color: rgba(255,255,255,0.4);
                }

                .forgot-link {
                    font-size: 0.875rem;
                    color: #8b5cf6;
                    text-decoration: none;
                    transition: color 0.2s;
                }

                .forgot-link:hover { color: #a78bfa; }

                .btn-submit {
                    width: 100%;
                    padding: 14px;
                    background: linear-gradient(135deg, #8b5cf6, #6366f1);
                    border: none;
                    border-radius: 12px;
                    color: white;
                    font-family: 'Syne', sans-serif;
                    font-size: 0.9375rem;
                    font-weight: 600;
                    letter-spacing: 0.02em;
                    cursor: pointer;
                    transition: all 0.2s;
                    box-shadow: 0 8px 24px rgba(139,92,246,0.3);
                    position: relative;
                    overflow: hidden;
                }

                .btn-submit:hover {
                    transform: translateY(-1px);
                    box-shadow: 0 12px 32px rgba(139,92,246,0.4);
                }

                .btn-submit:active { transform: translateY(0); }
                .btn-submit:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

                .register-row {
                    text-align: center;
                    margin-top: 1.5rem;
                    font-size: 0.875rem;
                    color: rgba(255,255,255,0.35);
                }

                .register-row a {
                    color: #8b5cf6;
                    text-decoration: none;
                    font-weight: 500;
                    transition: color 0.2s;
                }

                .register-row a:hover { color: #a78bfa; }

                /* Floating shapes */
                .shape {
                    position: absolute;
                    border-radius: 50%;
                    pointer-events: none;
                    opacity: 0.4;
                }

                .shape-1 {
                    width: 80px; height: 80px;
                    background: rgba(139,92,246,0.15);
                    top: 15%; right: 10%;
                    animation: float1 6s ease-in-out infinite;
                }

                .shape-2 {
                    width: 50px; height: 50px;
                    background: rgba(16,185,129,0.1);
                    bottom: 20%; left: 8%;
                    animation: float2 8s ease-in-out infinite;
                }

                .shape-3 {
                    width: 30px; height: 30px;
                    background: rgba(99,102,241,0.2);
                    top: 60%; right: 5%;
                    animation: float1 5s ease-in-out infinite 2s;
                }

                @keyframes float1 {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-15px) rotate(5deg); }
                }

                @keyframes float2 {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-10px) rotate(-5deg); }
                }

                /* Grid decorativo en panel izquierdo */
                .grid-overlay {
                    position: absolute;
                    inset: 0;
                    background-image:
                        linear-gradient(rgba(139,92,246,0.04) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(139,92,246,0.04) 1px, transparent 1px);
                    background-size: 40px 40px;
                    pointer-events: none;
                    z-index: 0;
                }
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
                            Controla tu<br />
                            <span className="accent">vida financiera</span><br />
                            con claridad.
                        </h1>
                        <p className="hero-desc">
                            Gestiona gastos, ingresos, tareas y pagos recurrentes en un solo lugar. Simple, rápido y siempre contigo.
                        </p>
                    </div>

                    <ul className="feature-list">
                        {['Control de gastos e ingresos', 'Recordatorios de pagos recurrentes', 'Gestión de tareas compartidas', 'Lista de deseos con precios'].map(f => (
                            <li key={f} className="feature-item">
                                <div className="feature-dot" />
                                {f}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Panel derecho */}
                <div className="panel-right">
                    <div className="shape shape-1" />
                    <div className="shape shape-2" />
                    <div className="shape shape-3" />

                    <div className="form-container">
                        <div className="form-header">
                            <h2 className="form-title">Bienvenido de vuelta</h2>
                            <p className="form-subtitle">Ingresa tus credenciales para continuar</p>
                        </div>

                        {status && <div className="status-msg">{status}</div>}

                        <form onSubmit={submit}>
                            <div className="field">
                                <label>Correo electrónico</label>
                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={e => setData('email', e.target.value)}
                                    placeholder="tu@email.com"
                                    autoComplete="username"
                                    autoFocus
                                />
                                {errors.email && <p className="field-error">{errors.email}</p>}
                            </div>

                            <div className="field">
                                <label>Contraseña</label>
                                <input
                                    type="password"
                                    value={data.password}
                                    onChange={e => setData('password', e.target.value)}
                                    placeholder="••••••••"
                                    autoComplete="current-password"
                                />
                                {errors.password && <p className="field-error">{errors.password}</p>}
                            </div>

                            <div className="remember-row">
                                <label className="remember-label">
                                    <input
                                        type="checkbox"
                                        checked={data.remember}
                                        onChange={e => setData('remember', e.target.checked)}
                                    />
                                    <span>Recordarme</span>
                                </label>
                                {canResetPassword && (
                                    <Link href={route('password.request')} className="forgot-link">
                                        ¿Olvidaste tu contraseña?
                                    </Link>
                                )}
                            </div>

                            <button type="submit" className="btn-submit" disabled={processing}>
                                {processing ? 'Ingresando...' : 'Iniciar sesión'}
                            </button>
                        </form>

                        <p className="register-row">
                            ¿No tienes cuenta?{' '}
                            <Link href={route('register')}>Regístrate gratis</Link>
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}