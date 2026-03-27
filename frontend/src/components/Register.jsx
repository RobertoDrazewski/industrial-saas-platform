import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Loader2, Lock, Mail, User, CheckCircle2 } from 'lucide-react';
import './Login.css';

const Register = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false); // Nuevo estado de éxito
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        
        // 1. Validaciones de Seguridad Front-end
        if (formData.password.length < 6) {
            return setError('La contraseña debe tener al menos 6 caracteres.');
        }
        if (formData.password !== formData.confirmPassword) {
            return setError('Las contraseñas no coinciden.');
        }

        setLoading(true);

        try {
            // 2. Llamada a la API (Asegúrate que el puerto 4001 sea el correcto)
            const res = await fetch('http://localhost:4001/api/auth/register', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    username: formData.username.trim(),
                    email: formData.email.trim().toLowerCase(),
                    password: formData.password
                })
            });

            const data = await res.json();

            if (res.ok) {
                setSuccess(true);
                // Esperamos 2 segundos para que el usuario vea el éxito antes de ir al login
                setTimeout(() => {
                    navigate('/login');
                }, 2000);
            } else {
                setError(data.message || 'Error en el sistema de alta YPF.');
            }
        } catch (err) {
            console.error("Error en registro:", err);
            setError('Fallo de red: No se pudo contactar con la base de datos central.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-screen">
            <div className="login-box">
                {success ? (
                    // VISTA DE ÉXITO TRAS REGISTRO
                    <div className="login-logo animate-pulse" style={{textAlign: 'center', padding: '2rem 0'}}>
                        <CheckCircle2 size={60} color="#10b981" style={{margin: '0 auto 1rem'}} />
                        <h2 style={{color: '#10b981'}}>ALTA EXITOSA</h2>
                        <p style={{color: '#f8fafc'}}>Operador registrado en la base de datos.</p>
                        <p style={{fontSize: '0.8rem', marginTop: '1rem'}}>Redirigiendo a terminal de acceso...</p>
                    </div>
                ) : (
                    // FORMULARIO DE REGISTRO
                    <form onSubmit={handleSubmit}>
                        <div className="login-logo">
                            <h2><span className="ypf-badge">YPF</span> REGISTRO</h2>
                            <p>Alta de Nuevo Operador de Telemetría</p>
                        </div>

                        {error && (
                            <div className="error-tag">
                                <ShieldCheck size={18} />
                                <span>{error}</span>
                            </div>
                        )}

                        <div className="input-group">
                            <label>Nombre de Operador</label>
                            <div className="input-with-icon">
                                <User size={18} className="input-icon" />
                                <input 
                                    name="username"
                                    type="text" 
                                    placeholder="Ej: Operador_04" 
                                    required 
                                    value={formData.username}
                                    onChange={handleChange}
                                    disabled={loading}
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <label>Email Corporativo</label>
                            <div className="input-with-icon">
                                <Mail size={18} className="input-icon" />
                                <input 
                                    name="email"
                                    type="email" 
                                    placeholder="usuario@ypf.com" 
                                    required 
                                    value={formData.email}
                                    onChange={handleChange}
                                    disabled={loading}
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <label>Contraseña</label>
                            <div className="input-with-icon">
                                <Lock size={18} className="input-icon" />
                                <input 
                                    name="password"
                                    type="password" 
                                    placeholder="Min. 6 caracteres" 
                                    required 
                                    value={formData.password}
                                    onChange={handleChange}
                                    disabled={loading}
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <label>Confirmar Contraseña</label>
                            <div className="input-with-icon">
                                <Lock size={18} className="input-icon" />
                                <input 
                                    name="confirmPassword"
                                    type="password" 
                                    placeholder="Repita contraseña" 
                                    required 
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    disabled={loading}
                                />
                            </div>
                        </div>

                        <button type="submit" disabled={loading}>
                            {loading ? (
                                <><Loader2 className="animate-spin" size={20} /> Procesando Alta...</>
                            ) : 'Dar de Alta Operador'}
                        </button>
                    </form>
                )}

                <div className="login-footer">
                    <span>¿Ya tienes credenciales? <Link to="/login" style={{color: '#3b82f6', textDecoration: 'none', fontWeight: 'bold'}}>Ingresar</Link></span>
                </div>
            </div>
        </div>
    );
};

export default Register;