# App Development Project

A full-stack web application with a React frontend and Node.js/Express backend, featuring user authentication and project management capabilities.

## Project Structure

```
├── client/               # React frontend (Vite)
│   ├── src/
│   │   ├── pages/       # React page components (Dashboard, Login, Project, Signup)
│   │   ├── services/    # API service layer
│   │   ├── App.jsx      # Main app component
│   │   └── main.jsx     # Entry point
│   ├── package.json
│   └── vite.config.js
│
└── server/              # Node.js/Express backend
    ├── src/
    │   ├── controllers/ # Route handlers (authController, projectController, taskController)
    │   ├── models/      # Database models (User, Project, Task)
    │   ├── routes/      # API routes
    │   ├── middleware/  # Custom middleware (authMiddleware)
    │   ├── config/      # Configuration files (db.js)
    │   ├── app.js       # Express app setup
    │   └── server.js    # Server entry point
    ├── package.json
    └── server.js
```

## Tech Stack

### Frontend
- **React** 19.2.5
- **Vite** 8.0.10 (build tool)
- **React Router DOM** 7.14.2 (routing)
- **Axios** 1.15.2 (HTTP client)
- **ESLint** 10.2.1 (linting)

### Backend
- **Node.js** with Express 5.2.1
- **MongoDB** with Mongoose 9.6.1 (database)
- **JWT** 9.0.3 (authentication)
- **bcryptjs** 3.0.3 (password hashing)
- **CORS** 2.8.6 (cross-origin requests)
- **Nodemon** 3.1.14 (development auto-reload)
- **dotenv** 17.4.2 (environment variables)

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local or cloud instance)

### Frontend Setup
```bash
cd client
npm install
```

### Backend Setup
```bash
cd server
npm install
```

## Running the Application

### Start Backend (Development)
```bash
cd server
npm run dev
```
Backend runs on `http://localhost:5000` (or configured port)

### Start Frontend (Development)
```bash
cd client
npm run dev
```
Frontend runs on `http://localhost:5173`

### Production Build
**Frontend:**
```bash
cd client
npm run build
npm run preview
```

**Backend:**
```bash
cd server
npm start
```

## Available Scripts

### Frontend (client)
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend (server)
- `npm run dev` - Start development server with auto-reload
- `npm start` - Start production server

## Features

- **Authentication** - User login and signup with JWT
- **Project Management** - Create, read, update, and delete projects
- **Task Management** - Manage tasks within projects
- **Dashboard** - View project and task overview
- **Responsive UI** - Built with React and modern CSS

## API Endpoints

### Authentication Routes (`/auth`)
- `POST /auth/signup` - User registration
- `POST /auth/login` - User login

### Project Routes (`/projects`)
- `GET /projects` - Get all projects
- `POST /projects` - Create new project
- `GET /projects/:id` - Get specific project
- `PUT /projects/:id` - Update project
- `DELETE /projects/:id` - Delete project

### Task Routes (`/tasks`)
- `GET /tasks` - Get all tasks
- `POST /tasks` - Create new task
- `GET /tasks/:id` - Get specific task
- `PUT /tasks/:id` - Update task
- `DELETE /tasks/:id` - Delete task

## Environment Configuration

### Backend (.env)
Create a `.env` file in the `server` directory:
```
MONGO_URL=mongodb://localhost:27017/team_task_manager
JWT_SECRET=your_super_secret_jwt_key_here
PORT=8080
NODE_ENV=development
```

### Frontend (.env)
Create a `.env` file in the `client` directory:
```
VITE_API_URL=http://localhost:8080/api
```

## Deployment

### Railway Deployment

#### Backend Deployment
1. Go to [Railway.app](https://railway.app) and create an account
2. Click "New Project" → "Deploy from GitHub repo"
3. Connect your GitHub account and select this repository
4. Railway will automatically detect the backend (server folder)
5. In Railway dashboard, go to your backend service → Variables
6. Add these environment variables:
   - `MONGO_URL` - Your MongoDB connection string (use Railway's MongoDB plugin or external MongoDB)
   - `JWT_SECRET` - A secure random string for JWT signing
   - `NODE_ENV` - Set to `production`

#### Frontend Deployment
1. In Railway, add another service to the same project
2. Select "Deploy from GitHub repo" again
3. Choose the same repository
4. Railway will detect the client folder
5. In Railway dashboard, go to your frontend service → Variables
6. Add this environment variable:
   - `VITE_API_URL` - Your backend Railway URL + `/api` (e.g., `https://your-backend-url.railway.app/api`)

#### MongoDB Setup
- Use Railway's built-in MongoDB plugin, or
- Use a cloud MongoDB service like MongoDB Atlas
- Update the `MONGO_URL` in your backend environment variables

### Vercel Deployment (Alternative)

For Vercel deployment, you may need to:
1. Deploy backend to Railway (as above)
2. Deploy frontend to Vercel with the correct API URL
3. Update `VITE_API_URL` to point to your Railway backend

## Development

### Code Structure Best Practices
- Controllers handle business logic and route requests
- Models define database schemas
- Routes manage API endpoints
- Middleware handles cross-cutting concerns
- Services provide reusable API logic

### Debugging
- Use browser DevTools for frontend debugging
- Use Node.js debugger or IDE debugger for backend
- Check console logs in both frontend and backend

## Troubleshooting

### Port Already in Use
If port 5000 or 5173 is already in use:
- Kill the process using the port
- Or configure a different port in `.env` or config files

### Database Connection Issues
- Ensure MongoDB is running
- Verify MONGODB_URI in `.env`
- Check network connectivity

### CORS Issues
- Ensure CORS is properly configured in `server/src/app.js`
- Verify frontend URL is whitelisted

## License

MIT

---

For more information, refer to the individual README files in `client/` and `server/` directories.


Author
Sanjeev Sharma

