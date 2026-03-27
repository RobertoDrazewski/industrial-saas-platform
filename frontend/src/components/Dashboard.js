import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Line } from 'recharts';
import { Activity, Droplets, Thermometer, AlertTriangle, Map as MapIcon, Brain } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import API from '../services/api';
import './Dashboard.css';

const customIcon = new L.Icon({
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

const dataIA = [
    { name: 'Lun', desgaste: 20, prediccion: 25 },
    { name: 'Mar', desgaste: 28, prediccion: 30 },
    { name: 'Mie', desgaste: 35, prediccion: 42 },
    { name: 'Jue', desgaste: 45, prediccion: 55 },
    { name: 'Vie', desgaste: 52, prediccion: 70 },
];

const pozosUbicacion = [
    { id: 1, name: "Pozo 1 - Loma Campana", lat: -38.45, lng: -68.80 },
    { id: 2, name: "Pozo 2 - Tratayen", lat: -38.52, lng: -68.95 },
    { id: 3, name: "Pozo 3 - Bandurria Sur", lat: -38.38, lng: -69.10 },
    { id: 4, name: "Pozo 4 - Sierras Blancas", lat: -38.25, lng: -68.85 },
    { id: 5, name: "Pozo 5 - Cruz de Lorena", lat: -38.60, lng: -68.70 },
    { id: 6, name: "Pozo 6 - Aguada del Chañar", lat: -38.35, lng: -68.90 },
    { id: 9, name: "Pozo 9 - El Orejano", lat: -38.50, lng: -68.75 },
];

const Dashboard = () => {
    const [telemetry, setTelemetry] = useState({ pressure: 0, temperature: 0 });
    const [selectedPozo, setSelectedPozo] = useState({ id: 9, name: "Pozo 9 - El Orejano" });
    const [loading, setLoading] = useState(true);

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
                } else {
                    setTelemetry({ pressure: 0, temperature: 0 });
                }
                setLoading(false);
            } catch (err) {
                console.error("Error en conexión de telemetría:", err);
            }
        };

        const interval = setInterval(fetchTelemetry, 2500);
        return () => clearInterval(interval);
    }, [selectedPozo]);

    const isCritical = telemetry.temperature > 85;

    return (
        <div className="dashboard-container">
            
            {/* --- BLOQUE 1: KPIs --- */}
            <div className="kpi-grid">
                <div className={`kpi-card ${isCritical ? 'alert-critical' : 'status-ok'}`}>
                    <div>
                        <p className="kpi-label">📍 {selectedPozo.name}</p>
                        <h3 className="kpi-value">{Number(telemetry.pressure).toFixed(1)} <span className="kpi-unit">PSI</span></h3>
                    </div>
                    <Activity size={32} color={isCritical ? "#ef4444" : "#3b82f6"} />
                </div>

                <div className={`kpi-card ${isCritical ? 'alert-critical' : 'status-ok'}`}>
                    <div>
                        <p className="kpi-label">Sensor Térmico</p>
                        <h3 className="kpi-value">{Number(telemetry.temperature).toFixed(1)} <span className="kpi-unit">°C</span></h3>
                    </div>
                    <Thermometer size={32} color={isCritical ? "#ef4444" : "#f97316"} className={isCritical ? "animate-pulse" : ""} />
                </div>

                <div className="kpi-card">
                    <div>
                        <p className="kpi-label">Nodo Activo</p>
                        <h3 className="kpi-value">P-{selectedPozo.id}</h3>
                    </div>
                    <Droplets className="text-green-500" size={32} />
                </div>

                <div className={`kpi-card ${isCritical ? 'alert-critical' : ''}`}>
                    <div>
                        <p className="kpi-label">IA Predictiva</p>
                        <h3 className="kpi-value">{isCritical ? 'RIESGO' : 'ESTABLE'}</h3>
                    </div>
                    <AlertTriangle size={32} color={isCritical ? "#ef4444" : "#3b82f6"} className={isCritical ? "animate-bounce" : ""} />
                </div>
            </div>

            <div className="dashboard-content-grid">
                
                {/* --- MAPA --- */}
                <div className="content-box">
                    <h2 className="content-title"><MapIcon size={20} /> Control Geográfico</h2>
                    <div className="map-frame" style={{ flex: 1, minHeight: '300px', borderRadius: '8px', overflow: 'hidden' }}>
                        <MapContainer center={[-38.41, -68.81]} zoom={9} style={{ height: "100%", width: "100%" }}>
                            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                            {pozosUbicacion.map(pozo => (
                                <Marker 
                                    key={pozo.id} 
                                    position={[pozo.lat, pozo.lng]} 
                                    icon={customIcon}
                                    eventHandlers={{ click: () => setSelectedPozo(pozo) }}
                                >
                                    <Popup><b>{pozo.name}</b></Popup>
                                    <Circle 
                                        center={[pozo.lat, pozo.lng]} 
                                        radius={pozo.id === selectedPozo.id ? 8000 : 3000} 
                                        pathOptions={{ 
                                            color: pozo.id === selectedPozo.id ? (isCritical ? '#ef4444' : '#10b981') : '#3b82f6', 
                                            fillOpacity: 0.2 
                                        }} 
                                    />
                                </Marker>
                            ))}
                        </MapContainer>
                    </div>
                </div>

                {/* --- GRÁFICO E IA INSIGHT --- */}
                <div className="content-box" style={{ justifyContent: 'space-between' }}>
                    <h2 className="content-title"><Brain size={20} /> Inteligencia Predictiva</h2>
                    
                    <div style={{ flex: 1, minHeight: '180px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={dataIA}>
                                <defs>
                                    <linearGradient id="colorIA" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={isCritical ? "#ef4444" : "#10b981"} stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor={isCritical ? "#ef4444" : "#10b981"} stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} />
                                <YAxis hide />
                                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', color: '#f8fafc' }} />
                                <Area type="monotone" dataKey="prediccion" stroke={isCritical ? "#ef4444" : "#10b981"} strokeWidth={3} fill="url(#colorIA)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    {/* --- SECCIÓN DE IA REPARADA (SIN FONDO BLANCO, LETRAS VERDES) --- */}
                    <div className="ia-insight-footer">
                        <h4>REPORTE IA - {selectedPozo.name}</h4>
                        <p>
                            {selectedPozo.id === 9
                                ? (isCritical 
                                    ? `⚠️ ALERTA: Fatiga térmica detectada (${telemetry.temperature}°C). El modelo proyecta una parada no programada en 36hs. Iniciar purga de seguridad.`
                                    : "✅ Estado Óptimo. El modelo predictivo no detecta anomalías de presión o temperatura para las próximas 12 horas operativas."
                                  )
                                : `ℹ️ Monitoreo Pasivo. El pozo ${selectedPozo.id} está en standby. Telemetría nominal para activos fuera de servicio.`
                            }
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;