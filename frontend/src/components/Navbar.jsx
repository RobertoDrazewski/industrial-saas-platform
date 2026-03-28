import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Bell, ChevronDown, Activity, ShieldCheck } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ user }) => {
  const navigate = useNavigate();
  const [alertCount, setAlertCount] = useState(0);

  // Sincronizamos el conteo de alertas para que la campana avise
  useEffect(() => {
    const checkAlerts = async () => {
      try {
        const response = await fetch('http://localhost:4001/api/telemetry/latest');
        const data = await response.json();
        const critical = data.filter(pozo => pozo.pressure > 80).length;
        setAlertCount(critical);
      } catch (err) {
        console.error("Error de sincronización");
      }
    };
    checkAlerts();
    const interval = setInterval(checkAlerts, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <nav className="top-navbar">
      <div className="navbar-left">
        <div className="connection-status">
          <div className="online-dot"></div>
          <span className="status-text">SISTEMA CONECTADO</span>
        </div>
        <div className="nav-divider-v"></div>
        <span className="breadcrumb-path">ADMIN / <span className="active-page">CENTRAL</span></span>
      </div>

      <div className="navbar-right">
        {/* BOTÓN CAMPANA: Al hacer clic navega directamente al nuevo componente */}
        <button 
          className={`alert-bell-btn ${alertCount > 0 ? 'pulse-alert' : ''}`}
          onClick={() => navigate('/admin/alerts')} 
          title="Ver Panel de Alarmas"
        >
          <Bell size={22} />
          {alertCount > 0 && <span className="bell-badge">{alertCount}</span>}
        </button>

        <div className="nav-divider-v"></div>

        {/* PERFIL DE USUARIO: Más espaciado y claro */}
        <div className="user-profile-block">
          <div className="user-details">
            <p className="u-name">{user?.name || 'Operador'}</p>
            <p className="u-role">{user?.role?.toUpperCase() || 'USUARIO'}</p>
          </div>
          <div className="avatar-wrapper">
            <div className="avatar-hex">
              {user?.name?.charAt(0) || 'U'}
            </div>
          </div>
          <ChevronDown size={14} className="chevron-ui" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;