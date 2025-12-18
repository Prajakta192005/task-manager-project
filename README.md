📌 Task Manager Application

A full-stack Task Management web application that allows users to register, login, and manage their tasks efficiently.

🚀 Features

User Registration & Login (JWT Authentication)

Password encryption (handled by Django)

Create, Read, Update, Delete tasks

Task status management (Pending, In Progress, Completed)

Protected Dashboard

Form validation with user-friendly alerts

Modern UI with responsive design

🛠 Tech Stack
Frontend

React.js

Axios

React Router DOM

CSS (Custom styling)

Backend

Django

Django REST Framework

Simple JWT Authentication

Database

MYSQL

📂 Project Structure
frontend/  → React frontend
backend/   → Django REST API backend

⚙️ Backend Setup
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver


Backend runs at:

http://127.0.0.1:8000/

⚙️ Frontend Setup
cd frontend
npm install
npm run dev


Frontend runs at:

http://localhost:5173/

🔐 Authentication APIs
Method	Endpoint	Description
POST	/api/auth/register/	Register user
POST	/api/auth/login/	Login user
📋 Task APIs
Method	Endpoint	Description
GET	/api/tasks/	Fetch tasks
POST	/api/tasks/	Create task
PATCH	/api/tasks/{id}/	Update task
DELETE	/api/tasks/{id}/	Delete task
🗄 Database Schema
User Table
username
email
password (encrypted)
Task Table
id
title
description
status

user (ForeignKey)

✅ Validation & Security

Password encryption handled by Django
JWT authentication for protected routes
Frontend form validation:
Required fields
Email format validation
Password strength validation

<img width="1417" height="751" alt="Screenshot 2025-12-18 131447" src="https://github.com/user-attachments/assets/2daf6c2e-7b1d-4610-bfa6-404714aa1a88" />

<img width="876" height="581" alt="Screenshot 2025-12-18 131456" src="https://github.com/user-attachments/assets/8d4aef76-ea84-443e-af81-7c1c7fda2335" />
<img width="739" height="583" alt="Screenshot 2025-12-18 131413" src="https://github.com/user-attachments/assets/efe724a1-2370-456b-8c5f-ce192ff3aff3" />
<img width="748" height="805" alt="Screenshot 2025-12-18 131842" src="https://github.com/user-attachments/assets/3018878c-7268-49b2-9cbf-fd69c34d075b" />

👩‍💻 Author

Prajakta Kadam
