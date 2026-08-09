# 📝 MERN Todo App — STEP Guide

This document contains the step-by-step development process for building the Todo App using the MERN Stack.

The project is divided into two separate applications:

- Frontend — React.js
- Backend — Node.js + Express.js

MongoDB will be used as the database and JWT will be used for authentication.

---

# 1. Project Setup

## Project Name

The project is named:

```text
todo-app
```

The project contains two separate folders:

```text
todo-app/
├── client/
└── server/
```

The `client` folder contains the React frontend and the `server` folder contains the Node.js and Express.js backend.

---

# 2. Frontend Setup

The frontend is created using React.js with Vite.

Navigate to the project directory and create the React application:

```bash
npm create vite@latest client
```

Select:

```text
Framework: React
Variant: JavaScript
```

Navigate into the frontend:

```bash
cd client
```

Install the required dependencies:

```bash
npm install
```

---

# 3. Frontend Dependencies

The frontend uses the following packages:

- React
- React Router DOM
- Axios
- Tailwind CSS

Install React Router DOM:

```bash
npm install react-router-dom
```

Install Axios:

```bash
npm install axios
```

Install Tailwind CSS:

```bash
npm install tailwindcss @tailwindcss/vite
```

These dependencies will be used for:

- Application routing
- API communication
- User interface styling
- Frontend application development

---

# 4. Backend Setup

The backend is created separately from the frontend and is built using Node.js and Express.js.

Navigate to the project root:

```bash
cd ..
```

Create the server directory:

```bash
mkdir server
```

Navigate into the server:

```bash
cd server
```

Initialize the Node.js project:

```bash
npm init -y
```

---

# 5. Configure ES Modules

The backend will use ES Module syntax with `import` and `export`.

Open:

```text
server/package.json
```

Add:

```json
"type": "module"
```

The `package.json` should contain the following structure:

```json
{
  "name": "server",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "nodemon index.js"
  }
}
```

Adding `"type": "module"` allows the backend to use ES Module syntax.

Example:

```js
import express from "express";
```

Instead of CommonJS syntax:

```js
const express = require("express");
```

---

# 6. Backend Dependencies

The backend uses the following packages:

```text
express
cors
cookie-parser
dotenv
jsonwebtoken
mongodb
bcryptjs
nodemon
```

Install the required dependencies:

```bash
npm install express cors cookie-parser dotenv jsonwebtoken mongodb bcryptjs
```

Install Nodemon as a development dependency:

```bash
npm install --save-dev nodemon
```

These packages will be used for:

- Express.js server
- MongoDB connection
- JWT authentication
- Password hashing
- Cookies
- Environment variables
- CORS configuration
- Development server

### Package Purpose

| Package | Purpose |
|---|---|
| `express` | Create the backend server and REST APIs |
| `cors` | Allow frontend and backend communication |
| `cookie-parser` | Read and manage cookies |
| `dotenv` | Manage environment variables |
| `jsonwebtoken` | JWT-based authentication |
| `mongodb` | Connect and communicate with MongoDB |
| `bcryptjs` | Hash and verify passwords |
| `nodemon` | Automatically restart the server during development |

---

# 7. Backend Development Script

Open:

```text
server/package.json
```

Add the development script:

```json
"scripts": {
  "dev": "nodemon index.js"
}
```

The backend can now be started using:

```bash
npm run dev
```

The Express server will run locally on:

```text
http://localhost:5000
```

---

# 8. Project Structure

The project is organized into separate frontend and backend applications.

Current project structure:

```text
todo-app/
│
├── client/
│   ├── public/
│   │
│   ├── src/
│   │   ├── assets/
│   │   │
│   │   ├── components/
│   │   │
│   │   ├── pages/
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
└── server/
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── utils/
    ├── index.js
    └── package.json
```

The exact folder structure can be extended as the application grows.

---

# 9. Frontend Application Structure

The frontend is responsible for:

