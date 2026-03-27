# 🌐 GeoIndustrial SaaS: IoT Telemetry & Asset Management Platform

[![React](https://img.shields.io/badge/Frontend-React-61DAFB?style=flat&logo=react)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?style=flat&logo=node.js)](https://nodejs.org/)
[![MySQL](https://img.shields.io/badge/Database-MySQL-4479A1?style=flat&logo=mysql)](https://www.mysql.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## 🚀 The Solution
**GeoIndustrial** is a robust **Enterprise SaaS** platform designed for real-time monitoring of critical assets in high-complexity environments (Energy, Oil & Gas, Mining). 

The system centralizes remote node telemetry into a high-precision "mission control" interface, enabling operators to identify geographical failures and performance bottlenecks before they escalate into costly incidents.

---

## ✨ Core SaaS Features

* **Multi-Tenant Architecture:** Built to manage multiple operating companies with strict data isolation and security.
* **Geofencing & Live Mapping:** Dynamic visualization using optimized map layers (Leaflet) with real-time status filtering (Operational / Warning / Critical).
* **Industrial Telemetry Terminal:** A low-fatigue UI (Industrial Dark Mode) inspired by AI control consoles for high-pressure environments.
* **RBAC (Role-Based Access Control):** Granular permission system (Admin, Operator, Auditor) secured via **JWT** (JSON Web Tokens).
* **High-Availability REST API:** Scalable Node.js backend capable of processing constant data streams from remote IoT sensors.

---

## 🛠️ Technology Stack

### **Frontend (The Command Center)**
- **React 18**: Utilizing Hooks for complex state management.
- **Leaflet & React-Leaflet**: High-performance geographic rendering.
- **Lucide Icons**: Clear, technical iconography for telemetry.
- **Tailwind CSS**: Responsive, consistent industrial design.

### **Backend (The Engine)**
- **Node.js & Express**: Low-latency communication framework.
- **Sequelize ORM**: Secure relational data management and migrations.
- **MySQL**: Persistent storage for mission-critical data.
- **Bcrypt & JWT**: Industry-standard credential encryption and session handling.

---

## 📐 System Architecture

The project follows a strict **Separation of Concerns (SoC)**:
1.  **Access Layer:** Token validation and input sanitization to prevent injection.
2.  **Logic Layer:** Asset state processing and SaaS business logic.
3.  **Data Layer:** Optimized SQL queries to ensure referential integrity and prevent data truncation.

---

---

## 🚦 Execution Guide

To run the full ecosystem, follow these steps in order. Open a separate terminal for each one:

### 1. IoT Simulator (Python)
This script simulates real-time telemetry data from industrial nodes in the Neuquina Basin.
```bash
cd backend/scripts
# Install dependencies if needed: pip install requests
python simulator.py

2. Main Telemetry Processor (Python)
This script "listens" or processes the incoming data before it hits the database/API.

cd backend/scripts
python main.py

3. Backend API (Node.js)
The core engine that serves the data to the web interface.

cd backend
npm start

Gemini said
Para que tu README sea realmente útil para un reclutador o un desarrollador que quiera probar tu sistema, vamos a añadir una sección clara de "Execution Guide".

Como tu proyecto ahora tiene tres partes (Simulador Python, Backend Node y Frontend React), la estructura debe ser muy organizada.

📄 Actualización para tu README.md (Sección de Ejecución)
Copia y pega este bloque dentro de tu archivo, justo después de la sección de instalación:

Markdown
---

## 🚦 Execution Guide

To run the full ecosystem, follow these steps in order. Open a separate terminal for each one:

### 1. IoT Simulator (Python)
This script simulates real-time telemetry data from industrial nodes in the Neuquina Basin.
```bash
cd backend/scripts
# Install dependencies if needed: pip install requests
python simulator.py
2. Main Telemetry Processor (Python)
This script "listens" or processes the incoming data before it hits the database/API.

Bash
cd backend/scripts
python main.py
3. Backend API (Node.js)
The core engine that serves the data to the web interface.

Bash
cd backend
npm start

4. Frontend Dashboard (React)

cd frontend
npm start

🛠️ System Workflow

simulator.py: Generates synthetic coordinates and pressure/temperature data.

main.py: Intercepts and validates the telemetry stream.

Node.js API: Stores the data in MySQL and provides the REST endpoints.

React Dashboard: Renders the Map and the Terminal-style Asset Table.