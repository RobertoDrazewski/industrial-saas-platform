import React, { useEffect, useState } from 'react';
import { Mail, Clock, User, ExternalLink, ShieldCheck, Zap } from 'lucide-react';
import './ListaMensajes.css';

const ListaMensajes = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMessages = async () => {
            setLoading(true);
            try {
                const token = localStorage.getItem('token');
                
                // Si no hay token, avisamos al usuario
                if (!token) {
                    setError("SESIÓN NO INICIADA");
                    setLoading(false);
                    return;
                }

                const response = await fetch('http://localhost:4001/api/contact/all', {
                    headers: { 
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });

                const data = await response.json();

                if (response.ok) {
                    // Mapeo flexible para asegurar que capturemos el array de mensajes
                    const listaFinal = Array.isArray(data) ? data : (data.messages || data.data || []);
                    setMessages(listaFinal);
                } else {
                    setError(`ERROR_HTTP: ${response.status}`);
                }
            } catch (err) { 
                console.error("Error de conexión central:", err);
                setError("FALLO_DE_ENLACE_SERVIDOR");
            } finally { 
                setLoading(false); 
            }
        };

        fetchMessages();
    }, []);

    if (loading) return (
        <div className="loading-state-container">
            <div className="scan-loader"></div>
            <p>SINCRONIZANDO TERMINAL YPF...</p>
        </div>
    );

    if (error) return (
        <div className="error-state-box">
            <Zap size={24} color="#ef4444" />
            <p>{error}</p>
            <button onClick={() => window.location.reload()} className="retry-btn">REINTENTAR</button>
        </div>
    );

    return (
        <div className="messages-page-wrapper">
            <div className="messages-container">
                <header className="messages-header">
                    <div className="header-badge">
                        <ShieldCheck size={14} /> SISTEMA MONITOREO ACTIVO
                    </div>
                    <h2>Bandeja de Entrada</h2>
                    <p>Reportes Técnicos e Incidencias - Operaciones YPF</p>
                </header>

                <div className="messages-grid">
                    {messages.length > 0 ? (
                        messages.map(msg => (
                            <div key={msg.id} className="message-card">
                                <div className="scan-line"></div>
                                <div className="card-top">
                                    <span className="ticket-id">LOG_ID: #{msg.id}</span>
                                    <span className="status-dot"></span>
                                </div>

                                <div className="user-row">
                                    <span className="tech-tag">
                                        <User size={14} /> {msg.nombre || 'ANÓNIMO'}
                                    </span>
                                    <span className="tech-tag">
                                        <Clock size={14} /> {msg.createdAt ? new Date(msg.createdAt).toLocaleDateString() : 'N/A'}
                                    </span>
                                </div>

                                <div className="message-body-box">
                                    <p className="message-text">{msg.mensaje}</p>
                                </div>

                                <div className="message-footer">
                                    <a href={`mailto:${msg.email}`} className="email-link">
                                        <Mail size={14} /> {msg.email}
                                    </a>
                                    <ExternalLink size={16} className="tech-icon" />
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="no-messages">
                            <p>NO SE HAN ENCONTRADO REPORTES EN LA BASE DE DATOS.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ListaMensajes;