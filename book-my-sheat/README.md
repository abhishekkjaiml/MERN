# 🎟️ BookMySheat

<p align="center">
  <img src="./client/src/assets/logo.png" alt="BookMySheat Logo" width="130" />
</p>

<h2 align="center">Book Movies. Choose Seats. Enjoy the Show. 🍿</h2>

<p align="center">
  A modern full-stack movie ticket booking platform built for Web & Mobile.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/MERN-Stack-000000?style=for-the-badge&logo=mongodb&logoColor=white" alt="MERN Stack" />
  <img src="https://img.shields.io/badge/React-Native-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React Native" />
  <img src="https://img.shields.io/badge/Clerk-Auth-6C47FF?style=for-the-badge" alt="Clerk" />
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
</p>

<p align="center">
  <a href="#-features">Features</a>
  &nbsp;•&nbsp;
  <a href="#-tech-stack">Tech Stack</a>
  &nbsp;•&nbsp;
  <a href="#-getting-started">Getting Started</a>
  &nbsp;•&nbsp;
  <a href="#-screenshots">Screenshots</a>
</p>

---

## 🌐 Project Links

<p align="center">

<a href="#">
<img src="https://img.shields.io/badge/🌐%20Web%20App-Coming%20Soon-111827?style=for-the-badge" />
</a>

<a href="#">
<img src="https://img.shields.io/badge/⚙️%20Backend%20API-Coming%20Soon-374151?style=for-the-badge" />
</a>

<a href="#">
<img src="https://img.shields.io/badge/📱%20Mobile%20App-React%20Native-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
</a>

</p>

---

## 📸 Preview

<p align="center">
  <img src="./screenshots/Home.png" alt="BookMySheat Home" width="900" />
</p>

---

# 📖 About The Project

**BookMySheat** is a full-stack movie ticket booking platform that provides a seamless movie booking experience across **Web and Mobile**.

Users can discover movies, search for movies, explore movie details, select shows, choose seats interactively, confirm bookings, and manage their booking history.

The platform is powered by a scalable **MERN Stack backend** and uses **Clerk Authentication** for secure authentication.

A dedicated **React Native mobile application** extends the same platform to Android and iOS devices.

### 💡 Main Goal

> Build a modern, scalable, and user-friendly movie booking ecosystem that works seamlessly across multiple platforms.

---

# ✨ Features

## 🎬 Movie Discovery

| Feature | Description |
|---|---|
| 🎥 Movie Browsing | Explore available movies |
| 🔍 Search | Quickly find movies |
| 📄 Movie Details | View detailed movie information |
| ⭐ Ratings | Display movie ratings |
| 🎭 Categories | Browse movies by category |
| 🖼️ Posters | High-quality movie posters |

---

## 🎟️ Booking System

- 🎬 Select movies
- 🕐 Select show timings
- 💺 Interactive seat selection
- 🎫 Confirm movie tickets
- 🧾 Booking confirmation
- 📚 Booking history
- ❌ Cancel bookings
- 💰 Automatic ticket price calculation

---

## 💺 Interactive Seat Selection

The booking system provides an interactive cinema seating experience.

```text
          🎬 SCREEN
    ─────────────────────

    🟢  🟢  🟢  🟢  🟢  🟢
    🟢  🟢  🔵  🔵  🟢  🟢
    🔴  🔴  🟢  🟢  🟢  🟢
    🟢  🟢  🟢  🟢  🔵  🟢

    🟢 Available
    🔵 Selected
    🔴 Booked
```

Users can select multiple available seats and get an instant booking summary.

---

## 🔐 Authentication

Powered by **Clerk Authentication**.

- 🔑 Sign Up
- 🔓 Sign In
- 👤 User Profile
- 🛡️ Protected Routes
- 🔄 Session Management
- 🚪 Logout
- 🔐 Secure Authentication Flow

---

## 👤 User Dashboard

Users can:

- 📚 View booking history
- 🎫 View booking details
- 📅 Manage upcoming bookings
- 👤 Manage profile
- ⚙️ Update account settings
- ❌ Cancel bookings

---

## 📱 Mobile Application

The platform also includes a **React Native mobile application**.

### Supported Platforms

- 🤖 Android
- 🍎 iOS

The mobile application communicates with the same backend APIs used by the web application.

---

# 🛠️ Tech Stack

## 🌐 Frontend

| Technology | Purpose |
|---|---|
| ⚛️ React.js | Web Application |
| 🧭 React Router | Navigation |
| 🎨 Tailwind CSS | UI Styling |
| 📡 Axios | API Requests |

## 📱 Mobile

| Technology | Purpose |
|---|---|
| ⚛️ React Native | Mobile Application |
| 🚀 Expo | Development Platform |
| 🧭 React Navigation | Mobile Navigation |
| 📡 Axios | API Requests |

## ⚙️ Backend

| Technology | Purpose |
|---|---|
| 🟢 Node.js | Runtime |
| 🚂 Express.js | Backend Framework |
| 🔗 REST API | Client Communication |
| 🛡️ Middleware | Request Processing |

## 🗄️ Database

| Technology | Purpose |
|---|---|
| 🍃 MongoDB | Database |
| 🧩 Mongoose | ODM |
| ☁️ MongoDB Atlas | Cloud Database |

## 🔐 Authentication

**Clerk**

Used for:

- Authentication
- User sessions
- User profiles
- Protected routes

---

# 🏗️ Architecture

```text
                    ┌─────────────────────┐
                    │     User / Client   │
                    └──────────┬──────────┘
                               │
                ┌──────────────┴──────────────┐
                │                             │
        ┌───────▼────────┐           ┌────────▼───────┐
        │   React Web    │           │ React Native    │
        │   Application   │           │ Mobile App      │
        └───────┬────────┘           └────────┬────────┘
                │                             │
                └──────────────┬──────────────┘
                               │
                         REST API / Axios
                               │
                     ┌─────────▼─────────┐
                     │ Node.js + Express │
                     │      Backend      │
                     └─────────┬─────────┘
                               │
                    ┌──────────┴──────────┐
                    │                     │
             ┌──────▼──────┐      ┌───────▼──────┐
             │   MongoDB   │      │     Clerk    │
             │   Database  │      │ Authentication│
             └─────────────┘      └──────────────┘
```

---

# 📂 Project Structure

```text
BookMySheat/
│
├── client/                         # 🌐 React Web App
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── pages/
│       ├── hooks/
│       ├── context/
│       ├── services/
│       ├── utils/
│       ├── App.jsx
│       └── main.jsx
│
├── mobile/                         # 📱 React Native App
│   ├── assets/
│   └── src/
│       ├── screens/
│       ├── components/
│       ├── navigation/
│       ├── services/
│       ├── hooks/
│       └── utils/
│
├── server/                         # ⚙️ Express Backend
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── server.js
│
├── screenshots/
│
├── .gitignore
└── README.md
```

---

# 🚀 Getting Started

## 📋 Prerequisites

Make sure you have:

- Node.js v18+
- npm
- Git
- MongoDB Atlas
- Clerk Account
- Expo / Expo Go

---

## 1️⃣ Clone Repository

```bash
git clone https://github.com/abhishekkjaiml/MERN.git
```

---

## 2️⃣ Navigate to Project

```bash
cd MERN
```

---

## 3️⃣ Install Dependencies

### Backend

```bash
cd server
npm install
```

### Web

```bash
cd ../client
npm install
```

### Mobile

```bash
cd ../mobile
npm install
```

---

# 🔐 Environment Variables

## ⚙️ Backend

Create:

```text
server/.env
```

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

---

## 🌐 Web

Create:

```text
client/.env
```

```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_API_URL=http://localhost:5000
```

---

## 📱 Mobile

Create:

