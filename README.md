# TaskDeck — MERN Task Tracker

A full-stack task tracker built with **MongoDB, Express.js, React, and Node.js**, demonstrating CRUD operations, REST API design, form validation, and responsive UI with dynamic (no-refresh) updates.

## Live Demo

- **Frontend:** https://task-tracker-ugl4.vercel.app
- **Backend API:** https://task-tracker-rho-topaz.vercel.app/api
- **Database:** MongoDB Atlas (M0 Free Tier)

## Features

**Core (mandatory)**
- Create, view, update, and delete tasks (full CRUD)
- Form validation on both client (instant feedback) and server (Mongoose schema — source of truth)
- REST API with proper status codes (200/201/400/404/500) and consistent JSON envelopes
- MongoDB integration via Mongoose with schema-level validation
- Fully responsive UI (desktop → tablet → mobile)
- Dynamic updates without page refresh (React state sync after every API call)

**Bonus**
- Filtering by status and priority (server-side, via query params)
- Sorting by created date, due date, or title, ascending/descending
- Toast notifications for every action and error
- Reusable components (`TaskForm`, `TaskItem`, `TaskList`, `FilterBar`, `Toast`)
- Environment variables on both ends (`MONGO_URI`, `CLIENT_URL`, `VITE_API_URL`)
- One-click status toggle, overdue highlighting, progress ring, loading skeletons, empty states
- Centralized error-handling middleware; sort-field whitelisting

## Tech Stack

- **Frontend:** React.js (Vite)
- **Backend:** Node.js + Express.js
- **Database:** MongoDB (Mongoose ODM)
- **Deployment:** Vercel (frontend + backend), MongoDB Atlas (database)

## Project Structure

```
task-tracker/
├── backend/
│   ├── server.js                      # Express app entry, middleware, route mounting
│   ├── vercel.json                    # Vercel serverless config
│   ├── config/db.js                   # MongoDB connection (cached for serverless)
│   ├── models/Task.js                 # Mongoose schema + validation rules
│   ├── controllers/taskController.js  # CRUD logic, filtering, sorting
│   ├── routes/taskRoutes.js           # REST route definitions
│   ├── middleware/errorHandler.js     # 404 + centralized error handling
│   └── .env.example
└── frontend/
    ├── index.html
    ├── vite.config.js
    ├── .env.example
    └── src/
        ├── main.jsx
        ├── App.jsx                    # State owner, CRUD orchestration
        ├── index.css                  # Design tokens + all styles
        ├── api/tasks.js               # API service layer (fetch wrapper)
        └── components/
            ├── TaskForm.jsx           # Create + edit with validation
            ├── FilterBar.jsx          # Filter + sort controls
            ├── TaskList.jsx           # List, loading, empty states
            ├── TaskItem.jsx           # Task card
            └── Toast.jsx              # Notifications
```

## API Reference

Base URL: `https://task-tracker-rho-topaz.vercel.app/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/tasks` | List tasks. Query params: `status`, `priority`, `sort` (createdAt/dueDate/title), `order` (asc/desc) |
| GET | `/tasks/:id` | Get one task |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

**Task Schema**

```json
{
  "title": "string (required, 3-100 chars)",
  "description": "string (optional, max 500 chars)",
  "status": "pending | in-progress | completed",
  "priority": "low | medium | high",
  "dueDate": "ISO date or null"
}
```

All responses follow `{ "success": true|false, "data"|"message": ... }`.

## Running Locally

**Prerequisites:** Node 18+, a MongoDB connection string (free MongoDB Atlas cluster works).

**1. Backend**

```bash
cd backend
cp .env.example .env        # then fill in MONGO_URI
npm install
npm run dev                 # starts on http://localhost:5000
```

**2. Frontend** (in a second terminal)

```bash
cd frontend
cp .env.example .env        # VITE_API_URL=http://localhost:5000/api
npm install
npm run dev                 # opens http://localhost:5173
```