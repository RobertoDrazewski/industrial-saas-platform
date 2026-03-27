import React, { useEffect, useState } from 'react';
import { Mail, Clock, User, MessageSquare, AlertCircle } from 'lucide-react';
import './ListaMensajes.css';

const ListaMensajes = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMessages = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await fetch('http://localhost:4001/api/contact/all', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await response.json();
                
                if (data.ok) {
                    setMessages(data.messages);
                } else {
                    setError(data.msg || "Error al cargar mensajes");
                }
            } catch (err) {
                setError("No se pudo conectar con el servidor");
            } finally {
                setLoading(false);
            }
        };

        fetchMessages();
    }, []);

    if (loading) return <div className="p-10 text-slate-400">Accediendo a la base de datos de mensajes...</div>;

    return (
        <div className="messages-container">
            <div className="messages-header">
                <Mail className="text-blue-400" size={28} />
                <div>
                    <h2>Bandeja de Entrada</h2>
                    <p className="text-slate-500 text-sm">Gestión de consultas técnicas y soporte</p>
                </div>
            </div>

            {error && (
                <div className="status-message status-error mb-6">
                    <AlertCircle size={20} />
                    <span>{error}</span>
                </div>
            )}

            <div className="messages-grid">
                {messages.length === 0 ? (
                    <div className="no-messages">
                        <MessageSquare size={48} className="text-slate-700 mb-2" />
                        <p>No hay mensajes nuevos en la base de datos.</p>
                    </div>
                ) : (
                    messages.map(msg => (
                        <div key={msg.id} className="message-card">
                            <div className="message-card-header">
                                <span className="subject">{msg.subject}</span>
                                <span className="status-badge">Nuevo</span>
                            </div>
                            <div className="message-info">
                                <span><User size={14} /> {msg.name}</span>
                                <span><Clock size={14} /> {new Date(msg.createdAt).toLocaleDateString()}</span>
                            </div>
                            <div className="message-body-box">
                                <p className="message-body">{msg.message}</p>
                            </div>
                            <div className="message-footer">
                                <span className="email-link">{msg.email}</span>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default ListaMensajes;