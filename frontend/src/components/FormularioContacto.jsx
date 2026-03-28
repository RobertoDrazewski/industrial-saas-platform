import React, { useState, useEffect } from 'react';
import { User, Mail, Send, ShieldCheck, AlertCircle } from 'lucide-react';
import './FormularioContacto.css';

const FormularioContacto = () => {
    // Leemos el usuario del localStorage
    const [userData, setUserData] = useState(null);
    const [mensaje, setMensaje] = useState('');
    const [status, setStatus] = useState(null);

    useEffect(() => {
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
            setUserData(JSON.parse(savedUser));
        }
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        
        try {
            const token = localStorage.getItem('token');
            
            // Usamos .name porque así está en tu tabla de SQL
            const payload = { 
                nombre: userData?.name || 'Operador', 
                email: userData?.email,
                mensaje: mensaje 
            };

            const response = await fetch('http://localhost:4001/api/contact', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                setStatus('success');
                setMensaje('');
                setTimeout(() => setStatus(null), 4000);
            } else {
                setStatus('error');
            }
        } catch (err) {
            setStatus('error');
        }
    };

    return (
        <div className="contact-form-container">
            <div className="industrial-form">
                <div className="form-scan-line"></div>
                
                <header className="form-header">
                    <span className="header-tag">PROTOCOLO SOPORTE TÉCNICO</span>
                    <h3>Enviar Reporte</h3>
                </header>

                <div className="user-static-info">
                    <div className="info-item">
                        <User size={16} /> OPERADOR: <span>{userData?.name || "Cargando..."}</span>
                    </div>
                    <div className="info-item">
                        <Mail size={16} /> ENLACE: <span>{userData?.email || "Cargando..."}</span>
                    </div>
                </div>

                {status === 'success' && (
                    <div className="status-banner success">
                        <ShieldCheck size={18} /> ✅ TRANSMISIÓN EXITOSA: Reporte guardado.
                    </div>
                )}
                {status === 'error' && (
                    <div className="status-banner error">
                        <AlertCircle size={18} /> ❌ ERROR DE ENLACE: Verifique conexión SQL.
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Mensaje del Operador</label>
                        <textarea 
                            placeholder="Describa la incidencia técnica..."
                            value={mensaje}
                            onChange={(e) => setMensaje(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="submit-btn" disabled={!mensaje || status === 'loading'}>
                        <Send size={18} /> {status === 'loading' ? 'PROCESANDO...' : 'INICIAR TRANSMISIÓN'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default FormularioContacto;