- User Interface
- Navigation
- Todo pages
- Forms
- API communication
- Authentication state
- User interaction

Reusable UI elements are placed inside the `components` directory.

Application pages are placed inside the `pages` directory.

---

# 10. Application Routing

React Router DOM is used for frontend navigation.

The application routes are defined using React Router.

The routes provide navigation between different sections of the Todo application.

Current pages include:

- Add Todo
- Todo List

The routing structure can be extended later when authentication and additional Todo features are implemented.

---

# 11. Sidebar

A reusable Sidebar component has been created for application navigation.

The Sidebar provides navigation links to the main sections of the Todo application.

Current navigation includes:

- Add Todo
- Todo List

The Sidebar will remain available across the main application layout.

---

## Sidebar Component

Create the Sidebar component:

```text
client/src/components/Sidebar.jsx
```

The Sidebar provides navigation between the main Todo sections and contains the application logo, navigation items, labels, and user information.

The Sidebar uses:

- React Router DOM for navigation
- `useNavigate()` for route navigation
- `useLocation()` for detecting the active route
- Material UI icons
- Application logo from the assets directory

### Sidebar Navigation

The Sidebar currently contains:

- My Task
- Today
- Important
- Completed
- All Task

It also contains:

- Labels section
- Work label
- Personal label
- Study label
- Add Label option
- User information

The active navigation item is highlighted based on the current route.

### Sidebar Code

```jsx
import logo from "../assets/appLogo.png";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import TaskOutlinedIcon from "@mui/icons-material/TaskOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import GradeOutlinedIcon from "@mui/icons-material/GradeOutlined";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import AnalyticsOutlinedIcon from "@mui/icons-material/AnalyticsOutlined";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import { useNavigate, useLocation } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const getStyle = (path) => {
    const base = "sidebar-nav-item";

    return location.pathname === path
      ? `sidebar-nav-active ${base}`
      : `sidebar-nav-inactive ${base}`;
  };

  return (
    <aside className="sidebar">

      {/* Logo */}
      <div className="sidebar-logo">
        <img
          src={logo}
          alt="Logo"
          className="sidebar-logo-img"
        />
      </div>

      {/* Navigation */}
      <nav className="sidebar-navigation">

        <li
          onClick={() => navigate("/my_task")}
          className={getStyle("/my_task")}
        >
          <TaskOutlinedIcon fontSize="small" />
          <span>My Task</span>
        </li>

        <li
          onClick={() => navigate("/today_task")}
          className={getStyle("/today_task")}
        >
          <CalendarTodayOutlinedIcon fontSize="small" />
          <span>Today</span>
        </li>

        <li
          onClick={() => navigate("/important_task")}
          className={getStyle("/important_task")}
        >
          <GradeOutlinedIcon fontSize="small" />
          <span>Important</span>
        </li>

        <li
          onClick={() => navigate("/completed_task")}
          className={getStyle("/completed_task")}
        >
          <CheckCircleOutlinedIcon fontSize="small" />
          <span>Completed</span>
        </li>

        <li
          onClick={() => navigate("/all_tasks")}
          className={getStyle("/all_tasks")}
        >
          <AnalyticsOutlinedIcon fontSize="small" />
          <span>All Task</span>
        </li>

      </nav>

      {/* Labels */}
      <div className="sidebar-labels">

        <div className="sidebar-label-header">

          <span className="sidebar-label-title">
            Labels
          </span>

          <button className="sidebar-label-add-button">
            <AddOutlinedIcon fontSize="small" />
          </button>

        </div>

        {/* Work */}
        <div className="sidebar-label-item">

          <FiberManualRecordIcon
            className="text-orange-500"
            sx={{ fontSize: 12 }}
          />

          <span>Work</span>

        </div>

        {/* Personal */}
        <div className="sidebar-label-item">

          <FiberManualRecordIcon
            className="text-blue-500"
            sx={{ fontSize: 12 }}
          />

          <span>Personal</span>

        </div>

        {/* Study */}
        <div className="sidebar-label-item">

          <FiberManualRecordIcon
            className="text-emerald-500"
            sx={{ fontSize: 12 }}
          />

          <span>Study</span>

        </div>

        {/* Add Label */}
        <button className="sidebar-add-label">
          <AddOutlinedIcon fontSize="small" />
          Add Label
        </button>

      </div>

      {/* User */}
      <div className="sidebar-user">

        <div className="sidebar-user-avatar">
          AK
        </div>

        <div className="sidebar-user-info">

          <h3>
            Abhishek Kumar
          </h3>

          <p>
            abhishek@test.com
          </p>

        </div>

      </div>

    </aside>
  );
};

export default Sidebar;
```

