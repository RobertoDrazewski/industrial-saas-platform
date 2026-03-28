🌐 GeoIndustrial SaaS: IoT Telemetry & Asset Management Platform
🚀 The Solution
GeoIndustrial is an Enterprise-Grade SaaS platform engineered for real-time monitoring of critical assets in high-complexity sectors (Energy, Oil & Gas, Mining).

The system centralizes remote node telemetry into a high-precision "mission control" interface, allowing operators to identify geographical anomalies and performance bottlenecks through predictive analytics and advanced geospatial visualization.

✨ Key Technical Achievements
Real-Time Radar Alert System: Implemented a visual alerting engine using SVG expansion animations (Radar Effect) on map markers, programmatically synced with sensor-level critical thresholds.

Predictive AI Insights: Integrated a dual-stream Area Chart (Real Value vs. AI Projection) that allows operators to visualize potential failures before they occur.

Unified State Synchronization: Developed a "Single Source of Truth" architecture where the Map, KPIs, and AI reports react simultaneously to live telemetry streams.

Industrial Dark UX: Designed a low-fatigue interface for 24/7 control rooms, featuring Glassmorphism components and a "fiber-optic" terminal aesthetic.

🛠️ Technology Stack
Frontend (The Command Center)
React 18: Advanced Hooks and Effect management for asynchronous data pipelines.

Leaflet & React-Leaflet: High-performance geographic rendering with custom CartoDB Dark Matter layers.

Recharts: Dynamic data visualization with technical gradients and predictive line support.

Tailwind CSS: Responsive, industrial-grade design system.

Backend & Data (The Engine)
Node.js & Express: Low-latency RESTful architecture.

Sequelize ORM: Secure relational data management, migrations, and schema integrity in MySQL.

Python (IoT Simulation Core): Multi-threaded generation of synthetic telemetry (Pressure/Temperature) simulating the Neuquina Basin (Vaca Muerta).

📐 System Architecture & Workflow
Ingestion Layer (Python): simulator.py generates dynamic coordinates and physical data; main.py validates and pipes this stream to the API.

Service Layer (Node.js): Handles JWT authentication and exposes optimized telemetry endpoints for high-frequency polling.

Visualization Layer (React): * Tactical Map HUD: Features asset filtering and real-time radar pulsing for critical nodes.

Telemetry Table HUD: Transparent floating UI for raw log monitoring without losing geographic context.

🗄️ Database Schema (Relational Model)

The system uses a One-to-Many ($1:N$) relationship between Assets and Telemetry to maintain historical data integrity and performance.

1. Assets Table (devices)Stores the physical and geographical metadata of each industrial node.id (Primary Key): Unique identifier for the well/node.name: Industrial designation (e.g., "Well 9 - El Orejano").latitude / longitude: Decimal coordinates for geospatial mapping.status: Current operational state (Operational, Warning, Critical).

2. Telemetry Table (telemetry)Stores time-series data received from the IoT simulators.id (Primary Key): Unique entry identifier.device_id (Foreign Key): Relates the data to a specific asset in the devices table.pressure: Real-time PSI readings.temperature: Real-time Celsius readings.timestamp: Automatically generated record of the reading time for historical charting.

🚦 Execution Guide
To run the full ecosystem, open four separate terminals and follow these steps:

1. IoT Simulator (Python)
Simulates real-world industrial sensor data from the field.

Bash
cd backend/scripts
# pip install requests
python simulator.py

2. Telemetry Processor (Python)

Validates and sends the telemetry stream to the database via the API.

Bash
cd backend/scripts
python main.py

3. Backend API (Node.js)

The core engine handling security, logic, and data serving.

Bash
cd backend
npm install
npm start

4. Frontend Dashboard (React)

The final user interface for the mission operator.

Bash
cd frontend
npm install
npm start

📈 Roadmap

[x] Integrated Map-AI-KPI synchronization.

[x] Tactical radar effect for critical assets.

[ ] Implement WebSockets for native server-to-client telemetry push.

[ ] Automated AI-generated PDF performance reports.