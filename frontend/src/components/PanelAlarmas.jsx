import React, { useState, useEffect } from 'react';
import { 
  RefreshCw, ShieldAlert, Gauge, 
  X, Zap, Activity, Info 
} from 'lucide-react';
import './PanelAlarmas.css';

const PanelAlarmas = () => {
  const [reportes, setReportes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorConn, setErrorConn] = useState(null);
  const [selectedReporte, setSelectedReporte] = useState(null);

  const fetchReports = async () => {
    setLoading(true);
    setErrorConn(null);
    try {
      // 1. Recuperamos el token del localStorage
      const token = localStorage.getItem('token');

      // 2. Verificamos si existe el token antes de disparar la petición
      if (!token) {
        throw new Error("No hay sesión activa. Por favor, inicia sesión.");
      }

      // 3. Petición con Headers de Autorización
      const response = await fetch(`http://localhost:4001/api/telemetry/latest?t=${Date.now()}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` // <--- CLAVE PARA EL MIDDLEWARE PROTECT
        }
      });

      if (response.status === 401 || response.status === 403) {
        throw new Error("Sesión expirada. Vuelve a iniciar sesión.");
      }

      if (!response.ok) throw new Error(`HTTP_${response.status}`);

      const data = await response.json();
      
      // Mapeo flexible
      const listaLimpia = Array.isArray(data) ? data : (data.data || data.results || []);

      // Ordenamos por ID descendente y mostramos los últimos 10
      const ultimos10 = [...listaLimpia]
        .sort((a, b) => b.id - a.id)
        .slice(0, 10);

      setReportes(ultimos10);
      console.log("📡 Datos recibidos:", ultimos10);

    } catch (error) {
      console.error("❌ Error en PanelAlarmas:", error.message);
      setErrorConn(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
    const interval = setInterval(fetchReports, 10000); 
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="alerts-page-container">
      {/* HEADER */}
      <div className="alerts-industrial-header">
        <div className="header-left">
          <ShieldAlert size={32} className="main-alert-icon" />
          <div className="header-titles">
            <h1>LOG_INFRAESTRUCTURA_IA</h1>
            <p className="terminal-text">
              {loading ? "CONECTANDO..." : `SISTEMA ONLINE | ${reportes.length} REPORTES`}
            </p>
          </div>
        </div>
        <button onClick={fetchReports} className="sync-button" disabled={loading}>
          <RefreshCw size={18} className={loading ? 'spin' : ''} /> 
          RE-ESCANEAR
        </button>
      </div>

      {/* ERROR DE CONEXIÓN O SESIÓN */}
      {errorConn && (
        <div className="conn-error-box">
          <Zap size={16} /> <span>{errorConn}</span>
        </div>
      )}

      {/* TABLA INDUSTRIAL */}
      <div className="alerts-table-wrapper">
        {reportes.length > 0 ? (
          <table className="alerts-table">
            <thead>
              <tr>
                <th>ID_REP</th>
                <th>DISPOSITIVO</th>
                <th>TIPO</th>
                <th>VALOR_IA</th>
                <th>HORA</th>
                <th>ACCION</th>
              </tr>
            </thead>
            <tbody>
              {reportes.map((item) => (
                <tr 
                  key={item.id} 
                  className={Number(item.value) > 80 ? "critical-row-animation" : ""}
                >
                  <td className="well-number">#{item.id}</td>
                  <td>ID_{item.device_id}</td>
                  <td><Activity size={14} style={{display: 'inline', marginRight: '5px'}}/>{item.type}</td>
                  <td className={Number(item.value) > 80 ? "text-danger" : ""}>
                    <Gauge size={14} style={{display: 'inline', marginRight: '5px'}}/>
                    <strong>{item.value}{item.unit}</strong>
                  </td>
                  <td className="timestamp">
                    {new Date(item.createdAt).toLocaleTimeString()}
                  </td>
                  <td>
                    <button className="action-btn-intervene" onClick={() => setSelectedReporte(item)}>
                      <Info size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="system-ok">
            {!loading && !errorConn && "SIN REGISTROS RECIENTES"}
            {loading && "CONSULTANDO BASE DE DATOS YPF..."}
          </div>
        )}
      </div>

      {/* MODAL DE DETALLES */}
      {selectedReporte && (
        <div className="modal-overlay">
          <div className="industrial-modal">
            <div className="modal-header">
              <div className="modal-title">
                <Zap size={20} color="#10b981" />
                <h2>DETALLES TÉCNICOS: #{selectedReporte.id}</h2>
              </div>
              <button className="close-modal" onClick={() => setSelectedReporte(null)}><X size={24} /></button>
            </div>
            <div className="modal-body">
              <div className="telemetry-grid">
                <div className="telemetry-card">
                  <label>PREDICCIÓN IA</label>
                  <div className={`val ${Number(selectedReporte.value) > 80 ? 'red' : ''}`}>
                    {selectedReporte.value}{selectedReporte.unit}
                  </div>
                  <div className="status-bar-bg">
                    <div 
                      className={`status-bar-fill ${Number(selectedReporte.value) > 80 ? 'red' : 'green'}`} 
                      style={{width: `${Math.min(selectedReporte.value, 100)}%`}}
                    ></div>
                  </div>
                </div>
                <div className="telemetry-card">
                  <label>EMPRESA_ID</label>
                  <div className="val">{selectedReporte.company_id}</div>
                </div>
              </div>
              <div className="alert-log-box">
                <h4>TIMESTAMP INFO</h4>
                <div className="log-entry"><span>ORIGEN:</span> {selectedReporte.type}</div>
                <div className="log-entry"><span>REGISTRO:</span> {new Date(selectedReporte.createdAt).toLocaleString()}</div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setSelectedReporte(null)}>CERRAR</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PanelAlarmas;