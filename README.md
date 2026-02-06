# 🚀 TaskFlow – Smart Task Management Dashboard

TaskFlow is a production-ready React.js task management application that demonstrates authentication, protected routes, task CRUD operations, dashboard statistics, and clean state management using modern React best practices.

---

## ✨ Features

### 🔐 Authentication

- Login & Logout functionality
- Protected routes using React Router
- Session persistence using localStorage
- Demo-based authentication (no backend required)

### ✅ Task Management

- Create tasks
- Update task status (complete / pending)
- Delete tasks
- Filter tasks (All / Completed / Pending)

### 📊 Dashboard

- Total tasks count
- Completed tasks count
- Pending tasks count
- Real-time task statistics

### ⚙️ Technical Highlights

- Context API for global state management
- Custom Hooks (`useAuth`, `useTasks`)
- API integration using json-server
- Loading & error handling
- Reusable components
- Clean and scalable folder structure
- Tailwind CSS for modern UI

---

## 🧠 Tech Stack

- React.js (Vite)
- Tailwind CSS
- React Router DOM
- Context API
- json-server (Mock API)
- Git & GitHub

---

## 📂 Project Structure

taskflow/
├── src/
│ ├── components/ # Reusable UI components
│ ├── context/ # AuthContext, TaskContext
│ ├── hooks/ # Custom hooks
│ ├── pages/ # Login, Dashboard
│ ├── services/ # API service
│ ├── routes/ # ProtectedRoute
│ ├── App.jsx
│ └── main.jsx
├── db.json # Mock API database
├── package.json
├── README.md
└── vite.config.js

---

## 🔑 Demo Credentials

Username: Supriya
Password: Supr@123

> ⚠️ Authentication is implemented for demo purposes only.

---

## ⚙️ Setup Instructions

#### 1️⃣ Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/taskflow.git
cd taskflow

### Start mock API server (json-server)
npx json-server --watch db.json --port 4000

### API will run at:
http://localhost:4000/tasks


### Start the React application
npm run dev


🛡️ Architecture Overview

AuthContext

Manages authentication state

Handles login and logout logic

Used with ProtectedRoute for route security

TaskContext

Centralized task state management

Handles API calls to json-server

Manages loading and error states

Custom Hooks

useAuth() abstracts authentication logic

useTasks() abstracts task CRUD logic

This architecture ensures clean separation of concerns, reusability, and scalability.


👩‍💻 Author

Supriya Sah
React.js Developer


