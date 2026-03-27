import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Map as MapIcon, PhoneCall, Settings as SettingsIcon, LogOut, Mail } from 'lucide-react';

// --- ESTILOS Y COMPONENTES ---
import './App.css'; 
import Dashboard from './components/Dashboard';
import MapaPozos from './components/MapaPozos';
import FormularioContacto from './components/FormularioContacto';
import ListaMensajes from './components/ListaMensajes'; 
import Login from './components/Login';
import Navbar from './components/Navbar';
import Settings from './components/Settings';
import Register from './components/Register';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = () => {
      const savedUser = localStorage.getItem('user');
      const token = localStorage.getItem('token');
      if (savedUser && token && savedUser !== "undefined") {
        try {
          setUser(JSON.parse(savedUser));
        } catch (e) {
          localStorage.clear();
        }
      }
      setLoading(false);
    };
    checkAuth();
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
  };

  if (loading) {
  return (
    <div className="boot-screen">
      <div className="boot-container">
        <div className="ypf-logo-loader">YPF</div>
        <div className="boot-text">
          <p className="boot-line"> Establishing secure connection...</p>
          <p className="boot-line"> Loading Telemetry Modules...</p>
          <p className="boot-line"> Verifying encrypted handshake...</p>
        </div>
        <div className="progress-bar-container">
          <div className="progress-bar-fill"></div>
        </div>
        <span className="boot-status">SISTEMA INDUSTRIAL v1.0</span>
      </div>
    </div>
  );
}

  const isAuthenticated = !!user;
  const isAdmin = user?.role === 'admin' || user?.id === 1;

  return (
    <Router>
      <div className={`app-container ${!isAuthenticated ? 'auth-mode' : ''}`}>
        
        {/* SIDEBAR FIJO */}
        {isAuthenticated && (
          <nav className="sidebar">
            <div className="sidebar-header">
              <div className="ypf-logo-block">
                <span className="ypf-box">YPF</span>
                <div className="ypf-text">
                  <span className="industrial">INDUSTRIAL</span>
                  <span className="version">Telemetría v1.0</span>
                </div>
              </div>
            </div>

            <div className="nav-links">
              <Link to="/" className="nav-item">
                <LayoutDashboard size={18} /> <span>Dashboard</span>
              </Link>
              <Link to="/map" className="nav-item">
                <MapIcon size={18} /> <span>Mapa de Pozos</span>
              </Link>
              <Link to="/contact" className="nav-item">
                <PhoneCall size={18} /> <span>Soporte Técnico</span>
              </Link>

              {isAdmin && (
                <div className="admin-section">
                  <p className="nav-label">Administración</p>
                  <Link to="/admin/messages" className="nav-item admin-link">
                    <Mail size={18} /> <span>Bandeja de Entrada</span>
                  </Link>
                </div>
              )}
            </div>

            <div className="sidebar-footer">
              <Link to="/settings" className="nav-item">
                <SettingsIcon size={18} /> <span>Configuración</span>
              </Link>
              <button onClick={handleLogout} className="nav-item logout-btn-sidebar">
                <LogOut size={18} /> <span>Cerrar Sesión</span>
              </button>
            </div>
          </nav>
        )}

        {/* CONTENEDOR PRINCIPAL: No tiene scroll global */}
        <main className={isAuthenticated ? "main-content" : "main-content-full"}>
          {isAuthenticated && <Navbar user={user} />}

          {/* ESTE DIV TIENE EL SCROLL INTERNO */}
          <div className="page-content">
            <Routes>
              <Route path="/login" element={!isAuthenticated ? <Login setUser={setUser} /> : <Navigate to="/" />} />
              <Route path="/" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
              <Route path="/map" element={isAuthenticated ? <MapaPozos /> : <Navigate to="/login" />} />
              <Route path="/contact" element={isAuthenticated ? <FormularioContacto /> : <Navigate to="/login" />} />
              <Route path="/settings" element={isAuthenticated ? <Settings user={user} /> : <Navigate to="/login" />} />
              <Route path="/admin/messages" element={isAuthenticated && isAdmin ? <ListaMensajes /> : <Navigate to="/" />} />
              <Route path="*" element={<Navigate to={isAuthenticated ? "/" : "/login"} />} />
              <Route path="/register" element={<Register />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;