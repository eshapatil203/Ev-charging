# EV Station Web App

This project is split into separate backend and frontend folders.

```text
django_webapp/
├── backend/    Django backend
└── frontend/   React frontend
```

## Backend Setup

```powershell
cd django_webapp
.\.venv\Scripts\activate
cd backend
python manage.py migrate
python manage.py runserver
```

Open:

```text
http://127.0.0.1:8000/
```

## Frontend Setup

```powershell
cd django_webapp\frontend
npm install
npm run dev
```

Open the React app URL shown in the terminal, usually:

```text
http://127.0.0.1:5173/
```

## Create Admin User

```powershell
cd django_webapp\backend
python manage.py createsuperuser
```
