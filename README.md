# DevTrack – Project & Task Management System

DevTrack is a full-stack project and task management application built using the MERN stack. It allows users to manage projects, organize tasks, track progress, and monitor their work through a centralized dashboard.

## Features

- **User Authentication:** Secure registration and login using bcrypt password hashing and JWT authentication.
- **Dashboard:** Overview of projects, total tasks, completed tasks, and pending tasks.
- **Project Management:** Create, view, update, and delete projects.
- **Task Management:** Create, view, update, and delete tasks.
- **Task Priorities:** Organize tasks by Low, Medium, and High priority.
- **Task Status:** Track tasks as Todo, In Progress, or Completed.
- **Due Dates:** Assign due dates to tasks.
- **User Data Isolation:** Users can access only their own projects and tasks.
- **Cascade Deletion:** Deleting a project also deletes its associated tasks.

## Tech Stack

**Frontend**
- React.js
- Vite
- React Router DOM
- Axios
- CSS
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

**Development Tools**
- Visual Studio Code
- Thunder Client
- MongoDB Atlas
- Git and GitHub
- Code0 VS Code Extension

## Project Structure

```text
Devtrack/
├── client/
│   └── src/
│       ├── api/
│       ├── components/
│       ├── pages/
│       └── App.jsx
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routers/
│   └── server.js
│
├── .gitignore
└── package.json
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/UTKARSH007d/DevTrack.git
cd Devtrack
```

### 2. Install dependencies

```bash
npm install
cd client
npm install
cd ../server
npm install
cd ..
```

### 3. Configure environment variables

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Use your own MongoDB connection string and a secure JWT secret. Never commit environment files or credentials to GitHub.

### 4. Run the application

From the root directory:

```bash
npm run dev
```

Frontend: http://localhost:5173

Backend: http://localhost:5000

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login a user |
| GET | `/api/auth/me` | Get authenticated user |

### Projects

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/projects` | Create project |
| GET | `/api/projects` | Get user's projects |
| GET | `/api/projects/:id` | Get project by ID |
| PUT | `/api/projects/:id` | Update project |
| DELETE | `/api/projects/:id` | Delete project |

### Tasks

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks` | Get user's tasks |
| GET | `/api/tasks/:id` | Get task by ID |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

Protected endpoints require a valid JWT Bearer token.

## Security and Validation

- Passwords are hashed using bcrypt before being stored.
- JWT tokens protect authenticated routes.
- Project and task operations are restricted to their owners.
- Backend validation prevents invalid project and task data.
- Unauthorized requests are rejected.
- JWT_SECRET is validated during server startup to ensure it is configured and sufficiently long.
- JWT_SECRET is validated during server startup to ensure it is configured and contains at least 32 characters.
- Authentication endpoints use express-rate-limit to restrict excessive registration and login attempts to 10 requests per IP within a 15-minute window.
## AI-Assisted Development – Code0

Code0 was used during development to assist with code understanding and review.

Activities performed:

1. **Architecture Understanding:** Used Code0 to analyze the project structure and understand how the frontend, backend, models, controllers, and routes are organized. Independently verified the file structure.
2. **User Model Review:** Used Code0 to review the User model and its validation and password-hashing implementation. Independently checked the implementation.
### Activity 3: Authentication and Security Review

**What Code0 helped with:**
- Reviewed the complete authentication flow, including registration, login, password hashing, JWT generation, and token verification.
- Identified potential security improvements, including JWT secret validation, login rate limiting, middleware error handling, and CORS restrictions.
- Confirmed the implementation of bcrypt password hashing, protected routes, and user-specific resource access.

**What I independently verified:**
- Checked the User model and bcrypt password-hashing implementation.
- Tested successful registration and login.
- Verified that duplicate email addresses and invalid credentials are rejected.
- Tested protected routes with missing, invalid, and valid JWT tokens.
- Tested that one user cannot access another user's projects.

**Outcome:**
The review confirmed that the authentication flow is suitable for the MVP. It also provided a list of security improvements to consider before production deployment.

Additional Code0 activities and their outcomes will be documented as development progresses.

- Reviewed the JWT configuration finding and independently tested startup validation with a missing and restored JWT_SECRET.
- Independently implemented and tested JWT secret startup validation and authentication rate limiting.
- Verified that the server rejects missing or weak JWT secrets and that normal login works after the rate-limit cooldown.
## Future Improvements

- Team collaboration and shared projects.
- Task comments and attachments.
- Notifications and reminders.
- Advanced project analytics.

## Author

Developed as a full-stack development project using the MERN stack.

## Application Screenshots

### Login Page
![DevTrack Login](screenshots/login.png)

### Dashboard
![DevTrack Dashboard](screenshots/dashboard.png)

### Project Management
![Project Management](screenshots/project-management.png)

### Task Management
![Task Management](screenshots/task-management.png)
