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
- express-rate-limit

**Development Tools**
- Visual Studio Code
- Thunder Client
- MongoDB Atlas
- Git and GitHub
- Code0 VS Code Extension

## Project Structure

```text
DevTrack/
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
├── screenshots/
├── .gitignore
└── package.json
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/UTKARSH007d/DevTrack.git
cd DevTrack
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

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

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

## Application Workflow

1. A new user registers through the registration page.
2. The user logs in and receives a JWT authentication token.
3. The frontend attaches the token to requests sent to protected backend APIs.
4. The authenticated user can create and manage projects.
5. Tasks can be created under projects, assigned priorities, given due dates, and updated as work progresses.
6. The dashboard displays an overview of project and task progress.
7. When a project is deleted, its associated tasks are also deleted.

All project and task operations are restricted to the authenticated user's own resources.

## Application Screenshots

The following screenshots demonstrate the main features and workflows of DevTrack. Click on any screenshot to view it in full size.

### 1. User Authentication

<table>
<tr>
<td width="45%" align="center">
<a href="screenshots/register.png">
<img src="screenshots/register.png" alt="DevTrack Registration Page" width="100%">
</a>
</td>
<td width="55%">
**Registration Page**

Allows new users to create an account by entering their name, email address, and password.
</td>
</tr>
<tr>
<td width="45%" align="center">
<a href="screenshots/login.png">
<img src="screenshots/login.png" alt="DevTrack Login Page" width="100%">
</a>
</td>
<td width="55%">
**Login Page**

Allows registered users to securely log in and access their projects and tasks.
</td>
</tr>
</table>

### 2. Dashboard

<table>
<tr>
<td width="45%" align="center">
<a href="screenshots/dashboard.png">
<img src="screenshots/dashboard.png" alt="DevTrack Dashboard" width="100%">
</a>
</td>
<td width="55%">
**Dashboard Overview**

Provides a centralized view of projects and tasks, including project statistics, task counts, and overall progress.
</td>
</tr>
</table>

### 3. Project Management

<table>
<tr>
<td width="45%" align="center">
<a href="screenshots/project-management.png">
<img src="screenshots/project-management.png" alt="DevTrack Project Management" width="100%">
</a>
</td>
<td width="55%">
**Project Management**

Displays the user's projects and provides options to create, view, manage, and delete projects.
</td>
</tr>
<tr>
<td width="45%" align="center">
<a href="screenshots/project-edit.png">
<img src="screenshots/project-edit.png" alt="DevTrack Edit Project" width="100%">
</a>
</td>
<td width="55%">
**Edit Project**

Allows users to update existing project information.
</td>
</tr>
</table>

### 4. Task Management

<table>
<tr>
<td width="45%" align="center">
<a href="screenshots/task-management.png">
<img src="screenshots/task-management.png" alt="DevTrack Task Management" width="100%">
</a>
</td>
<td width="55%">
**Task Management**

Displays tasks and their details, including task status, priority, and due dates.
</td>
</tr>
<tr>
<td width="45%" align="center">
<a href="screenshots/task-create.png">
<img src="screenshots/task-create.png" alt="DevTrack Create Task" width="100%">
</a>
</td>
<td width="55%">
**Create Task**

Allows users to create tasks, associate them with projects, set priorities, and specify due dates.
</td>
</tr>
</table>

### 5. Project Deletion

<table>
<tr>
<td width="45%" align="center">
<a href="screenshots/delete-confirmation.png">
<img src="screenshots/delete-confirmation.png" alt="DevTrack Delete Confirmation" width="100%">
</a>
</td>
<td width="55%">
**Delete Confirmation**

Displays a confirmation before deleting a project. Deleting a project also removes its associated tasks.
</td>
</tr>
</table>

## Security and Validation

- Passwords are hashed using bcryptjs before being stored in the database.
- JWT tokens protect authenticated routes.
- Authentication middleware verifies tokens and identifies the logged-in user.
- Project and task operations are restricted to their respective owners.
- Backend validation prevents invalid project and task data.
- Unauthorized requests are rejected.
- JWT_SECRET is validated during server startup and must contain at least 32 characters.
- Authentication endpoints use express-rate-limit to restrict excessive registration and login attempts to 10 requests per IP within a 15-minute window.
- Environment variables are used to manage sensitive configuration.

## Testing and Validation

The following checks were performed during development:

- Tested user registration and login.
- Verified duplicate email and invalid login handling.
- Tested protected routes with missing, invalid, and valid JWT tokens.
- Verified that users cannot access another user's projects.
- Tested project and task creation, updating, and deletion.
- Verified that deleting a project also deletes its associated tasks.
- Checked that updated data persists after refreshing the application.
- Tested authentication rate limiting.
- Verified server startup validation for JWT_SECRET.
- Tested API responses and database operations.

## AI-Assisted Development – Code0

Code0 was used during development to assist with code understanding, implementation review, debugging, and security analysis. It helped me understand the existing codebase, identify potential improvements, and review important parts of the application. I independently verified the suggestions and tested the relevant functionality before considering the work complete.

### Activity 1: Architecture Understanding

**What Code0 helped with:**
- Analyzed the overall project structure and explained how the frontend, backend, models, controllers, middleware, and routes are organized.
- Helped understand the responsibilities of different components and how they interact with each other.
- Explained the flow of API requests between the React frontend and Express backend.

**What I independently verified:**
- Inspected the project folder structure.
- Traced frontend API requests to their corresponding backend routes and controllers.
- Checked how the backend communicates with MongoDB through Mongoose.

**Outcome:**

Developed a clearer understanding of the application's architecture, component responsibilities, and frontend-backend communication.

### Activity 2: User Model Review

**What Code0 helped with:**
- Reviewed the User model and explained its schema structure.
- Analyzed the validation rules for user information.
- Reviewed the password-hashing implementation using bcryptjs.
- Suggested areas where input validation and password security could be improved.

**What I independently verified:**
- Inspected the User model and its validation rules.
- Checked the password-hashing implementation.
- Verified that passwords are stored as hashed values rather than plain text.
- Tested user registration and checked the corresponding database record.

**Outcome:**

Improved my understanding of Mongoose schemas, data validation, password hashing, and secure user data storage.

### Activity 3: Authentication and Security Review

**What Code0 helped with:**
- Reviewed the complete authentication flow, including registration, login, password hashing, JWT generation, and token verification.
- Analyzed the authentication middleware and protected API routes.
- Identified potential security improvements, including JWT secret validation, login rate limiting, middleware error handling, and CORS restrictions.
- Helped analyze how user-specific resource access is implemented.

**What I independently verified:**
- Checked the User model and bcrypt password-hashing implementation.
- Tested successful registration and login.
- Verified that duplicate email addresses and invalid credentials are rejected.
- Tested protected routes with missing, invalid, and valid JWT tokens.
- Tested that one user cannot access another user's projects.
- Reviewed the JWT configuration finding and independently tested server startup validation with a missing and restored JWT_SECRET.
- Independently implemented and tested JWT secret startup validation.
- Independently implemented authentication rate limiting using express-rate-limit.
- Verified that the server rejects missing or weak JWT secrets.
- Tested the authentication rate limit and verified that normal login works after the cooldown.

**Outcome:**

The review helped identify security improvements in the authentication system. Based on the findings, I independently implemented JWT secret startup validation and authentication rate limiting and tested both to verify their expected behavior.

### Overall Learning from Code0

Using Code0 during development helped me:
- Understand unfamiliar parts of the codebase more efficiently.
- Review existing implementations and identify potential issues.
- Improve my understanding of authentication, database models, middleware, and API workflows.
- Use AI-generated suggestions as guidance while independently inspecting, implementing, and testing the actual code.

Code0 supported the development process, but implementation decisions and functional verification were performed independently.

## Known Limitations

- Password reset and email verification are not currently implemented.
- Team collaboration and multi-user project sharing are not supported.
- The application is currently configured for local development and has not been deployed to a production hosting environment.
- Advanced features such as notifications, reminders, and project analytics are not included.

These features may be considered for future improvements.

## Author

Developed as a full-stack development project using the MERN stack.