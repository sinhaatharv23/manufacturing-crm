# 🏭 Manufacturing CRM Platform

<p align="center">
  <img src="https://img.shields.io/badge/MERN-Stack-brightgreen?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Frontend-React-blue?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Backend-Node.js-green?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Database-MongoDB-darkgreen?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Deployment-Render-purple?style=for-the-badge" />
</p>

<p align="center">
  A modern full-stack CRM platform built for manufacturing companies to manage leads, track BD pipelines, visualize analytics, and automate operational workflows.
</p>

---

## 🚀 Live Demo

🔗 **Live Website:**
https://manufacturing-crm-1.onrender.com/

---

## 📸 Project Preview

<img width="1917" height="885" alt="image" src="https://github.com/user-attachments/assets/51fc24fc-cd58-45bc-95b5-7ba100be6503" />

---

# ✨ Features

## 📊 Real-Time Analytics Dashboard

* Live revenue tracking
* Pipeline stage visualization
* Dynamic analytics updates
* Interactive donut charts using Recharts

## 🔍 Smart Search & Filtering

* Instant lead searching
* Lifecycle stage filters
* Fast client lookup system

## 📁 Excel Export System

* One-click XLSX export
* Financial audit support
* Downloadable lead reports

## ⚡ Dynamic UI Experience

* Real-time UI synchronization
* Responsive dashboard design
* Modern Tailwind CSS interface

## 🔐 Backend Architecture

* RESTful API architecture
* MongoDB schema validation
* Structured Express routing
* Mongoose data modeling

---

# 🛠️ Tech Stack

| Category   | Technologies                        |
| ---------- | ----------------------------------- |
| Frontend   | React, Tailwind CSS, Recharts, Vite |
| Backend    | Node.js, Express.js                 |
| Database   | MongoDB, Mongoose                   |
| Deployment | Render                              |
| Utilities  | XLSX, Nodemon                       |

---

# 🏗️ System Architecture

```text
manufacturing-crm/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   └── vite.config.js
│
└── README.md
```

---

# ⚙️ Installation & Setup

## 1️⃣ Clone Repository

```bash
git clone <your-repository-url>
cd manufacturing-crm
```

---

## 2️⃣ Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend will start at:

```bash
http://localhost:5000
```

---

## 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will start at:

```bash
http://localhost:5173
```

---

# 🔑 Environment Variables

## Backend `.env`

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/manufacturing-crm
```

## Frontend `.env`

```env
VITE_BACKEND_URL=http://localhost:5000/api/leads
```

---

# 📈 Core Functionalities

* ✅ Lead Intake System
* ✅ CRUD Operations
* ✅ Revenue Analytics
* ✅ Pipeline Tracking
* ✅ Lifecycle Management
* ✅ Search & Filtering
* ✅ Excel Exporting
* ✅ Interactive Charts
* ✅ Responsive Dashboard

---

# 📊 API Endpoints

| Method | Endpoint         | Description     |
| ------ | ---------------- | --------------- |
| GET    | `/api/leads`     | Fetch all leads |
| POST   | `/api/leads`     | Create new lead |
| PUT    | `/api/leads/:id` | Update lead     |
| DELETE | `/api/leads/:id` | Delete lead     |

---

# 🌟 Future Improvements

* 🔐 JWT Authentication
* 👥 Role-Based Access Control
* 📧 Email Notifications
* 📅 Calendar Integration
* 📱 Mobile Optimization
* 🤖 AI-Powered Insights
* 📊 Advanced Reporting System

---

# 🚀 Deployment

## Frontend + Backend Hosted On Render

Live Deployment:
https://manufacturing-crm-1.onrender.com/

---

# 🧪 Testing Workflow

1. Create a new lead
2. Search/filter records
3. Update lifecycle stages
4. Watch analytics update live
5. Export records as Excel sheet

---

# 📚 Learning Outcomes

Through this project, I gained practical experience in:

* Full-stack MERN development
* REST API architecture
* MongoDB schema design
* Dashboard UI development
* State management
* Data visualization
* Deployment workflows
* Excel file generation

---

# 👨‍💻 Author

### Atharva

* 💼 MERN Stack Developer
* 🚀 Passionate about Full-Stack Development
* 📚 Exploring scalable web architectures

---

# ⭐ Support

If you liked this project:

* 🌟 Star the repository
* 🍴 Fork the project
* 🛠️ Contribute improvements

---

<p align="center">
  Built with ❤️ using the MERN Stack
</p>
