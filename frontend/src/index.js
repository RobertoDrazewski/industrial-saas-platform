import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Asegúrate de tener este archivo aunque esté vacío
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);