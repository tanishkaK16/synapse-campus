# 🧠 Synapse Campus — AI Smart Campus Command Center

An AI-powered campus management platform that brings intelligent infrastructure to universities.

## Features

- **Dashboard** — Real-time campus metrics at a glance
- **Smart Attendance** — QR-based attendance with live tracking
- **Equipment Tracker** — Lab equipment checkout/return system
- **Resource Finder** — Search campus locations, labs, and facilities
- **AI Doubt Solver** — ChatGPT-style academic assistant
- **Timetable Optimizer** — AI-generated optimized schedules

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React 18 + Vite + Tailwind CSS      |
| Backend  | Python Flask + SQLite               |
| Charts   | Chart.js + react-chartjs-2          |
| Icons    | React Icons                         |

## Quick Start

### Backend
```bash
cd backend
pip install -r requirements.txt
python seed.py
python app.py
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Architecture

```
Frontend (React UI)
        ↓ REST API
Backend Controller Layer
        ↓
Service Layer (Business Logic + AI)
        ↓
Data Access Layer
        ↓
SQLite Database
```

## License

MIT
