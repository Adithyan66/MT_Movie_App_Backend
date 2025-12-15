# 🎬 Movie Mania App – Backend

A Node.js + Express backend service that powers the Movie Mania App. It securely proxies OMDB API requests and manages favourite movies with persistence using server-side storage.

---

## 👤 Author

**Adithyan Binu**

---

## 🧠 Overview

The backend is responsible for:

* Proxying movie search requests to the OMDB API
* Managing favourite movies
* Persisting favourites using **Google-authenticated users**
* Providing a clean REST API for the frontend

No MongoDB is required for core functionality. File-based storage is used.

---

## 🔧 Tech Stack

* Node.js
* Express.js
* File-based storage (JSON)
* CORS
* dotenv

---

## 🔐 Authentication

* Google Login integrated
* Each user’s favourites are persisted based on Google identity
* JWT used for session handling

---

## 📌 API Endpoints

### 🔍 Search Movies

`GET /api/movies/search?query=movieName&page=1`

* Proxies request to OMDB API
* Supports pagination

---

### ❤️ Favourites

`GET /api/movies/favorites`

`POST /api/movies/favorites`

`DELETE /api/movies/favorites/:imdbID`

* Stores favourites in a JSON file
* Data persists across server restarts
* User-specific favourites via Google authentication

---

## 📁 Environment Variables

Create a `.env` file in the backend root:

```
PORT=3000

OMDB_API_KEY=********
OMDB_BASE_URL=https://www.omdbapi.com/

GOOGLE_CLIENT_ID=********
GOOGLE_CLIENT_SECRET=********

JWT_SECRET=********
JWT_REFRESH_SECRET=********
JWT_EXPIRES_IN=1d
JWT_REFRESH_EXPIRES_IN=7d
```

---

## 🚀 Running the Backend Locally

```
npm install
npm start
```

---

## ☁️ Deployment

* Hosted on AWS
* Environment variables securely configured
* Frontend and backend deployed independently

---

## 🧪 Error Handling

* Centralized error middleware
* Validation for missing or invalid parameters
* Safe fallbacks for third-party API failures

---

## 💎 Design Decisions

* File-based storage chosen for simplicity
* Backend API proxying improves security
* Authentication designed to be easily extended to MongoDB

---

## 🏁 Final Thoughts

This backend focuses on clarity, separation of concerns, and real-world API handling. It is intentionally simple yet scalable, making it ideal for take-home assignments and production evolution.

Thanks for reviewing 🚀
