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



👩‍💻 Author

Prajakta Kadam