### Sidebar Styling

The Sidebar styling is implemented using Tailwind CSS utility classes with the `@apply` directive.

Add the following styles to the main CSS file:

```text
client/src/index.css
```

### Sidebar CSS

```css
/* =======================================================
   SIDEBAR
======================================================= */

.sidebar {
  @apply sticky top-0
  flex h-screen w-64
  shrink-0
  flex-col
  border-r border-slate-200
  bg-white
  px-4 py-5;
}


/* Logo */

.sidebar-logo {
  @apply mb-7
  flex
  items-center
  gap-3
  px-2;
}

.sidebar-logo-img {
  @apply w-40
  object-contain;
}


/* Navigation */

.sidebar-navigation {
  @apply flex
  flex-col
  gap-2;
}

.sidebar-nav-item {
  @apply flex
  items-center
  gap-2
  rounded-lg
  px-3 py-2
  text-[14px]
  font-medium
  cursor-pointer
  transition-all
  duration-200;
}


/* Active */

.sidebar-nav-active {
  @apply bg-violet-600
  text-white
  shadow-md;
}


/* Inactive */

.sidebar-nav-inactive {
  @apply text-slate-700
  hover:bg-violet-100
  hover:text-violet-600;
}


/* Labels */

.sidebar-labels {
  @apply mt-8;
}

.sidebar-label-header {
  @apply mb-3
  flex
  items-center
  justify-between
  px-3;
}

.sidebar-label-title {
  @apply text-xs
  font-semibold
  uppercase
  tracking-wider
  text-slate-400;
}


/* Label Add Button */

.sidebar-label-add-button {
  @apply flex
  h-7 w-7
  items-center
  justify-center
  rounded-md
  text-slate-400
  transition-all
  duration-200
  hover:bg-violet-100
  hover:text-violet-600;
}


/* Label Items */

.sidebar-label-item {
  @apply flex
  cursor-pointer
  items-center
  gap-2
  rounded-lg
  px-3 py-2
  text-sm
  text-slate-700
  transition-all
  duration-200
  hover:bg-violet-100
  hover:text-violet-600;
}


/* Add Label */

.sidebar-add-label {
  @apply mt-2
  flex
  w-full
  items-center
  gap-2
  rounded-lg
  px-3 py-2
  text-sm
  text-slate-500
  transition-all
  duration-200
  hover:bg-violet-100
  hover:text-violet-600;
}


/* User */

.sidebar-user {
  @apply mt-auto
  flex
  items-center
  gap-3
  border-t
  border-slate-200
  px-2
  pt-4;
}

.sidebar-user-avatar {
  @apply flex
  h-10 w-10
  shrink-0
  items-center
  justify-center
  rounded-full
  bg-violet-100
  text-sm
  font-bold
  text-violet-600;
}

.sidebar-user-info {
  @apply min-w-0;
}

.sidebar-user-info h3 {
  @apply truncate
  text-sm
  font-semibold
  text-slate-800;
}

.sidebar-user-info p {
  @apply mt-0.5
  truncate
  text-xs
  text-slate-400;
}
```



