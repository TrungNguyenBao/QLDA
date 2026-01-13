# QLPM - Project Management System

A modern, full-stack project management application built with React, TypeScript, Node.js, and Prisma.

## 🚀 Features

- **Authentication**: JWT-based user authentication
- **Dashboard**: Overview with statistics and recent projects
- **Project Management**: Create and manage projects
- **Kanban Board**: Drag-and-drop task management
- **Task Details**: Edit tasks with priority levels
- **Modern UI**: Built with Shadcn/UI and Tailwind CSS

## 🛠️ Tech Stack

### Frontend
- React 18 + TypeScript
- Vite
- Tailwind CSS
- Shadcn/UI
- Zustand (State Management)
- React Router
- @hello-pangea/dnd (Drag & Drop)

### Backend
- Node.js + Express
- TypeScript
- Prisma ORM
- SQLite Database
- JWT Authentication

## 📦 Installation

### Prerequisites
- Node.js 18+
- npm or yarn

### Setup

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd QLPM
```

2. **Install dependencies**
```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

3. **Setup database**
```bash
cd server
npx prisma migrate dev --name init
npx prisma generate
npm run seed
```

4. **Configure environment**

Create `server/.env`:
```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-secret-key-here"
PORT=3000
```

## 🏃 Running the Application

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```
Server runs on: `http://localhost:3000`

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```
Client runs on: `http://localhost:5176`

## 📁 Project Structure

```
QLPM/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/ui/  # Shadcn UI components
│   │   ├── features/       # Feature modules
│   │   ├── layout/         # Layout components
│   │   └── lib/            # Utilities
│   └── package.json
│
└── server/                 # Backend Node.js application
    ├── src/
    │   ├── controllers/    # Route handlers
    │   ├── middleware/     # Auth middleware
    │   └── routes/         # API routes
    ├── prisma/
    │   ├── schema.prisma   # Database schema
    │   └── seed.ts         # Seed data
    └── package.json
```

## 🔑 Default Credentials

After running the seed script, you can login with:
- **Email**: `admin@qlpm.com`
- **Password**: Use the register page to create a new account

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Projects
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create project
- `GET /api/projects/:id` - Get project details

### Tasks
- `GET /api/tasks?projectId=X` - Get project tasks
- `POST /api/tasks` - Create task
- `PATCH /api/tasks/:id` - Update task

## 🎯 Features Implemented

- ✅ User Authentication (Register/Login)
- ✅ Dashboard with Statistics
- ✅ Project CRUD Operations
- ✅ Kanban Board with Drag & Drop
- ✅ Task Management
- ✅ Responsive Design

## 📄 License

MIT

## 👤 Author

Your Name
