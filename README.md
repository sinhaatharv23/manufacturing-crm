# 🏭 Industrial BDA Lifecycle Tracker & CRM Platform

A premium full-stack MERN (MongoDB, Express.js, React, Node.js) application engineered for modern manufacturing corporations to automate, track, and audit their Business Development Associate (BDA) sales pipelines. Features an interactive visual analytics engine and automated financial auditing capabilities.

---

## 📂 System Folder Directory Structure

Below is the strict hierarchical structural architecture of the core codebase engine:

```text
manufacturing-crm/
├── backend/
│   ├── config/
│   │   └── db.js                 # Core database network configuration
│   ├── controllers/
│   │   └── pipelineController.js # Direct CRUD logic operations routers
│   ├── models/
│   │   └── Prospect.js           # Mongoose strict database structural schemas
│   ├── routes/
│   │   └── pipelineRoutes.js     # Express endpoint URL distribution maps
│   ├── .env                      # Cloud runtime credentials and private keys
│   ├── package.json              # Server dependencies and configuration scripts
│   └── server.js                 # Master bootup node runtime server engine
└── frontend/
    ├── public/                   # Asset distribution store nodes
    ├── src/
    │   ├── App.jsx               # UI view layer, dynamic charts & filtration algorithms
    │   ├── index.css             # Tailwind standard compilation core styling
    │   └── main.jsx              # Master DOM injection compiler script
    ├── .env                      # Global client runtime network endpoint keys
    ├── package.json              # UI dependencies (recharts, xlsx, tailwindcss)
    └── vite.config.js            # Vite asset compiler and bundler configurations

🚀 Key Architectural Features
Intake Engineering: Standardized multi-field client onboarding forms with strict schema-level validations and Mongoose-level constraints.

Live Operational Ledger: Real-time synchronized dashboard layout with no-refresh view mutations and automatic revenue calculation updates.

Global Query Matrix: Instant character-matching search engine coupled with lifecycle stage category filters.

Conversion Analytics: Dynamic circular donut chart mapping pipeline density distribution (powered by Recharts).

One-Click Financial Audit: Automated client registry spreadsheet extraction engine using native binary xlsx structures.

🛠️ System Pre-requisites
Ensure you have the following environmental runtime configurations established locally:

Node.js (v18.x or higher)

npm (v9.x or higher)

MongoDB Community Server (Running locally on port 27017 or an active cloud database cluster URI)

🔋 Environment Variables Configuration
The system isolates all credentials and dynamic ports using environments variables. Before boot-up, establish .env file configurations within the respective folder sub-layers.

1. Backend Server Configuration
Create a file named .env inside your backend/ folder and append:
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/manufacturing-crm

2. Frontend Application Configuration
Create a file named .env inside your frontend/ folder and append:
VITE_BACKEND_URL=http://localhost:5000/api/leads

🏁 Local Installation & Run Procedures
Follow this strict step-by-step sequence to spin up the local development instance.

Step 1: Initialize the Application Core
Clone the repository and jump straight into the root hub folder:
cd manufacturing-crm

Step 2: Configure and Run Backend Infrastructure
Open a fresh terminal layout pipeline and execute:

Move to the backend folder
cd backend

Inject essential full-stack structural dependencies
npm install

Initialize development runtime cluster via nodemon engine
npm run dev

The database and REST API routing pipelines should now be fully live locally via http://localhost:5000.

Step 3: Configure and Run Frontend View Layer
Open a secondary parallel terminal split environment and execute:

Move to the frontend folder
cd frontend

Inject development UI, chart components, and excel binary dependencies
npm install

Initialize the Vite runtime compiler assets server
npm run dev

The user interface dashboard matrix will instantly spin up inside your browser at http://localhost:5173.

🔬 System Evaluation Testing Protocol
Follow these evaluation procedures to verify full system convergence:

Open http://localhost:5173 inside your viewport.

Utilize the Intake Form to commit a live test node structure into the database cloud grid. Verify that the form clears out and the table syncs instantly.

Test the Global Search Matrix by filtering target corporate entity keywords or specific client names.

Mutate lifecycle dropdown configurations (e.g., change stage from New to Won) to witness the Donut Pie Chart and aggregate revenue counters perform mathematical updates live.

Hit the green Export Ledger button to verify instant binary spreadsheet layout generation and download triggers.

🌳 Applied Git Lifecycle Best Practices (Commit History)
To maintain a clean and industry-standard documentation tracking ledger, developers must push incremental changes using structured semantic messages:

chore: initial project directory structuring for frontend and backend

feat: implement baseline lead intake engine with full CRUD and database schemas

feat: integrate dynamic search matrix filters and visual analytics pie chart

feat: inject one-click binary excel spreadsheet export utility for ledger audits

docs: clear Mongoose warnings and add comprehensive README documentation setup guidelines.