# 12. Add Todo Page

The Add Todo page is responsible for providing the interface through which users will create new tasks.

Current page:

```text
AddTodo.jsx
```

The page will later contain the Todo creation form.

The form will eventually allow users to enter Todo information and send it to the backend API.

At this stage, the page and route have been created.

---

# 13. Todo List Page

The Todo List page is responsible for displaying the user's Todos.

Current page:

```text
TodoList.jsx
```

The page will later retrieve Todo data from the backend and display it in the frontend.

Future functionality will include:

- Display Todos
- Update Todos
- Delete Todos
- Mark Todos as completed
- Mark Todos as important

---

# 14. Current Frontend Flow

The current frontend navigation works as follows:

```text
Todo App
   │
   ├── Sidebar
   │
   ├── Add Todo
   │
   └── Todo List
```

The application currently provides the basic frontend structure required to continue development.

---

# 15. Current Development Status

The following parts have been completed:

```text
[x] Project created
[x] Client folder created
[x] Server folder created
[x] Frontend dependencies installed
[x] Backend dependencies installed
[x] ES Modules configured
[x] Frontend folder structure created
[x] Backend folder structure created
[x] React Router configured
[x] Application routes defined
[x] Sidebar created
[x] Add Todo page created
[x] Todo List page created
```

---

# 16. Next Development Phase

The next phase will focus on implementing the backend functionality.

Upcoming development will include:

- Express server configuration
- MongoDB Atlas connection
- Environment variables
- User model
- Todo model
- Authentication
- Signup
- Login
- Password hashing using bcryptjs
- JWT generation
- JWT verification
- HTTP-only authentication cookies
- Protected routes
- User authorization
- Todo CRUD APIs
- Frontend API integration

These features will be documented and implemented step by step in the following sections.

---

# 17. Backend Implementation

The backend implementation will start with the Express server.

The backend will be responsible for:

- Handling HTTP requests
- Processing API requests
- Authentication
- Authorization
- Todo CRUD operations
- MongoDB communication

The backend architecture will follow:

```text
React Frontend
      ↓
    Axios
      ↓
Express.js Server
      ↓
   Controllers
      ↓
    MongoDB
```

---

# 18. MongoDB Atlas

MongoDB Atlas will be used as the database service.

The application will contain two main collections:

```text
users
todos
```

The MongoDB connection string will be stored in the backend `.env` file.

Example:

```env
MONGODB_URI=your_mongodb_connection_string
```

The connection string must not be committed to GitHub.

---

# 19. Environment Variables

Create the backend environment file:

```text
server/.env
```

Add:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Environment variables will be used to protect sensitive information such as:

- MongoDB connection string
- JWT secret
- Server configuration

---

# 20. Backend Entry Point

The main backend file is:

```text
server/index.js
```

This file will be responsible for:

- Importing Express
- Loading environment variables
- Configuring middleware
- Configuring CORS
- Configuring cookies
- Connecting MongoDB
- Registering API routes
- Starting the server

The server will be started using:

```bash
npm run dev
```

---

# 21. Authentication

The application will use JWT-based authentication.

Authentication features will include:

- Signup
- Login
- Logout
- Password hashing
- JWT generation
- JWT verification
- Protected routes
- User authorization

Authentication flow:

```text
User
  ↓
Signup / Login
  ↓
Password Verification
  ↓
Generate JWT
  ↓
HTTP-only Cookie
  ↓
Authenticated User
```

---

# 22. User Registration

Users will be able to create a new account.

The registration form will contain:

- Name
- Email
- Password
- Confirm Password

Registration flow:

```text
Registration Form
       ↓
Input Validation
       ↓
Check Existing User
       ↓
Hash Password
       ↓
Create User
       ↓
Generate JWT
       ↓
Set Authentication Cookie
```

---

# 23. Password Hashing

Passwords will be hashed using `bcryptjs`.

During registration:

