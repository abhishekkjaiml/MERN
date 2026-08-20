# 🎟️ BookMySheat - Full Stack Movie Ticket Booking Platform

<p align="center">
  <img src="./client/src/assets/logo.png" alt="BookMySheat Logo" width="140" />
</p>

<h3 align="center">Book Movies. Choose Seats. Enjoy the Show.</h3>

<p align="center">
  A full-stack movie ticket booking platform built with MERN Stack, Clerk Authentication, and React Native.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
  <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/React%20Native-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React Native" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Clerk-Authentication-6C47FF?style=for-the-badge" alt="Clerk" />
</p>

---

## 🌐 Project

<p align="center">
  <img src="https://img.shields.io/badge/Web%20Application-MERN-000000?style=for-the-badge" alt="Web Application" />
  <img src="https://img.shields.io/badge/Mobile%20Application-React%20Native-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="Mobile Application" />
  <img src="https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Backend" />
</p>

**Web Application:** Coming Soon

**Backend API:** Coming Soon

**Mobile Application:** React Native

---

## 📸 Preview

<p align="center">
  <img src="./screenshots/Home.png" alt="BookMySheat Preview" width="900" />
</p>

---

## 📖 Overview

**BookMySheat** is a modern full-stack **Movie Ticket Booking Platform** designed to provide a seamless movie booking experience across **Web and Mobile** platforms.

Users can browse movies, search for their favorite movies, view detailed movie information, explore available shows, select seats interactively, book tickets, and manage their bookings.

The platform is powered by a **MERN Stack backend** and uses **Clerk Authentication** for secure user authentication. A dedicated **React Native mobile application** provides a cross-platform mobile experience using the same backend APIs.

The project follows a modular and scalable architecture with reusable components, REST APIs, database models, authentication middleware, and separate web and mobile clients.

---

# ✨ Features

## 🔐 Authentication

- Secure Sign Up
- Secure Sign In
- Clerk Authentication
- Protected Routes
- Session Management
- User Profile
- Logout
- Authentication state handling

---

## 🎬 Movie Discovery

- Browse latest movies
- Search movies
- View movie details
- Browse movie categories
- Movie posters
- Movie descriptions
- Movie ratings
- Movie information

---

## 🎟️ Ticket Booking

- Browse available shows
- Select show timings
- Interactive seat selection
- Real-time seat availability
- Book movie tickets
- Booking confirmation
- Booking history
- Cancel bookings

---

## 💺 Seat Selection

- Interactive cinema seat layout
- Available seats
- Selected seats
- Booked seats
- Multiple seat selection
- Automatic booking summary
- Total ticket price calculation

---

## 👤 User Dashboard

- View upcoming bookings
- View booking history
- View booking details
- Manage profile
- Account settings
- Cancel bookings

---

## 📱 Cross-Platform Experience

- Responsive React web application
- React Native mobile application
- Shared backend APIs
- Consistent application flow
- Cross-platform user experience

---

# 🛠️ Tech Stack

## 🌐 Web Application

- React.js
- React Router DOM
- Axios
- Tailwind CSS

## 📱 Mobile Application

- React Native
- Expo / React Native CLI
- React Navigation
- Axios

## ⚙️ Backend

- Node.js
- Express.js
- REST APIs
- Middleware Architecture

## 🗄️ Database

- MongoDB
- Mongoose
- MongoDB Atlas

## 🔐 Authentication

- Clerk Authentication
- Protected Routes
- Session Management

## 🧰 Development Tools

- VS Code
- Git
- GitHub
- Postman
- Vercel
- Render
- MongoDB Atlas

---

# 📂 Project Structure

```text
BookMySheat/
│
├── client/                         # React Web Application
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
├── mobile/                         # React Native Application
│   ├── assets/
│   └── src/
│       ├── screens/
│       ├── components/
│       ├── navigation/
│       ├── services/
│       ├── hooks/
│       └── utils/
│
├── server/                         # Express Backend
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── server.js
│
├── screenshots/
├── .gitignore
└── README.md
```

