import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import { Terminal, Activity, Loader2, Cpu } from 'lucide-react'; 
import 'leaflet/dist/leaflet.css';
import './MapaPozos.css';

// Componente para asegurar que el mapa ocupe el contenedor correctamente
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

    const fetchAssets = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            setError("AUTH_REQUIRED: Inicie sesión");
            setLoading(false);
            return;
        }
        try {
            const response = await fetch('http://localhost:4001/api/telemetry/assets/all', {
                headers: { 
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });
            if (!response.ok) throw new Error(`SYS_ERR: ${response.status}`);
            const data = await response.json();
            setDevices(Array.isArray(data) ? data : []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAssets();
        const interval = setInterval(fetchAssets, 15000); // Auto-update cada 15s
        return () => clearInterval(interval);
    }, []);

    const centroVacaMuerta = [-38.29, -68.90];

    if (loading) return (
        <div className="loading-container terminal-style">
            <Loader2 className="animate-spin text-blue-500" size={40} />
            <p className="typing-effect">{'>'} ESTABLECIENDO ENLACE SATELITAL...</p>
        </div>
    );

    return (
        <div className="map-page-wrapper">
            {/* HUD SUPERIOR: INFORMACIÓN DE RED */}
            <div className="map-overlay-header">
                <div className="terminal-block">
                    <div className="terminal-label"><Terminal size={12} /> SISTEMA</div>
                    <div className="terminal-value">VACA_MUERTA_RT</div>
                </div>
                <div className="terminal-block">
                    <div className="terminal-label">NODOS_ACTIVOS</div>
                    <div className="terminal-value">{String(devices.length).padStart(3, '0')}</div>
                </div>
                <div className="terminal-block">
                    <div className="terminal-label">ESTADO</div>
                    <div className="terminal-value text-green-400"><Activity size={12} /> ONLINE</div>
                </div>
            </div>

            {/* MAPA FULLSCREEN */}
            <div className="map-fullscreen-container">
                <MapContainer center={centroVacaMuerta} zoom={9} zoomControl={false} style={{ height: '100%', width: '100%' }}>
                    <TileLayer 
                        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                        attribution='&copy; OpenStreetMap &copy; CARTO'
                    />
                    <RecalcularMapa />
                    {devices.map((dev) => {
                        const lat = parseFloat(dev.latitude);
                        const lng = parseFloat(dev.longitude);
                        if (isNaN(lat) || isNaN(lng)) return null;

                        const esAlerta = dev.status === 'alert';

                        return (
                            <CircleMarker
                                key={dev.id}
                                center={[lat, lng]}
                                radius={esAlerta ? 10 : 7}
                                pathOptions={{
                                    color: esAlerta ? '#ff3333' : '#22c55e',
                                    fillColor: esAlerta ? '#ff3333' : '#22c55e',
                                    fillOpacity: 0.8,
                                    weight: esAlerta ? 2 : 1,
                                    className: esAlerta ? 'leaflet-radar-pulse' : '' // CLAVE PARA EL CSS
                                }}
                            >
                                <Popup>
                                    <div className="terminal-popup">
                                        <div className={`popup-id ${esAlerta ? 'bg-red' : 'bg-green'}`}>
                                            ID_{dev.id}
                                        </div>
                                        <div className="popup-body">
                                            <p><strong>ACTIVO:</strong> {dev.name}</p>
                                            <p><strong>STATUS:</strong> {dev.status?.toUpperCase()}</p>
                                        </div>
                                    </div>
                                </Popup>
                            </CircleMarker>
                        );
                    })}
                </MapContainer>
            </div>

            {/* HUD INFERIOR: TABLA TRANSPARENTE */}
            <div className="map-overlay-table">
                <div className="table-header-ia">
                    <Cpu size={16} /> <span>LOG_TELEMETRÍA_ACTIVA</span>
                </div>
                <div className="table-scroll-area">
                    <table className="assets-table-transparent">
                        <thead>
                            <tr>
                                <th>REF</th>
                                <th>NOMBRE_ACTIVO</th>
                                <th>LAT | LNG</th>
                                <th>ESTADO</th>
                            </tr>
                        </thead>
                        <tbody>
                            {devices.map((dev) => (
                                <tr key={dev.id}>
                                    <td className="text-blue-400">#{dev.id}</td>
                                    <td>{dev.name}</td>
                                    <td className="font-mono text-xs text-slate-400">
                                        {parseFloat(dev.latitude).toFixed(3)} | {parseFloat(dev.longitude).toFixed(3)}
                                    </td>
                                    <td>
                                        <span className={`pill-status ${dev.status === 'alert' ? 'is-alert' : 'is-ok'}`}>
                                            {dev.status === 'alert' ? '!! ALERT' : 'OK OPER'}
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