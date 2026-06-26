# TaskFlow — Task Management Application

A full-stack Task Management app built with React, Node.js, Express, and MongoDB.

## Features

- **User Authentication** — Register/Login with JWT tokens (secure, stateless)
- **Dashboard** — Stats cards + grid view of all tasks
- **CRUD Operations** — Create, read, update, and delete tasks
- **Task Filtering** — Filter by status (Pending / In Progress / Completed) and priority
- **Search** — Real-time search by task title
- **Status Quick-Change** — Change task status directly from the card
- **Responsive UI** — Mobile-friendly design using Tailwind CSS
- **Due Dates & Overdue Detection** — Highlights overdue tasks in red

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js (CRA), React Router v6, Context API |
| Styling | Tailwind CSS v3 |
| State Management | Context API + useReducer |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| Validation | express-validator |
| UI Extras | lucide-react, react-hot-toast |

---

## Project Structure

```
taskapp/
├── backend/
│   ├── middleware/
│   │   └── auth.js          # JWT middleware
│   ├── models/
│   │   ├── User.js           # User schema
│   │   └── Task.js           # Task schema
│   ├── routes/
│   │   ├── auth.js           # /api/auth/*
│   │   └── tasks.js          # /api/tasks/*
│   ├── .env                  # Environment variables
│   └── server.js             # Entry point
└── frontend/
    └── src/
        ├── context/
        │   ├── AuthContext.js  # Auth state (useReducer)
        │   └── TaskContext.js  # Task state (useReducer)
        ├── components/
        │   ├── TaskCard.js     # Task card UI
        │   └── TaskModal.js    # Create/Edit modal
        ├── pages/
        │   ├── AuthPage.js     # Login / Register
        │   └── Dashboard.js    # Main dashboard
        ├── services/
        │   └── api.js          # Axios API service
        └── App.js              # Routes
```

---

## Setup & Running Locally

### Prerequisites
- Node.js v16+
- MongoDB (local) or MongoDB Atlas URI

### 1. Clone / unzip the project

```bash
cd taskapp
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Edit `.env` with your MongoDB URI:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=change_this_to_a_long_random_string
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:3000
```

Start the backend:
```bash
npm start
# or for development with auto-reload:
npm install -g nodemon
npm run dev
```

The API will run on **http://localhost:5000**

### 3. Frontend Setup

```bash
cd ../frontend
npm install
npm start
```

The app will open at **http://localhost:3000**

---

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login, returns JWT |
| GET | /api/auth/me | Get current user (auth required) |

### Tasks (all require `Authorization: Bearer <token>`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | Get all tasks (supports ?status=, ?priority=, ?search=) |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

---

## Deployment Notes

- For production, set `JWT_SECRET` to a long random string
- Use MongoDB Atlas for cloud database
- Frontend can be built with `npm run build` and served statically
- Set `REACT_APP_API_URL` in frontend `.env` to your deployed backend URL

---

Built as a technical assessment project. Clean architecture, protected routes, and full CRUD with JWT auth.
