# Financial Risk Analysis System

A full-stack web application for analyzing customer financial risk using machine learning and dataset-driven insights.

---

## Features

- Admin authentication (Login / Register)
- Upload custom financial datasets (CSV)
- Dashboard with real-time metrics
- Risk prediction using ML model
- Analytics based on uploaded data
- Multi-user dataset isolation

---

## Tech Stack

**Frontend:**
- React (Vite)
- Tailwind CSS

**Backend:**
- FastAPI
- SQLite
- Scikit-learn

---

## Project Structure (initial)

    financial-risk-app/
    ├── backend/
    │   ├── app/
    │   │   ├── core/
    │   │   ├── ml/
    │   │   ├── models/
    │   │   ├── routes/
    │   │   ├── schemas/
    │   │   ├── services/
    │   │   ├── database.py
    │   │   └── main.py
    │   ├── uploads/
    │   ├── financial_risk.db
    │   └── requirements.txt
    ├── frontend/
    │   ├── public/
    │   ├── src/
    │   │   ├── api/
    │   │   ├── components/
    │   │   ├── context/
    │   │   ├── pages/
    │   │   ├── App.jsx
    │   │   └── main.jsx
    │   ├── index.html
    │   └── package.json
    └── README.md

---

## Project Structure (final)

    financial-risk-app/
    ├── backend/
    │   ├── app/
    │   │   ├── core/
    │   │   │   ├── __init__.py
    │   │   │   └── security.py
    │   │   │
    │   │   ├── ml/
    │   │   │   ├── model.pkl
    │   │   │   ├── preprocessor.pkl
    │   │   │   └── train_model.py
    │   │   │
    │   │   ├── models/
    │   │   │   ├── __init__.py
    │   │   │   └── admin.py
    │   │   │
    │   │   ├── routes/
    │   │   │   ├── __init__.py
    │   │   │   ├── analytics.py
    │   │   │   ├── auth.py
    │   │   │   ├── predict.py
    │   │   │   └── upload.py
    │   │   │
    │   │   ├── schemas/
    │   │   │   ├── __init__.py
    │   │   │   └── auth.py
    │   │   │
    │   │   ├── services/
    │   │   │   ├── __init__.py
    │   │   │   ├── auth_service.py
    │   │   │   └── data_loader.py
    │   │   │
    │   │   ├── __init__.py
    │   │   ├── database.py
    │   │   └── main.py
    │   │
    │   ├── uploads/
    │   │
    │   ├── venv/
    │   ├── financial_risk.db
    │   └── requirements.txt
    │
    ├── frontend/
    │   ├── public/
    │   │
    │   ├── src/
    │   │   ├── api/
    │   │   │   └── client.js
    │   │   │
    │   │   ├── components/
    │   │   │   └── layout/
    │   │   │       └── AppLayout.jsx
    │   │   │
    │   │   ├── context/
    │   │   │   └── AuthContext.jsx
    │   │   │
    │   │   ├── pages/
    │   │   │   ├── AnalyticsPage.jsx
    │   │   │   ├── DashboardPage.jsx
    │   │   │   ├── FeedbackPage.jsx
    │   │   │   ├── ForgotPasswordPage.jsx
    │   │   │   ├── LandingPage.jsx
    │   │   │   ├── LoginPage.jsx
    │   │   │   ├── PredictPage.jsx
    │   │   │   ├── ProfilePage.jsx
    │   │   │   ├── RegisterPage.jsx
    │   │   │   └── UploadDatasetPage.jsx
    │   │   │
    │   │   ├── App.jsx
    │   │   ├── index.css
    │   │   └── main.jsx
    │   │
    │   ├── .gitignore
    │   ├── eslint.config.js
    │   ├── index.html
    │   ├── package-lock.json
    │   ├── package.json
    │   └── vite.config.js
    │
    ├── .gitignore
    └── README.md

---

## Setup Instructions

### 1. Clone Repository

```bash
git clone <your-repo-link>
cd financial-risk-app
```

---

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate — Mac/Linux
source venv/bin/activate

# Activate — Windows
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run server
uvicorn app.main:app --reload
```

> Backend runs on: `http://127.0.0.1:8000`

---

### 3. Frontend Setup

```bash
cd frontend

npm install
npm run dev
```

> Frontend runs on: `http://localhost:5173`

---

## Usage

1. Register a new user
2. Login
3. Upload a CSV dataset
4. View dashboard & analytics
5. Use the prediction module

---

## License

This project is for educational and demonstration purposes only.