---

# 🚀 Getting Started

## Prerequisites

Make sure you have the following installed:

- Node.js v18+
- npm
- Git
- MongoDB Atlas account
- Clerk account
- Expo CLI / Expo Go for mobile development

---

## 1. Clone the Repository

```bash
git clone https://github.com/abhishekkjaiml/MERN.git
```

---

## 2. Navigate to the Project

```bash
cd MERN
```

---

# 📦 Install Dependencies

## Backend

```bash
cd server
npm install
```

## Web Application

```bash
cd ../client
npm install
```

## Mobile Application

```bash
cd ../mobile
npm install
```

---

# 🔐 Environment Variables

## Backend

Create `.env` inside the `server` directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

---

## React Web

Create `.env` inside the `client` directory:

```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_API_URL=http://localhost:5000
```

---

## React Native

Create `.env` inside the `mobile` directory:

```env
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
EXPO_PUBLIC_API_URL=http://your-ip-address:5000
```

> ⚠️ Never commit `.env` files or private credentials to GitHub.

---

# ▶️ Running the Project

## Backend

```bash
cd server
npm run dev
```

Backend will run on:

```text
http://localhost:5000
```

---

## Web Application

Open another terminal:

```bash
cd client
npm run dev
```

The web application will run on:

```text
http://localhost:5173
```

---

## Mobile Application

Open another terminal:

```bash
cd mobile
npx expo start
```

Then scan the QR code using **Expo Go** or run the application on an Android/iOS emulator.

---

# 📸 Screenshots

Add application screenshots inside the `screenshots` folder.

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

### Home

![Home](screenshots/Home.png)

### Movies

![Movies](screenshots/Movies.png)

### Movie Details

![Movie Details](screenshots/Movie-Details.png)

### Seat Selection

![Seat Selection](screenshots/Seat-Selection.png)

### My Bookings

![My Bookings](screenshots/My-Bookings.png)

---

# 📚 Concepts Used

- MERN Stack
- React Components
- Functional Components
- React Hooks
- `useState`
- `useEffect`
- Props
- Context API
- React Router
- React Navigation
- REST API
- Axios
- Clerk Authentication
- Protected Routes
- Express Middleware
- MongoDB
- Mongoose
- CRUD Operations
- Seat Management
- Booking Management
- Client-Server Communication
- Responsive Web Design
- React Native
- Cross-Platform Development

---

# 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Building full-stack MERN applications
- Developing RESTful backend APIs
- Designing scalable backend architecture
- Working with MongoDB and Mongoose
- Implementing Clerk Authentication
- Creating protected routes
- Managing application state
- Building interactive seat selection
- Implementing movie booking workflows
- Connecting frontend applications with backend APIs
- Developing React Native mobile applications
- Building cross-platform applications
- Organizing large-scale project structures
- Creating responsive and user-friendly interfaces

---

# 🚀 Future Improvements

- [ ] Stripe Payment Integration
- [ ] Razorpay Payment Integration
- [ ] QR Code Ticket Generation
- [ ] Food & Beverage Ordering
- [ ] Movie Ratings & Reviews
- [ ] Favorite Movies
- [ ] Email Booking Confirmation
- [ ] Push Notifications
- [ ] Admin Dashboard
- [ ] Booking Analytics
- [ ] Movie Trailer Integration
- [ ] Theatre Location Maps
- [ ] Discount Coupons
- [ ] Dark Mode
- [ ] Real-time Seat Availability
- [ ] Advanced Movie Search
- [ ] Personalized Movie Recommendations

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
  <a href="https://www.linkedin.com/in/abhishek-kumar-jaiswar-35632b2b7/">
    <img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
</p>

---

# ⭐ Show Your Support

If you found this project useful or interesting, consider giving it a **⭐ Star** on GitHub.

Your support is greatly appreciated!

---

<p align="center">
  Made with ❤️ using MongoDB, Express.js, React.js, React Native & Node.js
</p>
