import React from 'react';
// Importamos Settings como SettingsIcon para que no choque con el nombre del componente
import { User, Shield, Database, CheckCircle, Settings as SettingsIcon } from 'lucide-react';
import './Settings.css';

const Settings = ({ user }) => {
  return (
    <div className="settings-container">
      <header className="settings-header">
        {/* CORRECCIÓN: Usamos SettingsIcon en lugar de <Settings /> */}
        <h2><SettingsIcon size={24} /> Configuración del Sistema</h2>
        <p>Gestiona tu perfil y preferencias de telemetría</p>
      </header>

      <div className="settings-grid">
        {/* Tarjeta de Perfil */}
        <div className="settings-card">
          <div className="card-icon"><User size={20} /></div>
          <div className="card-content">
            <h3>Información de Perfil</h3>
            <div className="profile-detail">
              <label>Nombre Completo</label>
              <p>{user?.nombre || 'Operario YPF'}</p>
            </div>
            <div className="profile-detail">
              <label>Correo Electrónico</label>
              <p>{user?.email || 'usuario@ypf.com'}</p>
            </div>
            <div className="profile-detail">
              <label>Rol de Acceso</label>
              <span className="role-badge">{user?.role || 'Operador'}</span>
            </div>
          </div>
        </div>

        {/* Tarjeta de Seguridad */}
        <div className="settings-card">
          <div className="card-icon"><Shield size={20} /></div>
          <div className="card-content">
            <h3>Seguridad</h3>
            <p className="card-desc">Mantén tu cuenta protegida</p>
            <button className="settings-btn-secondary" type="button">
              Cambiar Contraseña
            </button>
            <div className="status-item">
              <CheckCircle size={14} color="#10b981" />
              <span>Autenticación por Token Activa</span>
            </div>
          </div>
        </div>

        {/* Tarjeta de Sistema */}
        <div className="settings-card">
          <div className="card-icon"><Database size={20} /></div>
          <div className="card-content">
            <h3>Estado de Conexión</h3>
            <p className="card-desc">Servidor de Base de Datos</p>
            <div className="db-status">
              <div className="status-dot online"></div>
              <span>Conectado a MySQL (Puerto 4001)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;