```text
mobile/.env
```

```env
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
EXPO_PUBLIC_API_URL=http://your-ip-address:5000
```

> ⚠️ Never commit `.env` files or private credentials to GitHub.

---

# ▶️ Run Locally

## ⚙️ Start Backend

```bash
cd server
npm run dev
```

Backend:

```text
http://localhost:5000
```

---

## 🌐 Start Web Application

Open a new terminal:

```bash
cd client
npm run dev
```

Web:

```text
http://localhost:5173
```

---

## 📱 Start Mobile Application

```bash
cd mobile
npx expo start
```

Then scan the QR code using **Expo Go** or run it on an emulator.

---

# 📸 Screenshots

```text
screenshots/
│
├── Home.png
├── Movies.png
├── Movie-Details.png
├── Seat-Selection.png
├── Booking.png
├── My-Bookings.png
├── Login.png
├── Mobile-Home.png
├── Mobile-Booking.png
└── Profile.png
```

## 🏠 Home

![Home](screenshots/Home.png)

## 🎬 Movies

![Movies](screenshots/Movies.png)

## 📄 Movie Details

![Movie Details](screenshots/Movie-Details.png)

## 💺 Seat Selection

![Seat Selection](screenshots/Seat-Selection.png)

## 🎫 My Bookings

![My Bookings](screenshots/My-Bookings.png)

---

# 📚 Concepts Used

- MERN Stack
- React Components
- React Hooks
- React Router
- React Navigation
- Context API
- REST APIs
- Axios
- Clerk Authentication
- Protected Routes
- Express Middleware
- MongoDB
- Mongoose
- CRUD Operations
- Seat Management
- Booking Management
- Client-Server Architecture
- Responsive Web Design
- React Native
- Cross-Platform Development

---

# 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Building full-stack MERN applications
- Developing RESTful APIs
- Designing scalable backend architecture
- Working with MongoDB and Mongoose
- Implementing Clerk Authentication
- Creating protected routes
- Managing application state
- Building interactive seat selection
- Implementing movie booking workflows
- Connecting frontend and backend applications
- Developing React Native mobile applications
- Building cross-platform applications
- Structuring large-scale React projects
- Creating responsive and user-friendly interfaces

---

# 🔮 Future Roadmap

### Phase 1 — Core Booking

- [x] Movie browsing
- [x] Movie details
- [x] Show selection
- [x] Seat selection
- [x] Booking management

### Phase 2 — Payments

- [ ] Stripe Integration
- [ ] Razorpay Integration
- [ ] Payment Verification
- [ ] Refund Management

### Phase 3 — Advanced Features

- [ ] QR Code Ticket
- [ ] Food & Beverage Ordering
- [ ] Movie Reviews
- [ ] Favorite Movies
- [ ] Push Notifications
- [ ] Email Confirmation
- [ ] Discount Coupons

### Phase 4 — Admin

- [ ] Admin Dashboard
- [ ] Movie Management
- [ ] Theatre Management
- [ ] Show Management
- [ ] User Management
- [ ] Booking Analytics
- [ ] Revenue Analytics

---

# 👨‍💻 About Me

### Abhishek Kumar Jaiswar

Frontend Developer passionate about building modern, responsive, and user-friendly web and mobile applications.

🎓 **B.Tech Computer Science & Engineering**

💻 **React.js | MERN Stack | React Native Developer**

### Connect With Me

<p>
  <a href="https://github.com/abhishekkjaiml">
    <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
  </a>
  <a href="https://www.linkedin.com/in/abhishek-kumar-jaiswar-aiml/">
    <img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
</p>

---

# ⭐ Show Your Support

If you found this project useful or interesting, consider giving it a **⭐ Star** on GitHub.

Your support is greatly appreciated!

---

<p align="center">
  Built with ❤️ using MERN Stack & React Native
</p>

<p align="center">
  <b>BookMySheat</b> • Book Your Movie Experience 🎬
</p>
