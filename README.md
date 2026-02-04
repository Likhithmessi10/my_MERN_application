# TaskFlow - Intelligent Task Management Dashboard

TaskFlow is a modern, responsive full-stack web application built to manage daily tasks efficiently. It features a robust RESTful API backend and a dynamic, glassmorphism-styled frontend. Key features include secure JWT authentication, real-time task searching, profile management, and smooth animations.

---

## Tech Stack

### Frontend
- Framework: React.js (Vite)
- Styling: Tailwind CSS
- Animations: Framer Motion
- Icons: Lucide React
- HTTP Client: Axios

### Backend
- Runtime: Node.js
- Framework: Express.js
- Database: MongoDB (Mongoose ODM)
- Authentication: JSON Web Tokens (JWT) and BCrypt for hashing

---

## Setup and Installation Instructions

Follow these steps to get the project running locally.

### 1. Prerequisites
- Node.js (v14 or higher)
- MongoDB installed locally or a MongoDB Atlas connection string.

### 2. Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the backend directory and add the following:
   ```bash
   PORT=5000
   MONGO_URI=your_mongodb_connection_string_here
   JWT_SECRET=your_super_secret_key_123
   ```
4. Start the server:
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:5000`.

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the application:
   ```bash
   npm run dev
   ```
4. Open your browser and visit: `http://localhost:5173`.

---

## Demo Credentials (Optional)

If you want to test immediately without signing up, you can use this seeded account (if you ran the seed script) or simply register a new user:

Email: `demo@example.com`  
Password: `password123`

---

## Project Structure

```
/root
  ├── backend/
  │    ├── src/
  │    │   ├── controllers/   # Logic for Auth, Tasks, Profile
  │    │   ├── models/        # Mongoose Schemas
  │    │   ├── routes/        # API Routes (v1)
  │    │   └── server.js      # Entry point
  │    └── package.json
  │
  ├── frontend/
  │    ├── src/
  │    │   ├── components/    # Reusable UI components
  │    │   ├── context/       # Auth Context Provider
  │    │   ├── pages/         # Dashboard, Login, Register, Profile
  │    │   └── api/           # Axios setup
  │    └── package.json
  │
  └── README.md
```

---

## API Documentation

A Postman collection is included in the repo (or available via endpoint) to test the API independently.

Base URL: `http://localhost:5000/api/v1`

Endpoints:
- `POST /auth/signup` - Register a new user
- `POST /auth/login` - Login and receive JWT
- `GET /profile/me` - Get current user details
- `PUT /profile/me` - Update user profile
- `GET /tasks` - Fetch all tasks (supports `?search=query`)
- `POST /tasks` - Create a new task
- `PUT /tasks/:id` - Update a task
- `DELETE /tasks/:id` - Delete a task

---

## Scalability Strategy (Production Readiness)

To scale TaskFlow for a high-traffic production environment, I would focus on the following key areas:

Database Optimization: Implement database indexing on high-read fields (like `user_id` and `title`) to speed up queries. For massive data sets, implement sharding to distribute data across multiple machines.

Caching Layer: Introduce Redis to cache frequently accessed data (such as user profiles and authentication tokens) to reduce the load on MongoDB and decrease API response latency.

Horizontal Scaling: Deploy the backend services behind a load balancer (for example NGINX or AWS ELB) and run multiple instances of the Node.js server using PM2 or Kubernetes to handle concurrent requests efficiently.

Static Assets: Serve the React frontend and static assets via a CDN (Content Delivery Network) like Cloudflare or Vercel Edge to ensure fast load times for users globally.
