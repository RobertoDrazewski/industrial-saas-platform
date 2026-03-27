import React, { useState, useEffect } from 'react';
import { 
  Send, 
  AlertCircle, 
  CheckCircle2, 
  User, 
  Mail, 
  MessageSquare 
} from 'lucide-react';
import './FormularioContacto.css';

const FormularioContacto = () => {
    // 1. ESTADOS
    const [userData, setUserData] = useState({ name: 'Cargando...', email: '...' });
    const [mensaje, setMensaje] = useState('');
    const [status, setStatus] = useState({ type: '', msg: '' });
    const [loading, setLoading] = useState(false);

    // 2. CARGA DE DATOS DEL USUARIO (Al montar el componente)
    useEffect(() => {
        const cargarUsuario = () => {
            try {
                const data = localStorage.getItem('user');
                if (data && data !== "undefined") {
                    const parsedUser = JSON.parse(data);
                    setUserData({
                        name: parsedUser.name || parsedUser.nombre || 'Operario YPF',
                        email: parsedUser.email || 'usuario@ypf.com'
                    });
                }
            } catch (error) {
                console.error("Error al recuperar datos del localStorage:", error);
                setUserData({ name: 'Error al cargar', email: 'Reintente login' });
            }
        };

        cargarUsuario();
    }, []);

    // 3. FUNCIÓN DE ENVÍO
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Reiniciar estados de feedback
        setStatus({ type: '', msg: '' });

        // Validación básica en cliente
        if (!mensaje.trim()) {
            setStatus({ type: 'error', msg: 'El reporte no puede enviarse vacío.' });
            return;
        }

        setLoading(true);

        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:4001/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                // IMPORTANTE: Solo enviamos el mensaje. El backend extrae el resto del Token.
                body: JSON.stringify({ mensaje: mensaje.trim() })
            });

            const data = await response.json();

            if (data.success) {
                setStatus({ 
                    type: 'success', 
                    msg: data.message || '✅ Reporte enviado con éxito al sistema central.' 
                });
                setMensaje(''); // Limpiar el campo de texto tras el éxito
            } else {
                setStatus({ 
                    type: 'error', 
                    msg: data.message || '❌ El servidor rechazó el reporte.' 
                });
            }
        } catch (error) {
            console.error("Error de conexión:", error);
            setStatus({ 
                type: 'error', 
                msg: '❌ Error crítico: No se pudo conectar con el servidor YPF.' 
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="contact-container">
            <div className="contact-card">
                <div className="contact-header">
                    <h2>Centro de Soporte Técnico</h2>
                    <p className="contact-subtitle">
                        Generación de reportes operativos vinculados a su cuenta.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="contact-form">
                    
                    {/* Campos de Información del Usuario (Solo lectura) */}
                    <div className="form-group-row">
                        <div className="form-group">
                            <label><User size={14} /> Operario Identificado</label>
                            <input 
                                type="text" 
                                value={userData.name} 
                                readOnly 
                                className="input-readonly" 
                            />
                        </div>
                        <div className="form-group">
                            <label><Mail size={14} /> Correo de Registro</label>
                            <input 
                                type="text" 
                                value={userData.email} 
                                readOnly 
                                className="input-readonly" 
                            />
                        </div>
                    </div>

                    {/* Área de Mensaje / Reporte */}
                    <div className="form-group">
                        <label><MessageSquare size={14} /> Detalle del Incidente o Consulta</label>
                        <textarea
                            placeholder="Describa aquí la situación técnica, error o consulta..."
                            value={mensaje}
                            onChange={(e) => setMensaje(e.target.value)}
                            disabled={loading}
                            rows="6"
                            required
                        ></textarea>
                    </div>

                    {/* Alertas de Estado */}
                    {status.msg && (
                        <div className={`status-message ${status.type}`}>
                            {status.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                            <span>{status.msg}</span>
                        </div>
                    )}

                    {/* Botón de Envío Dinámico */}
                    <button 
                        type="submit" 
                        className={`submit-btn ${loading ? 'btn-loading' : ''}`}
                        disabled={loading || !mensaje.trim()}
                    >
                        {loading ? 'Transmitiendo...' : (
                            <>
                                <Send size={18} /> Enviar Reporte Oficial
                            </>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default FormularioContacto;