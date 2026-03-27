import React, { useEffect, useState } from 'react';
import { Mail, Clock, User, MessageSquare, Send, AlertCircle, Loader2 } from 'lucide-react';
import './Inbox.css';

const Inbox = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMessages = async () => {
            const token = localStorage.getItem('token');
            try {
                const response = await fetch('http://localhost:4001/api/contact/all', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (!response.ok) throw new Error("No se pudo conectar con el servidor");
                const data = await response.json();
                setMessages(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchMessages();
    }, []);

    if (loading) return (
        <div className="inbox-status"><Loader2 className="animate-spin" /> Cargando mensajes...</div>
    );

    return (
        <div className="inbox-container">
            <div className="inbox-header">
                <h2><Mail size={24} /> Bandeja de Entrada</h2>
                <span className="msg-count">{messages.length} consultas totales</span>
            </div>

            <div className="messages-grid">
                {error ? (
                    <div className="error-box"><AlertCircle /> {error}</div>
                ) : messages.length === 0 ? (
                    <div className="empty-box"><MessageSquare /> No hay mensajes nuevos.</div>
                ) : (
                    messages.map((msg) => (
                        <div key={msg.id} className="message-card">
                            <div className="card-header">
                                <div className="user-info">
                                    <div className="avatar">{msg.nombre[0]}</div>
                                    <div>
                                        <h4>{msg.nombre}</h4>
                                        <span>{msg.email}</span>
                                    </div>
                                </div>
                                <div className="date-badge">
                                    <Clock size={12} /> {new Date(msg.fecha).toLocaleDateString()}
                                </div>
                            </div>
                            
                            <div className="card-body">
                                <p>{msg.mensaje}</p>
                            </div>

                            <div className="card-footer">
                                <a href={`mailto:${msg.email}`} className="btn-respond">
                                    <Send size={14} /> Responder a {msg.nombre}
                                </a>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Inbox;