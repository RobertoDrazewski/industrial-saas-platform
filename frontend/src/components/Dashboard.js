import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, Thermometer, Map as MapIcon, Brain, Cpu, Zap } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import API from '../services/api';
import './Dashboard.css';

const MapResizer = () => {
    const map = useMap();
    useEffect(() => {
        setTimeout(() => map.invalidateSize(), 500);
    }, [map]);
    return null;
};

const pozosUbicacion = [
    { id: 1, name: "Pozo 1 - Loma Campana", lat: -38.45, lng: -68.80 },
    { id: 2, name: "Pozo 2 - Tratayen", lat: -38.52, lng: -68.95 },
    { id: 3, name: "Pozo 3 - Bandurria Sur", lat: -38.38, lng: -69.10 },
    { id: 4, name: "Pozo 4 - Sierras Blancas", lat: -38.25, lng: -68.85 },
    { id: 9, name: "Pozo 9 - El Orejano", lat: -38.50, lng: -68.75 },
];

const Dashboard = () => {
    const [telemetry, setTelemetry] = useState({ pressure: 0, temperature: 0 });
    const [selectedPozo, setSelectedPozo] = useState(pozosUbicacion[4]); // Pozo 9
    const [dataIA, setDataIA] = useState([]);

    // 1. SINCRONIZACIÓN DE TELEMETRÍA
    useEffect(() => {
        const fetchTelemetry = async () => {
            try {
                const res = await API.get(`/telemetry/${selectedPozo.id}`);
                if (res.data && res.data.length > 0) {
                    const lastRead = res.data[res.data.length - 1];
                    setTelemetry({
                        pressure: lastRead.pressure || 0,
                        temperature: lastRead.temperature || 0
                    });
                    
                    // Generar datos de gráfico basados en la realidad actual
                    const base = lastRead.temperature || 40;
                    setDataIA([
                        { name: '00:00', real: base - 10, prediccion: base - 5 },
                        { name: '08:00', real: base - 5, prediccion: base },
                        { name: '16:00', real: base, prediccion: base + 15 },
                    ]);
                }
            } catch (err) { console.error("Error telemetría:", err); }
        };
        const interval = setInterval(fetchTelemetry, 2500);
        return () => clearInterval(interval);
    }, [selectedPozo]);

    // 2. LA "VERDAD" DEL SISTEMA (Umbral de Alerta)
    const isSystemCritical = telemetry.temperature > 85;

    return (
        <div className="dashboard-wrapper">
            <div className="dash-header">
                <div className="header-info">
                    <Cpu size={20} className="text-blue-500" />
                    <h1>OPERACIONES_CORE / <span className="text-blue-400">MONITOR_SINCRO</span></h1>
                </div>
                <div className="header-status">
                    <span className={`status-indicator ${isSystemCritical ? 'bg-red-glow' : 'bg-green-glow'}`}></span>
                    {isSystemCritical ? 'ALERTA_CRÍTICA_IA' : 'SISTEMA_ESTABLE_IA'}
                </div>
            </div>

            <div className="kpi-grid">
                <div className={`kpi-card-new ${isSystemCritical ? 'critical-border' : ''}`}>
                    <p className="kpi-tag">PRESIÓN_RED [ {selectedPozo.name} ]</p>
                    <div className="kpi-main">
                        <h3>{Number(telemetry.pressure).toFixed(1)} <small>PSI</small></h3>
                        <Activity size={24} className={isSystemCritical ? "text-red-500" : "text-blue-500"} />
                    </div>
                </div>

                <div className={`kpi-card-new ${isSystemCritical ? 'critical-bg' : ''}`}>
                    <p className="kpi-tag">SENSOR_TÉRMICO</p>
                    <div className="kpi-main">
                        <h3>{Number(telemetry.temperature).toFixed(1)} <small>°C</small></h3>
                        <Thermometer size={24} className={isSystemCritical ? "animate-pulse text-red-500" : "text-orange-500"} />
                    </div>
                </div>

                <div className="kpi-card-new">
                    <p className="kpi-tag">ID_ACTIVO</p>
                    <div className="kpi-main">
                        <h3>P-{selectedPozo.id}</h3>
                        <Zap size={24} className="text-yellow-500" />
                    </div>
                </div>
            </div>

            <div className="dashboard-main-content">
                <div className="content-panel map-panel">
                    <div className="panel-header">
                        <MapIcon size={16} /> <span>RED_SINCRO_GEOGRÁFICA</span>
                    </div>
                    <div className="map-container-dash">
                        <MapContainer center={[-38.41, -68.81]} zoom={8.5} zoomControl={false} style={{ height: "100%", width: "100%" }}>
                            <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
                            <MapResizer />
                            {pozosUbicacion.map(pozo => {
                                const esElSeleccionado = pozo.id === selectedPozo.id;
                                
                                // CLAVE: Solo se pone rojo si es el seleccionado Y la temperatura es alta
                                // O si quieres simular otros, pero aquí mandan los datos reales.
                                const pozoAlerta = esElSeleccionado && isSystemCritical;

                                return (
                                    <CircleMarker 
                                        key={pozo.id} 
                                        center={[pozo.lat, pozo.lng]} 
                                        radius={esElSeleccionado ? 10 : 6} 
                                        pathOptions={{ 
                                            color: pozoAlerta ? '#ff0000' : (esElSeleccionado ? '#3b82f6' : '#475569'), 
                                            fillColor: pozoAlerta ? '#ff0000' : (esElSeleccionado ? '#3b82f6' : '#1e293b'),
                                            fillOpacity: 0.8,
                                            className: pozoAlerta ? 'leaflet-radar-pulse' : '' 
                                        }}
                                        eventHandlers={{ click: () => setSelectedPozo(pozo) }}
                                    >
                                        <Popup className="dark-popup">
                                            <strong>{pozo.name}</strong>
                                            <p>{pozoAlerta ? '⚠️ ESTADO CRÍTICO' : '✅ OPERATIVO'}</p>
                                        </Popup>
                                    </CircleMarker>
                                );
                            })}
                        </MapContainer>
                    </div>
                </div>

                <div className="content-panel chart-panel">
                    <div className="panel-header">
                        <Brain size={16} /> <span>PREDICCIÓN_SINCRO_IA</span>
                    </div>
                    <div className="chart-area" style={{ height: '220px', padding: '15px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={dataIA}>
                                <defs>
                                    <linearGradient id="colorReal" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={isSystemCritical ? "#ef4444" : "#3b82f6"} stopOpacity={0.4}/>
                                        <stop offset="95%" stopColor={isSystemCritical ? "#ef4444" : "#3b82f6"} stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} />
                                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', color: '#f8fafc' }} />
                                <Area type="monotone" dataKey="prediccion" stroke="#6366f1" strokeDasharray="5 5" fill="transparent" />
                                <Area type="monotone" dataKey="real" stroke={isSystemCritical ? "#ef4444" : "#3b82f6"} fill="url(#colorReal)" strokeWidth={3} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <div className={`ia-insight-footer-new ${isSystemCritical ? 'bg-red-critical' : ''}`}>
                        <div className="ia-header-tag">STATUS_IA</div>
                        <p>
                            {isSystemCritical 
                                ? `⚠️ PELIGRO: ${selectedPozo.name} excede umbral de seguridad (${telemetry.temperature}°C).` 
                                : `✅ NOMINAL: ${selectedPozo.name} estable.`
                            }
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;