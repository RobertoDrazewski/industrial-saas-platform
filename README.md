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

## 🔧 Rapid Installation

1. **Clone and Install Dependencies:**
   ```bash
   git clone [https://github.com/your-username/geoindustrial-saas.git](https://github.com/RobertDrazewski/geoindustrial-saas.git)
   npm install --prefix backend
   npm install --prefix frontend