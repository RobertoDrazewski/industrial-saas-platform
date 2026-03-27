import React from 'react';
import { User, Bell, ChevronDown } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ user }) => {
  return (
    <nav className="top-navbar">
      <div className="navbar-left">
        <span className="breadcrumb">Plataforma</span> / <span className="current-page">Dashboard</span>
      </div>

      <div className="navbar-right">
        {/* Notificaciones opcionales */}
        <button className="nav-icon-btn">
          <Bell size={18} />
          <span className="notification-dot"></span>
        </button>

        <div className="vertical-divider"></div>

        {/* Perfil del Usuario */}
        <div className="user-profile-nav">
          <div className="user-avatar-mini">
            {user?.nombre?.charAt(0) || 'U'}
          </div>
          <div className="user-info-text">
            <p className="user-name">{user?.nombre || 'Usuario'}</p>
            <p className="user-role">{user?.role?.toUpperCase() || 'OPERADOR'}</p>
          </div>
          <ChevronDown size={14} className="text-slate-400" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;