```text
Plain Password
      ↓
   bcryptjs
      ↓
Password Hash
      ↓
   MongoDB
```

During login:

```text
Entered Password
      ↓
bcrypt.compare()
      ↓
Stored Password Hash
      ↓
Valid / Invalid
```

Plain-text passwords must never be stored in the database.

---

# 24. JWT Authentication

The application will use JSON Web Tokens to authenticate users.

The JWT will contain the authenticated user's ID.

Example payload:

```json
{
  "userId": "USER_ID"
}
```

The JWT secret will be stored in:

```env
JWT_SECRET=your_secure_jwt_secret
```

The JWT secret must never be exposed to the frontend.

---

# 25. Authentication Cookie

After successful signup or login, the JWT will be stored in an HTTP-only cookie.

The cookie will be used for authenticated requests.

Authentication flow:

```text
Login
  ↓
JWT Generated
  ↓
HTTP-only Cookie
  ↓
Browser
  ↓
Protected API Request
```

---

# 26. Protected Routes

Protected routes will only be accessible to authenticated users.

Examples:

```text
/api/todos
/api/todos/:id
```

The authentication middleware will verify the JWT before allowing access to protected routes.

---

# 27. Todo CRUD Operations

The Todo application will support complete CRUD operations.

CRUD stands for:

- Create
- Read
- Update
- Delete

The Todo API will include:

```text
POST   /api/todos
GET    /api/todos
GET    /api/todos/:id
PUT    /api/todos/:id
DELETE /api/todos/:id
```

Additional Todo operations can include:

```text
PATCH /api/todos/:id/complete
PATCH /api/todos/:id/important
```

---

# 28. User Authorization

Every Todo will belong to a specific user.

Example:

```text
User A
 ├── Todo A1
 └── Todo A2

User B
 ├── Todo B1
 └── Todo B2
```

User A must not be able to:

- View User B's Todos
- Update User B's Todos
- Delete User B's Todos

The backend will verify Todo ownership before performing protected operations.

---

# 29. Frontend API Integration

After the backend APIs are completed, the frontend will be connected using Axios.

The frontend will communicate with the backend through REST APIs.

Application flow:

```text
React Component
      ↓
Axios
      ↓
Express API
      ↓
Controller
      ↓
MongoDB
      ↓
Response
      ↓
React UI
```

---

# 30. Final Feature Checklist

## Authentication

```text
[ ] Signup
[ ] Login
[ ] Logout
[ ] Password Hashing
[ ] JWT Authentication
[ ] HTTP-only Cookie
[ ] Protected Routes
[ ] User Authorization
```

## Todo

```text
[ ] Create Todo
[ ] Read Todo
[ ] Read Single Todo
[ ] Update Todo
[ ] Delete Todo
[ ] Complete Todo
[ ] Restore Todo
[ ] Mark Important
[ ] Remove Important
```

## Frontend

```text
[x] React + Vite Setup
[x] React Router Setup
[x] Sidebar
[x] Add Todo Page
[x] Todo List Page
[ ] Login Page
[ ] Signup Page
[ ] API Integration
[ ] Protected Routes
[ ] CRUD Integration
```

## Backend

```text
[x] Node.js Setup
[x] Express.js Setup
[x] Backend Dependencies
[x] ES Modules Configuration
[ ] Express Server Implementation
[ ] MongoDB Connection
[ ] Authentication
[ ] JWT
[ ] Protected Routes
[ ] Todo CRUD APIs
```

---

# 31. Project Completion

The final MERN Todo App will connect the frontend, backend, authentication system, and MongoDB database.

Final architecture:

```text
React.js
   ↓
React Router
   ↓
Axios
   ↓
Node.js
   ↓
Express.js
   ↓
JWT Authentication
   ↓
MongoDB
   ↓
MongoDB Atlas
```

The completed application will allow authenticated users to securely create and manage their personal Todos using complete CRUD functionality.
