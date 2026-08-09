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


## 6. Create Add Task Component

Create `AddTask.jsx` inside the `Pages` folder.

### `AddTask.jsx`

```jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddTask = () => {
  const navigte = useNavigate();

  const [addTaskData, setAddTaskData] = useState();

  const handleTitleChange = (e) => {
    setAddTaskData({
      ...addTaskData,
      title: e.target.value,
    });
  };

  const handleDescriptionChange = (e) => {
    setAddTaskData({
      ...addTaskData,
      description: e.target.value,
    });
  };

  const handleAddTaskBtn = async () => {
    let result = await fetch("http://localhost:5000/add-task", {
      method: "post",
      body: JSON.stringify(addTaskData),
      headers: {
        "content-type": "application/json",
      },
    });

    result = await result.json();

    if (result) {
      navigte("/my_task");
      console.log("new task added");
    }
  };

  return (
    <div className="add-task-page">

      {/* Main Container */}
      <div className="add-task-container">

        {/* Header */}
        <div className="add-task-header">

          <h1 className="add-task-title">
            Add New Task
          </h1>

          <p className="add-task-subtitle">
            Create a new task and keep your work organized.
          </p>

        </div>

        {/* Title & Description */}
        <div className="add-task-main-fields">

          <div>
            <label className="form-label">
              Task Title
            </label>

            <input
              onChange={handleTitleChange}
              className="form-input"
              type="text"
              placeholder="Enter task title"
            />
          </div>

          <div>
            <label className="form-label">
              Description
            </label>

            <textarea
              onChange={handleDescriptionChange}
              className="form-textarea"
              placeholder="Enter task description"
            />
          </div>

        </div>

        {/* Label & Priority */}
        <div className="task-options">

          <div>
            <label className="option-label">
              Label
            </label>

            <input
              type="text"
              placeholder="Select label"
              className="option-input"
            />
          </div>

          <div>
            <label className="option-label">
              Priority
            </label>

            <input
              type="text"
              placeholder="Select priority"
              className="option-input"
            />
          </div>

        </div>

        {/* Due Date */}
        <div className="due-date-section">

          <label className="option-label">
            Due Date (Optional)
          </label>

          <input
            type="text"
            placeholder="May-10-2026"
            className="option-input"
          />

        </div>

        {/* Buttons */}
        <div className="add-task-actions">

          <button
            onClick={() => navigte("/my_task")}
            className="cancel-button"
          >
            Cancel
          </button>

          <button
            onClick={handleAddTaskBtn}
            className="add-task-button"
          >
            Add Task
          </button>

        </div>

      </div>

    </div>
  );
};

export default AddTask;
```

## 7. Add Add Task Styling

Open `index.css` and add the following Tailwind CSS component styles.

### `index.css`

```css
@layer components {

  /* Page */

  .add-task-page {
    @apply relative
    min-h-screen
    w-full
    bg-slate-50
    px-5 py-6
    md:px-8
    md:py-8;
  }

  /* Main Container */

  .add-task-container {
    @apply mx-auto
    w-full
    max-w-4xl
    rounded-2xl
    border
    border-slate-200
    bg-white
    shadow-sm;
  }

  /* Header */

  .add-task-header {
    @apply border-b
    border-slate-200
    px-6 py-5
    md:px-8;
  }

  .add-task-title {
    @apply text-2xl
    font-bold
    text-slate-900
    md:text-3xl;
  }

  .add-task-subtitle {
    @apply mt-1
    text-sm
    text-slate-500;
  }

  /* Main Fields */

  .add-task-main-fields {
    @apply space-y-5
    px-6 py-6
    md:px-8;
  }

  /* Form Label */

  .form-label {
    @apply mb-2
    block
    text-sm
    font-semibold
    text-slate-700;
  }

  /* Form Input */

  .form-input {
    @apply w-full
    rounded-xl
    border
    border-slate-200
    bg-white
    px-4 py-3
    text-sm
    text-slate-800
    outline-none
    transition
    placeholder:text-slate-400
    focus:border-violet-500
    focus:ring-2
    focus:ring-violet-100;
  }

  /* Textarea */

  .form-textarea {
    @apply min-h-[140px]
    w-full
    resize-none
    rounded-xl
    border
    border-slate-200
    bg-white
    px-4 py-3
    text-sm
    leading-6
    text-slate-800
    outline-none
    transition
    placeholder:text-slate-400
    focus:border-violet-500
    focus:ring-2
    focus:ring-violet-100;
  }

  /* Label & Priority */

  .task-options {
    @apply grid
    grid-cols-1
    gap-5
    px-6
    pb-6
    md:grid-cols-2
    md:px-8;
  }

  .option-label {
    @apply mb-2
    block
    text-sm
    font-semibold
    text-slate-700;
  }

  .option-input {
    @apply w-full
    rounded-xl
    border
    border-slate-200
    bg-white
    px-4 py-3
    text-sm
    text-slate-800
    outline-none
    transition
    placeholder:text-slate-400
    focus:border-violet-500
    focus:ring-2
    focus:ring-violet-100;
  }

  /* Due Date */

  .due-date-section {
    @apply px-6
    pb-6
    md:px-8;
  }

  /* Buttons */

  .add-task-actions {
    @apply flex
    flex-col-reverse
    gap-3
    border-t
    border-slate-200
    px-6 py-5
    sm:flex-row
    sm:justify-end
    md:px-8;
  }

  /* Cancel */

  .cancel-button {
    @apply w-full
    rounded-xl
    border
    border-slate-200
    bg-white
    px-5 py-3
    text-sm
    font-semibold
    text-slate-600
    transition
    hover:bg-slate-50
    hover:text-slate-800
    sm:w-auto;
  }

  /* Add Task */

  .add-task-button {
    @apply w-full
    rounded-xl
    bg-violet-600
    px-5 py-3
    text-sm
    font-semibold
    text-white
    shadow-sm
    transition
    hover:bg-violet-700
    hover:shadow-md
    active:scale-[0.98]
    sm:w-auto;
  }

}

```


## 8. Create Get Tasks API

Add the following `GET` API in `server/index.js` to fetch all tasks from MongoDB and display them on the **My Task** page.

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

app.get("/task", async (req, resp) => {
  const db = await connection();
  const collection = await db.collection(collectionName);
  const result = await collection.find().toArray();

  if (result) {
    resp.send({
      message: "task list fatched",
      success: true,
      result,
    });
  } else {
    resp.send({
      message: "error try after sometime",
      success: false,
    });
  }
});

// Test
app.get("/", (req, resp) => {
  resp.send("Server Started");
});

app.listen(PORT);

```
