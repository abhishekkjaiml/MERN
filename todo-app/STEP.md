# 📝 MERN Todo App with JWT Authentication

A full-stack task management application built using the **MERN Stack (MongoDB, Express.js, React.js, and Node.js)** with **JWT-based authentication**. It allows users to securely create, view, organize, and manage their personal tasks through a clean, responsive, and user-friendly interface.

## 📌 Project Overview

This Todo App is designed to help users efficiently manage their daily tasks. Users can add and view tasks, organize them based on categories and priorities, track completed and pending tasks, and manage their personal task list through an intuitive dashboard.

The application uses **React.js** for the frontend, **Node.js and Express.js** for the backend, and **MongoDB** for data storage, with **JWT Authentication** for secure user access.

## 📑 Table of Contents

- [📝 Project Overview](#-project-overview)
- [✨ Features](#-features)
- [🛠️ Tech Stack](#️-tech-stack)
- [📁 Project Structure](#-project-structure)
- [⚙️ Installation & Setup](#️-installation--setup)
- [🚀 Running the Project](#-running-the-project)

## ⚙️ Project Setup

### 1. Create Project Folder

Create the main project folder and navigate into it:

```bash
mkdir todo-app
cd todo-app
```

### 2. Create Client

Create the React frontend using Vite:

```bash
npm create vite@latest client -- --template react
cd client
npm install
cd ..
```

### 3. Create Server

Create the backend folder:

```bash
mkdir server
cd server
npm init -y
npm install express mongodb cors dotenv jsonwebtoken cookie-parser
npm install nodemon
```

Add `"type": "module"` to the `server/package.json`:

```json
"type": "module"
```

This allows the server to use **ES Modules** with `import` and `export` instead of CommonJS `require()`.

```bash
cd ..
```

### 4. Environment Variables

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

### 5. Run the Project

Open two terminals.

**Client:**

```bash
cd todo-app/client
npm run dev
```

**Server:**

```bash
cd todo-app/server
npx nodemon index.js
```

### 📁 Project Structure

```text
todo-app/
│
├── client/
│   ├── src/
│   │   ├── Components/
│   │   ├── Pages/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   └── ...
│   ├── package.json
│   └── ...
│
├── server/
│   ├── config/
│   │   └── configdb.js
│   ├── index.js
│   ├── .env
│   └── package.json
│
└── README.md
```

The **client** handles the React-based user interface, while the **server** manages the Express API, MongoDB database operations, and JWT authentication.

## 1. Create A Sidebar Component

Create `Sidebar.jsx` inside the `Components` folder.

### `Sidebar.jsx`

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

        <div className="sidebar-label-item">
          <FiberManualRecordIcon
            className="text-orange-500"
            sx={{ fontSize: 12 }}
          />
          <span>Work</span>
        </div>

        <div className="sidebar-label-item">
          <FiberManualRecordIcon
            className="text-blue-500"
            sx={{ fontSize: 12 }}
          />
          <span>Personal</span>
        </div>

        <div className="sidebar-label-item">
          <FiberManualRecordIcon
            className="text-emerald-500"
            sx={{ fontSize: 12 }}
          />
          <span>Study</span>
        </div>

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
          <h3>Abhishek Kumar</h3>
          <p>abhishek@test.com</p>
        </div>

      </div>

    </aside>
  );
};

export default Sidebar;
```

## 2. Add Sidebar Styling

Open `index.css` and add the following Tailwind CSS component styles.

### `index.css`

```css
@layer components {

  .sidebar {
    @apply sticky top-0 flex h-screen w-64 shrink-0
    flex-col border-r border-slate-200 bg-white px-4 py-5;
  }

  .sidebar-logo {
    @apply mb-7 flex items-center gap-3 px-2;
  }

  .sidebar-logo-img {
    @apply w-40 object-contain;
  }

  .sidebar-navigation {
    @apply flex flex-col gap-2;
  }

  .sidebar-nav-item {
    @apply flex cursor-pointer items-center gap-2 rounded-lg
    px-3 py-2 text-[14px] font-medium transition-all duration-200;
  }

  .sidebar-nav-active {
    @apply bg-violet-600 text-white shadow-md;
  }

  .sidebar-nav-inactive {
    @apply text-slate-700
    hover:bg-violet-100 hover:text-violet-600;
  }

  .sidebar-labels {
    @apply mt-8;
  }

  .sidebar-label-header {
    @apply mb-3 flex items-center justify-between px-3;
  }

  .sidebar-label-title {
    @apply text-xs font-semibold uppercase
    tracking-wider text-slate-400;
  }

  .sidebar-label-add-button {
    @apply flex h-7 w-7 items-center justify-center
    rounded-md text-slate-400 transition-all duration-200
    hover:bg-violet-100 hover:text-violet-600;
  }

  .sidebar-label-item {
    @apply flex cursor-pointer items-center gap-2
    rounded-lg px-3 py-2 text-sm text-slate-700
    transition-all duration-200
    hover:bg-violet-100 hover:text-violet-600;
  }

  .sidebar-add-label {
    @apply mt-2 flex w-full items-center gap-2
    rounded-lg px-3 py-2 text-sm text-slate-500
    transition-all duration-200
    hover:bg-violet-100 hover:text-violet-600;
  }

  .sidebar-user {
    @apply mt-auto flex items-center gap-3
    border-t border-slate-200 px-2 pt-4;
  }

  .sidebar-user-avatar {
    @apply flex h-10 w-10 shrink-0 items-center
    justify-center rounded-full bg-violet-100
    text-sm font-bold text-violet-600;
  }

  .sidebar-user-info {
    @apply min-w-0;
  }

  .sidebar-user-info h3 {
    @apply truncate text-sm font-semibold text-slate-800;
  }

  .sidebar-user-info p {
    @apply mt-0.5 truncate text-xs text-slate-400;
  }

}
```

## 3. Configure MongoDB Connection

Create `configdb.js` inside the `server/config` folder to configure the MongoDB connection.

### `configdb.js`

```js
import { MongoClient } from "mongodb";

const url = "your_mongodb_connection_string";
const dbName = "your_database_name";

export const collectionName = "your_collection_name";

const client = new MongoClient(url);

export const connection = async () => {
  const connect = await client.connect();
  return await connect.db(dbName);
};

```


## 4. Create A Basic Express Server

Create `index.js` inside the `server` folder.

### `index.js`

```js
import express from "express";
import "dotenv/config";

const PORT = process.env.PORT;
const app = express();

// Test
app.get("/", (req, resp) => {
  resp.send("Server Started");
});

app.listen(PORT);

```

## 5. Create Add Task API

Add the following API in `server/index.js` to save a new task in MongoDB.

### `index.js`

```js
import express from "express";
import "dotenv/config";
import { connection, collectionName } from "./config/configdb.js";
import cors from "cors";

const PORT = process.env.PORT;
const app = express();

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.post("/add-task", async (req, resp) => {
  const db = await connection();
  const collection = await db.collection(collectionName);
  const result = await collection.insertOne(req.body);

  if (result) {
    resp.send({
      message: "new task added",
      suscess: true,
    });
  } else {
    resp.send({
      message: "task not added",
      suscess: false,
    });
  }
});


// Test
app.get("/", (req, resp) => {
  resp.send("Server Started");
});

app.listen(PORT);

```
