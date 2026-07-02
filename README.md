# TaskDeck — MERN Task Tracker

A full-stack task tracker built with **MongoDB, Express.js, React, and Node.js**, demonstrating CRUD operations, REST API design, form validation, and responsive UI with dynamic (no-refresh) updates.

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

## Project structure

```
task-tracker/
├── backend/
│   ├── server.js                  # Express app entry, middleware, route mounting
│   ├── config/db.js               # MongoDB connection
│   ├── models/Task.js             # Mongoose schema + validation rules
│   ├── controllers/taskController.js  # CRUD logic, filtering, sorting
│   ├── routes/taskRoutes.js       # REST route definitions
│   ├── middleware/errorHandler.js # 404 + centralized error handling
│   └── .env.example
└── frontend/
    ├── index.html
    ├── vite.config.js
    ├── .env.example
    └── src/
        ├── main.jsx
        ├── App.jsx                # State owner, CRUD orchestration
        ├── index.css              # Design tokens + all styles
        ├── api/tasks.js           # API service layer (fetch wrapper)
        └── components/
            ├── TaskForm.jsx       # Create + edit with validation
            ├── FilterBar.jsx      # Filter + sort controls
            ├── TaskList.jsx       # List, loading, empty states
            ├── TaskItem.jsx       # Task card
            └── Toast.jsx          # Notifications
```

## API reference

Base URL: `/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/tasks` | List tasks. Query params: `status`, `priority`, `sort` (createdAt/dueDate/title), `order` (asc/desc) |
| GET | `/tasks/:id` | Get one task |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

**Task shape**

```json
{
  "title": "string (required, 3–100 chars)",
  "description": "string (optional, ≤500 chars)",
  "status": "pending | in-progress | completed",
  "priority": "low | medium | high",
  "dueDate": "ISO date or null"
}
```

All responses follow `{ "success": true|false, "data"|"message": ... }`.

---

## Running locally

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

---

## Deployment guide (free tier, ~15 minutes)

### Step 1 — Database: MongoDB Atlas

1. Sign up at https://www.mongodb.com/cloud/atlas → create a **free M0 cluster** (choose a region near you, e.g. Mumbai).
2. **Database Access** → Add a database user with a username + password.
3. **Network Access** → Add IP Address → **Allow access from anywhere** (`0.0.0.0/0`). Required because Render's IPs are dynamic.
4. Cluster → **Connect** → **Drivers** → copy the connection string. Replace `<password>` and add a database name:
   ```
   mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/tasktracker?retryWrites=true&w=majority
   ```

### Step 2 — Push to GitHub

Push this repo (both folders) to a public GitHub repository. The `.gitignore` files already exclude `node_modules` and `.env`.

### Step 3 — Backend: Render

1. Sign up at https://render.com with GitHub → **New → Web Service** → select your repo.
2. Settings:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free
3. **Environment Variables:**
   - `MONGO_URI` = your Atlas connection string
   - `CLIENT_URL` = `*` for now (you'll tighten this in Step 5)
4. Deploy. You'll get a URL like `https://task-tracker-api-xxxx.onrender.com`.
5. Verify: open `https://<your-backend>.onrender.com/api/health` — you should see `{"status":"ok"}`.

> Note: Render's free tier sleeps after 15 min of inactivity; the first request after sleep takes ~30–50s. Mention this to evaluators, it's normal.

### Step 4 — Frontend: Vercel

1. Sign up at https://vercel.com with GitHub → **Add New → Project** → select your repo.
2. Settings:
   - **Root Directory:** `frontend`
   - Framework preset: **Vite** (auto-detected)
3. **Environment Variables:**
   - `VITE_API_URL` = `https://<your-backend>.onrender.com/api`
4. Deploy. You'll get a URL like `https://task-tracker-xxxx.vercel.app`.

### Step 5 — Lock down CORS

Back in Render → Environment → set `CLIENT_URL` to your exact Vercel URL (e.g. `https://task-tracker-xxxx.vercel.app`) and redeploy. Now only your frontend can call the API from a browser.

### Done ✅

- Frontend (public URL): your Vercel link
- Backend (public URL): your Render link
- Test the full flow: create → filter → sort → edit → complete → delete.
