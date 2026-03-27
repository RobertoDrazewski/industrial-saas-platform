import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; // 1. Importamos Link
import { ShieldAlert, Loader2, Lock, Mail } from 'lucide-react';
import './Login.css';

const Login = ({ setUser }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await fetch('http://localhost:4001/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: email.trim(), password })
            });

            const data = await res.json();

            if (res.ok && data.token) {
                localStorage.clear();
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                if (setUser) setUser(data.user);
                navigate('/', { replace: true });
            } else {
                setError(data.message || 'Credenciales inválidas.');
            }
        } catch (err) {
            setError('Error de red: El servidor YPF no responde.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-screen">
            <div className="login-box">
                <form onSubmit={handleSubmit}>
                    <div className="login-logo">
                        <h2><span className="ypf-badge">YPF</span> INDUSTRIAL</h2>
                        <p>Terminal de Telemetría Avanzada</p>
                    </div>

                    {error && (
                        <div className="error-tag">
                            <ShieldAlert size={18} />
                            <span>{error}</span>
                        </div>
                    )}

                    <div className="input-group">
                        <label>Email Corporativo</label>
                        <div className="input-with-icon">
                            <Mail size={18} className="input-icon" />
                            <input 
                                type="email" 
                                placeholder="usuario@ypf.com" 
                                required 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)} 
                                disabled={loading}
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <label>Contraseña</label>
                        <div className="input-with-icon">
                            <Lock size={18} className="input-icon" />
                            <input 
                                type="password" 
                                placeholder="••••••••" 
                                required 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)} 
                                disabled={loading}
                            />
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        className={loading ? 'btn-loading' : ''}
                        disabled={loading}
                    >
                        {loading ? (
                            <><Loader2 className="animate-spin" size={20} /> Autenticando...</>
                        ) : 'Ingresar al Sistema'}
                    </button>
                </form>
                
                {/* --- FOOTER ACTUALIZADO CON REGISTRO --- */}
                <div className="login-footer">
                    <div className="footer-main-info">
                        <div className="security-dot"></div>
                        <span>Acceso Restringido | YPF S.A. 2026</span>
                    </div>
                    
                    <div className="register-link-container">
                        ¿No tienes cuenta? <Link to="/register" className="register-link">Regístrate aquí</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;