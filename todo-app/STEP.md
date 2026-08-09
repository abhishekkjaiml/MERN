# Todo App — Step-by-Step Development Guide

A full-stack Todo Application built using the MERN Stack with JWT-based authentication and complete Todo CRUD functionality.

---

# 1. Project Overview

The **Todo App** is a full-stack task management application built using the MERN Stack.

The application allows users to securely create an account, log in, and manage their personal tasks.

### Core Features

- User Registration
- User Login
- User Logout
- JWT Authentication
- Password Hashing
- Protected Routes
- Create Todo
- Read Todo
- Update Todo
- Delete Todo
- Mark Todo as Completed
- Mark Todo as Important
- Today's Tasks
- Completed Tasks
- Important Tasks
- User-specific Todos

The frontend and backend will be maintained as separate applications.

---

# 2. Technology Stack

## Frontend

- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios

## Backend

- Node.js
- Express.js
- MongoDB
- JSON Web Token (JWT)
- bcryptjs
- Cookie Parser
- CORS
- dotenv
- Nodemon

## Database

- MongoDB Atlas

---

# 3. Project Structure

The project will contain two separate applications:

```text
todo-app/
│
├── client/
│   └── React Frontend
│
├── server/
│   └── Node.js + Express Backend
│
├── README.md
└── STEP.md

# 4. Frontend Setup

The frontend of the application will be developed using React.js with Vite.

Navigate to the project root:

    cd todo-app

Create the React application:

    npm create vite@latest client

Select:

    Framework: React
    Variant: JavaScript

Navigate to the client directory:

    cd client

Install the dependencies:

    npm install


# 5. Frontend Dependencies

Install React Router DOM for application routing:

    npm install react-router-dom

Install Axios for frontend and backend communication:

    npm install axios

Install Tailwind CSS for styling:

    npm install tailwindcss @tailwindcss/vite


# 6. Frontend Development Server

Start the frontend development server:

    npm run dev

The frontend will normally run at:

    http://localhost:5173

Verify that the React application is running correctly.


# 7. Frontend Folder Structure

Organize the frontend source directory as follows:

    client/
    │
    └── src/
        │
        ├── assets/
        │
        ├── Components/
        │   ├── Navbar.jsx
        │   └── Sidebar.jsx
        │
        ├── Pages/
        │   ├── HomePage.jsx
        │   ├── AddTask.jsx
        │   ├── AllTasks.jsx
        │   ├── Completed.jsx
        │   ├── Important.jsx
        │   ├── MyTask.jsx
        │   └── Today.jsx
        │
        ├── App.css
        ├── App.jsx
        ├── index.css
        └── main.jsx

The Components folder will contain reusable UI components.

The Pages folder will contain the main application pages.


# 8. Remove Default Vite Content

Remove the default Vite starter content from:

    src/App.jsx
    src/App.css
    src/index.css

Remove unused default Vite assets if they are not required.

The frontend should now contain only the files and code required for the Todo application.


# 9. Backend Setup

After completing the frontend setup, create the backend application.

Return to the project root:

    cd ..

Create the server directory:

    mkdir server

Navigate into the server directory:

    cd server

Initialize the Node.js project:

    npm init -y


# 10. Backend Dependencies

Install the required backend packages:

    npm install cookie-parser cors dotenv express jsonwebtoken mongodb bcryptjs

Install Nodemon as a development dependency:

    npm install --save-dev nodemon

Package usage:

| Package | Purpose |
|---|---|
| express | Backend server and REST API |
| mongodb | MongoDB database connection |
| cors | Frontend and backend communication |
| dotenv | Environment variables |
| cookie-parser | Cookie handling |
| jsonwebtoken | JWT authentication |
| bcryptjs | Password hashing |
| nodemon | Development server |


# 11. Backend Scripts

Open:

    server/package.json

Update the scripts section:

    "scripts": {
      "start": "node index.js",
      "dev": "nodemon index.js"
    }

Start the backend in development mode using:

    npm run dev


# 12. Backend Folder Structure

Create the following structure inside the server directory:

    server/
    │
    ├── config/
    │   └── configdb.js
    │
    ├── controllers/
    │   ├── authController.js
    │   └── todoController.js
    │
    ├── middleware/
    │   ├── authMiddleware.js
    │   └── errorMiddleware.js
    │
    ├── models/
    │   ├── userModel.js
    │   └── todoModel.js
    │
    ├── routes/
    │   ├── authRoutes.js
    │   └── todoRoutes.js
    │
    ├── utils/
    │   └── generateToken.js
    │
    ├── .env
    ├── .gitignore
    ├── index.js
    ├── package.json
    └── package-lock.json

The backend will use a modular structure to keep authentication, database logic, Todo operations, routes, and middleware organized.


# 13. Backend Entry Point

Create:

    server/index.js

This file will be responsible for:

- Loading environment variables
- Creating the Express application
- Configuring middleware
- Configuring CORS
- Configuring cookies
- Connecting to MongoDB
- Registering API routes
- Starting the server

The backend will run locally at:

    http://localhost:5000


# 14. MongoDB Atlas Setup

The application will use MongoDB Atlas as the database.

Create a MongoDB Atlas cluster and configure database access.

The application will use two main collections:

    users
    todos

The MongoDB connection string will be stored in the backend environment file.


# 15. Backend Environment Variables

Create:

    server/.env

Add:

    PORT=5000
    MONGODB_URI=your_mongodb_connection_string
    JWT_SECRET=your_secure_jwt_secret

The .env file must never be committed to GitHub.


# 16. MongoDB Connection

Create:

    server/config/configdb.js

This file will handle the connection between the Express backend and MongoDB Atlas using the MongoDB driver.

Application flow:

    Express Server
          ↓
    MongoDB Driver
          ↓
    MongoDB Atlas
          ↓
    users / todos


# 17. Backend Middleware

The backend will use the following middleware:

### CORS

Allows the React frontend to communicate with the backend.

### JSON Parser

Allows Express to receive JSON request bodies.

### Cookie Parser

Allows the backend to read authentication cookies.

### Authentication Middleware

Verifies the JWT and identifies the authenticated user.


# 18. Authentication System

The application will use JWT-based authentication.

Authentication features:

- User Registration
- User Login
- Password Hashing
- JWT Authentication
- HTTP-only Cookies
- Protected Routes
- User Authorization
- Logout

Authentication flow:

    User
      ↓
    Register / Login
      ↓
    Password Verification
      ↓
    Generate JWT
      ↓
    HTTP-only Cookie
      ↓
    Authenticated User


# 19. User Collection

The users collection will contain user information.

Basic structure:

    users/
    │
    ├── _id
    ├── name
    ├── email
    ├── password
    └── createdAt

Passwords will be stored as secure hashes using bcryptjs.

Plain-text passwords must never be stored in the database.


# 20. Password Hashing

During registration:

    User Password
          ↓
       bcryptjs
          ↓
    Password Hash
          ↓
       MongoDB

During login:

    Entered Password
          ↓
    bcrypt.compare()
          ↓
    Stored Password Hash
          ↓
    Valid / Invalid


# 21. JWT Authentication

Create:

    server/utils/generateToken.js

JWT will be generated after successful authentication.

The token will contain the authenticated user's ID.

Example payload:

    {
      "userId": "USER_ID"
    }

The JWT secret will be stored in the environment file:

    JWT_SECRET=your_secure_jwt_secret


# 22. Authentication Middleware

Create:

    server/middleware/authMiddleware.js

The middleware will:

1. Read the authentication cookie.
2. Extract the JWT.
3. Verify the JWT.
4. Identify the user.
5. Attach the user information to the request.
6. Allow access to protected routes.

Authentication flow:

    Request
       ↓
    Authentication Cookie
       ↓
    JWT Verification
       ↓
    User Identification
       ↓
    Protected Controller

If authentication fails, the server will return an unauthorized response.


# 23. Authentication Routes

Create:

    server/routes/authRoutes.js

Authentication endpoints:

    POST /api/auth/register
    POST /api/auth/login
    GET  /api/auth/me
    POST /api/auth/logout

### Register

Creates a new user account.

### Login

Authenticates an existing user.

### Me

Returns the currently authenticated user.

### Logout

Clears the authentication cookie.


# 24. Todo Collection

The todos collection will contain the user's tasks.

Basic structure:

    todos/
    │
    ├── _id
    ├── userId
    ├── title
    ├── description
    ├── completed
    ├── important
    ├── priority
    ├── category
    ├── dueDate
    ├── createdAt
    └── updatedAt

Every Todo must contain the userId of its owner.


# 25. Todo CRUD Operations

The application will support complete CRUD operations.

### Create Todo

    POST /api/todos

### Read All Todos

    GET /api/todos

### Read Single Todo

    GET /api/todos/:id

### Update Todo

    PUT /api/todos/:id

### Delete Todo

    DELETE /api/todos/:id

Additional operations:

### Complete / Pending

    PATCH /api/todos/:id/complete

### Important / Normal

    PATCH /api/todos/:id/important


# 26. User Authorization

Users must only be able to access their own Todos.

Example:

    User A
     ├── Todo A1
     └── Todo A2

    User B
     ├── Todo B1
     └── Todo B2

User A must not be able to:

- View User B's Todos
- Update User B's Todos
- Delete User B's Todos

The backend will verify Todo ownership before performing protected operations.


# 27. Frontend Pages

The application will contain the following main pages:

    HomePage.jsx
    AddTask.jsx
    AllTasks.jsx
    Completed.jsx
    Important.jsx
    MyTask.jsx
    Today.jsx

Authentication pages:

    Login.jsx
    Register.jsx


# 28. HomePage.jsx

The Home Page will be the public landing page of the Todo application.

It will contain:

### Navbar

- TodoList logo
- Home
- Features
- About
- Contact
- Get Started

### Hero Section

- Main heading
- Short description
- Get Started button
- Learn More button
- Todo application illustration

### Features

- Add Tasks
- Set Priorities
- Track Progress
- All Devices

The Home Page will be accessible without authentication.


# 29. AddTask.jsx

The Add Task page will allow authenticated users to create new Todos.

The form will contain:

- Title
- Description
- Priority
- Category
- Due Date
- Important

Submission flow:

    Form
      ↓
    Validation
      ↓
    POST /api/todos
      ↓
    MongoDB
      ↓
    Success


# 30. AllTasks.jsx

The All Tasks page will display all Todos belonging to the authenticated user.

Each Todo can provide actions such as:

- Edit
- Delete
- Complete
- Mark Important


# 31. MyTask.jsx

The My Tasks page will provide the user's personal task overview.

It can display:

- Pending Tasks
- Completed Tasks
- Important Tasks
- Today's Tasks


# 32. Today.jsx

The Today page will display Todos scheduled for the current date.


# 33. Important.jsx

The Important page will display Todos where:

    important = true

Users can remove the Important status when required.


# 34. Completed.jsx

The Completed page will display Todos where:

    completed = true

Users can restore a completed Todo to pending status.


# 35. React Router Setup

React Router DOM will be used for application navigation.

Routes:

    /
    /login
    /register
    /add-task
    /tasks
    /my-tasks
    /today
    /important
    /completed

Public routes:

    /
    /login
    /register

Protected routes:

    /add-task
    /tasks
    /my-tasks
    /today
    /important
    /completed


# 36. Protected Route

Create:

    client/src/Components/ProtectedRoute.jsx

The Protected Route will check whether the user is authenticated.

Flow:

    User
      ↓
    Protected Page
      ↓
    Authentication Check
      ↓
    Authenticated?
      ├── Yes → Page
      └── No  → Login


# 37. Authentication Context

Create:

    client/src/context/AuthContext.jsx

The authentication context will manage:

- Current user
- Authentication state
- Loading state
- Login
- Registration
- Logout
- Current user verification


# 38. Axios API Configuration

Create:

    client/src/services/api.js

The API base URL will be stored in:

    client/.env

Example:

    VITE_API_URL=http://localhost:5000/api

Axios will be used for communication between the frontend and backend.

Because authentication uses HTTP-only cookies, API requests must be configured to send credentials.


# 39. Authentication Pages

Create:

    client/src/Pages/Login.jsx
    client/src/Pages/Register.jsx

## Login

Fields:

- Email
- Password

## Register

Fields:

- Name
- Email
- Password
- Confirm Password

Both pages will include:

- Form validation
- Loading state
- Error handling
- Navigation after successful authentication


# 40. Todo API Service

Create:

    client/src/services/todoService.js

The service will contain functions for:

    getTodos()
    getTodo()
    createTodo()
    updateTodo()
    deleteTodo()
    toggleTodoComplete()
    toggleTodoImportant()

This keeps API communication separate from UI components.


# 41. Search and Filtering

The Todo application will support searching and filtering.

### Search

Users can search by:

- Title
- Description
- Category

### Status Filter

    All
    Pending
    Completed

### Priority Filter

    Low
    Medium
    High

### Category Filter

    Personal
    Work
    Study
    Development
    Other


# 42. Dashboard

The authenticated dashboard can display:

- Total Tasks
- Pending Tasks
- Completed Tasks
- Important Tasks
- Today's Tasks

This provides users with a quick overview of their productivity.


# 43. Responsive Design

The application will be responsive across:

- Mobile
- Tablet
- Laptop
- Desktop

The following elements must be responsive:

- Navbar
- Sidebar
- Forms
- Todo cards
- Dashboard
- Buttons
- Navigation


# 44. Dark / Light Mode

The application will support:

- Light Mode
- Dark Mode

The selected theme should be persisted so that it remains available after refreshing the page.


# 45. Loading and Empty States

The application should provide clear feedback during API operations.

Examples:

    Loading...
    Saving...
    Deleting...

Empty states:

    No tasks found.
    No completed tasks.
    No important tasks.
    No tasks scheduled for today.


# 46. Error Handling

The application should handle common API errors:

    400 Bad Request
    401 Unauthorized
    403 Forbidden
    404 Not Found
    409 Conflict
    500 Server Error

Errors should be displayed using clear and user-friendly messages.


# 47. Git Configuration

Create a root .gitignore file.

Add:

    node_modules/

    .env
    .env.local
    .env.*.local

    dist/
    build/

    npm-debug.log*
    yarn-debug.log*
    pnpm-debug.log*

    .DS_Store
    Thumbs.db

    .vscode/
    .idea/

The .env files and node_modules directories must never be committed to GitHub.


# 48. Testing

Before deployment, test the complete application.

### Authentication

    [ ] User Registration
    [ ] Duplicate Email Validation
    [ ] User Login
    [ ] Invalid Login
    [ ] Current User
    [ ] Logout
    [ ] Protected Routes

### Todo CRUD

    [ ] Create Todo
    [ ] Read Todos
    [ ] Read Single Todo
    [ ] Update Todo
    [ ] Delete Todo
    [ ] Complete Todo
    [ ] Restore Todo
    [ ] Mark Important
    [ ] Remove Important

### Authorization

    [ ] User can access their own Todos
    [ ] User cannot access another user's Todos


# 49. GitHub

Check the project status:

    git status

Add changes:

    git add .

Create a commit:

    git commit -m "Build MERN Todo App"

Connect the GitHub repository:

    git remote add origin <repository-url>

Set the main branch:

    git branch -M main

Push the project:

    git push -u origin main


# 50. Production Configuration

Before deployment, update the environment variables.

### Frontend

    VITE_API_URL=https://your-backend-domain/api

### Backend

    PORT=5000
    MONGODB_URI=your_production_mongodb_uri
    JWT_SECRET=your_production_jwt_secret

Production secrets must be configured through the hosting provider's environment variable settings.


# 51. Deployment

The application will be deployed as two separate services.

    Frontend
       ↓
    Frontend Hosting

    Backend
       ↓
    Backend Hosting

    Database
       ↓
    MongoDB Atlas

After deployment, update:

- Frontend API URL
- Backend CORS origin
- Production cookie settings
- MongoDB configuration


# 52. Final Testing

After deployment, verify:

    [ ] Frontend loads correctly
    [ ] Backend API works
    [ ] MongoDB connection works
    [ ] Registration works
    [ ] Login works
    [ ] Logout works
    [ ] JWT authentication works
    [ ] Protected routes work
    [ ] Create Todo works
    [ ] Read Todo works
    [ ] Update Todo works
    [ ] Delete Todo works
    [ ] Complete Todo works
    [ ] Important Todo works
    [ ] Search works
    [ ] Filtering works
    [ ] User authorization works
    [ ] Responsive design works
    [ ] Dark / Light mode works


# 53. Final Project Structure

    todo-app/
    │
    ├── client/
    │   ├── public/
    │   │
    │   ├── src/
    │   │   ├── assets/
    │   │   │
    │   │   ├── Components/
    │   │   │   ├── Navbar.jsx
    │   │   │   ├── Sidebar.jsx
    │   │   │   └── ProtectedRoute.jsx
    │   │   │
    │   │   ├── Pages/
    │   │   │   ├── HomePage.jsx
    │   │   │   ├── Login.jsx
    │   │   │   ├── Register.jsx
    │   │   │   ├── AddTask.jsx
    │   │   │   ├── AllTasks.jsx
    │   │   │   ├── MyTask.jsx
    │   │   │   ├── Today.jsx
    │   │   │   ├── Important.jsx
    │   │   │   └── Completed.jsx
    │   │   │
    │   │   ├── context/
    │   │   │   └── AuthContext.jsx
    │   │   │
    │   │   ├── services/
    │   │   │   ├── api.js
    │   │   │   ├── authService.js
    │   │   │   └── todoService.js
    │   │   │
    │   │   ├── App.jsx
    │   │   ├── App.css
    │   │   ├── index.css
    │   │   └── main.jsx
    │   │
    │   ├── .env
    │   ├── .gitignore
    │   ├── package.json
    │   └── vite.config.js
    │
    ├── server/
    │   ├── config/
    │   │   └── configdb.js
    │   │
    │   ├── controllers/
    │   │   ├── authController.js
    │   │   └── todoController.js
    │   │
    │   ├── middleware/
    │   │   ├── authMiddleware.js
    │   │   └── errorMiddleware.js
    │   │
    │   ├── models/
    │   │   ├── userModel.js
    │   │   └── todoModel.js
    │   │
    │   ├── routes/
    │   │   ├── authRoutes.js
    │   │   └── todoRoutes.js
    │   │
    │   ├── utils/
    │   │   └── generateToken.js
    │   │
    │   ├── .env
    │   ├── .gitignore
    │   ├── index.js
    │   ├── package.json
    │   └── package-lock.json
    │
    ├── README.md
    ├── STEP.md
    └── .gitignore


# 54. Project Completion

The Todo App is complete when all major systems are working together:

    React Frontend
          ↓
    React Router
          ↓
    Axios
          ↓
    Express REST API
          ↓
    JWT Authentication
          ↓
    MongoDB
          ↓
    MongoDB Atlas

The completed application will provide a secure, responsive, and user-specific Todo management experience with complete CRUD functionality.