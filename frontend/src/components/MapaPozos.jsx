import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import { Terminal, Activity, Loader2, Cpu } from 'lucide-react'; 
import 'leaflet/dist/leaflet.css';
import './MapaPozos.css';

const RecalcularMapa = () => {
    const map = useMap();
    useEffect(() => {
        const timer = setTimeout(() => { map.invalidateSize(); }, 400);
        return () => clearTimeout(timer);
    }, [map]);
    return null;
};

const MapaPozos = () => {
    const [devices, setDevices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAssets = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                setError("AUTH_REQUIRED: No hay sesión activa.");
                setLoading(false);
                return;
            }
            try {
                const response = await fetch('http://localhost:4001/api/telemetry/assets/all', {
                    method: 'GET', // Especificamos método
                    headers: { 
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });
                
                if (!response.ok) throw new Error(`SYS_ERR: ${response.status}`);
                
                const data = await response.json();
                setDevices(Array.isArray(data) ? data : []); // Nos aseguramos de que sea un array
            } catch (err) {
                console.error("Fetch error:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchAssets();
    }, []);

    const centroVacaMuerta = [-38.29, -68.90];

    if (loading) return (
        <div className="loading-container terminal-style">
            <Loader2 className="animate-spin text-green-500" size={40} />
            <p className="typing-effect">{'>'} INICIALIZANDO PROTOCOLO DE RED...</p>
        </div>
    );

    if (error) return (
        <div className="map-card-container terminal-style" style={{ justifyContent: 'center', alignItems: 'center' }}>
            <div className="terminal-value text-red-500">{'>'} ERROR_SISTEMA: {error}</div>
            <button onClick={() => window.location.reload()} className="pill pill-alert" style={{ marginTop: '20px', cursor: 'pointer' }}>
                REINTENTAR_CONEXION
            </button>
        </div>
    );

    return (
        <div className="map-card-container">
            <div className="map-header-terminal">
                <div className="terminal-block main-info">
                    <div className="terminal-label">
                        <Terminal size={14} className="text-green-500" />
                        <span>SISTEMA_GEOGRÁFICO_V4.0</span>
                    </div>
                    <div className="terminal-value main-title">
                        {'>'} MONITOR_ACTIVOS_CUENCA_NEUQUINA
                    </div>
                </div>

                <div className="terminal-stats-grid">
                    <div className="terminal-block">
                        <div className="terminal-label">ESTADO_RED</div>
                        <div className="terminal-value text-green-400">
                            <Activity size={12} /> ONLINE
                        </div>
                    </div>
                    <div className="terminal-block">
                        <div className="terminal-label">NODOS</div>
                        <div className="terminal-value">{String(devices.length).padStart(3, '0')}</div>
                    </div>
                    <div className="terminal-block">
                        <div className="terminal-label">ALERTAS</div>
                        {/* Corregido: blink-critical para que coincida con el CSS */}
                        <div className={`terminal-value ${devices.some(d => d.status === 'alert') ? 'text-red-500 blink-critical' : 'text-green-500'}`}>
                            {String(devices.filter(d => d.status === 'alert').length).padStart(3, '0')}
                        </div>
                    </div>
                </div>
            </div>

            <div className="map-viewport">
                <MapContainer center={centroVacaMuerta} zoom={9} style={{ height: '100%', width: '100%' }}>
                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                    <RecalcularMapa />
                    {devices.map((dev) => {
                        // VALIDACIÓN DE COORDENADAS (Evita crash de Leaflet)
                        const lat = parseFloat(dev.latitude);
                        const lng = parseFloat(dev.longitude);
                        if (isNaN(lat) || isNaN(lng)) return null;

                        return (
                            <CircleMarker
                                key={dev.id}
                                center={[lat, lng]}
                                radius={8}
                                pathOptions={{
                                    color: dev.status === 'alert' ? '#ef4444' : '#22c55e',
                                    fillColor: dev.status === 'alert' ? '#ef4444' : '#22c55e',
                                    fillOpacity: 0.8
                                }}
                            >
                                <Popup>
                                    <div className="terminal-popup">
                                        <div className="popup-header">ID_{dev.id}</div>
                                        <p>{'>'} NAME: {dev.name}</p>
                                        <p>{'>'} STATUS: {dev.status?.toUpperCase()}</p>
                                    </div>
                                </Popup>
                            </CircleMarker>
                        );
                    })}
                </MapContainer>
            </div>

            <div className="table-section">
                <div className="table-header-ia">
                    <Cpu size={16} /> <span>LOG_INFRAESTRUCTURA_SISTEMA</span>
                </div>
                <div className="table-wrapper">
                    <table className="assets-table">
                        <thead>
                            <tr>
                                <th># REF</th>
                                <th>NOMBRE_ACTIVO</th>
                                <th>COORD_DAT</th>
                                <th>ESTADO</th>
                            </tr>
                        </thead>
                        <tbody>
                            {devices.map((dev) => (
                                <tr key={dev.id} className="row-hover">
                                    <td className="text-green-500">[{dev.id}]</td>
                                    <td>{dev.name}</td>
                                    <td className="text-xs font-mono text-slate-500">
                                        {parseFloat(dev.latitude || 0).toFixed(3)} | {parseFloat(dev.longitude || 0).toFixed(3)}
                                    </td>
                                    <td>
                                        <span className={`pill ${dev.status === 'alert' ? 'pill-alert' : 'pill-ok'}`}>
                                            {dev.status === 'alert' ? '!!_ALERT' : 'OK_OPER'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default MapaPozos;