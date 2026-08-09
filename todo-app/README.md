# 🔐 MERN Todo App with JWT Authentication

A full-stack **Todo Application** built using the **MERN Stack (MongoDB, Express.js, React.js, and Node.js)** with secure **JWT Authentication**. The application enables users to register, log in securely, and manage their personal tasks with complete CRUD functionality in a responsive and user-friendly interface.

<p align="center">
  <img src="https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-000000?logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white" />
  <img src="https://img.shields.io/badge/JWT-Authentication-blue" />
  <img src="https://img.shields.io/badge/License-Portfolio-green" />
</p>

---

## 🌐 Live Demo

**Frontend:** Add your Vercel deployment link

**Backend API:** Add your Render deployment link

---

# 📖 Overview

This project is a secure task management application where each user has their own private workspace after authentication. Users can create an account, log in using JWT authentication, and perform complete CRUD operations on their personal todo list.

The application follows a full-stack architecture with a React frontend, Express & Node.js backend, MongoDB database, and REST APIs for seamless communication between the client and server.

---

# ✨ Features

## 🔐 Authentication

- User Registration
- Secure User Login
- JWT Authentication
- Protected Routes
- Logout
- Password Hashing using bcrypt
- User-specific Todos

## ✅ Todo Management

- Add New Todo
- Update Existing Todo
- Delete Todo
- Mark Todo as Completed
- View All Todos
- Persistent Data Storage

## 🎨 User Interface

- Modern UI Design
- Responsive Layout
- Form Validation
- Error Handling
- Fast User Experience

---

# 🛠️ Tech Stack

## Frontend

- React.js
- React Router DOM
- Axios
- CSS3

## Backend

- Node.js
- Express.js
- JWT
- bcrypt.js

## Database

- MongoDB
- Mongoose

## Development Tools

- VS Code
- Git
- GitHub
- Postman

---

# 📂 Project Structure

```text
Todo-App/
│
├── client/
│   ├── public/
│   ├── src/
│   │
│   ├── components/
│   ├── pages/
│   ├── context/
│   ├── services/
│   ├── App.jsx
│   └── main.jsx
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── server.js
│
├── README.md
└── .gitignore
```

---

# 🚀 Getting Started

## Clone Repository

```bash
git clone https://github.com/your-username/your-repository.git
```

## Navigate to Project

```bash
cd Todo-App
```

## Install Dependencies

### Client

```bash
cd client
npm install
```

### Server

```bash
cd ../server
npm install
```

---

## Environment Variables

### Server (.env)

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

### Client (.env)

```env
VITE_API_URL=http://localhost:5000
```

---

## Start Backend

```bash
cd server
npm run dev
```

---

## Start Frontend

```bash
cd client
npm run dev
```

---

# 📸 Screenshots

```text
screenshots/
│
├── Home.png
├── Login.png
├── Register.png
├── Dashboard.png
└── Todo.png
```

Example

```md
## Login Page

![Login](screenshots/Login.png)

## Dashboard

![Dashboard](screenshots/Dashboard.png)
```

---

# 📚 Concepts Used

- React Hooks
- React Router
- REST API
- JWT Authentication
- Protected Routes
- Password Hashing
- MongoDB CRUD Operations
- Express Middleware
- State Management
- Component-Based Architecture

---

# 🎯 Learning Outcomes

Through this project, I learned:

- Full Stack MERN Development
- Building REST APIs
- JWT Authentication
- User Authorization
- MongoDB Database Integration
- Express Middleware
- CRUD Operations
- React Component Architecture
- Secure Password Management
- Client-Server Communication

---

# 🚀 Future Improvements

- Email Verification
- Forgot Password
- Refresh Tokens
- Task Categories
- Search & Filter
- Task Priority
- Due Dates
- Dark Mode
- Drag & Drop Todos
- Cloud Deployment

---

# 🚀 About Me

Hi, I'm **Abhishek Kumar**, a passionate Computer Science & Engineering student and aspiring Full Stack Developer with a strong interest in building modern, responsive, and user-friendly web and mobile applications. I enjoy turning ideas into real-world projects while continuously learning new technologies and improving my development skills.

### 💼 Areas of Interest

- 🌐 Frontend Development
- ⚛️ React.js Development
- 📱 React Native Development
- 🚀 MERN Stack Development
- 🎨 UI/UX Design
- 💻 Web Application Development

### 🌐 Connect with Me

- **GitHub:** https://github.com/abhishekkjaiml
- **LinkedIn:** https://www.linkedin.com/in/abhishek-kumar-jaiswar-35632b2b7/

---

# ⭐ Show Your Support

If you found this project helpful, consider giving it a **⭐ Star** on GitHub.

<p align="center">
Made with ❤️ using MongoDB, Express.js, React.js & Node.js
</p>
