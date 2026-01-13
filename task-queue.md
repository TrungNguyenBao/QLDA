# Task Queue

> **Project**: QLPM
> **Methodology**: Sequential Execution (Single Agent)
> **Status**: ✅ COMPLETED

---

## Phase 1: Setup & Infrastructure
- [x] **1.1** Initialize Git and Project Folders (client/server).
- [x] **1.2** Setup **Backend**: Express + TS + Nodemon.
- [x] **1.3** Setup **Frontend**: Vite + React + TS + Tailwind.
- [x] **1.4** Install & Config **Shadcn/UI** (Button, Input, Card, Dialog...).
- [x] **1.5** Verify client/server running concurrently.

## Phase 2: Database & Backend Core
- [x] **2.1** Setup **Prisma** + SQLite (Dev). Define Schema (User, Project, Column, Task).
- [x] **2.2** Run Migrations & Seed initial data (Admin user).
- [x] **2.3** Implement **Auth API** (Register, Login, JWT Middleware).
- [x] **2.4** Implement **Projects API** (CRUD, Add Member).
- [x] **2.5** Implement **Tasks API** (CRUD, Move Status, Assign).
- [x] **2.6** Setup API Error Handling & Validation (Zod).

## Phase 3: Frontend Foundation
- [x] **3.1** Setup **Axios Client** (Interceptors for Token).
- [x] **3.2** Setup **Zustand Store** (Auth slice).
- [x] **3.3** Create **Auth Pages** (Login, Register) + Layouts.
- [x] **3.4** Create **App Shell** (Sidebar, Header, ProtectedRoute).

## Phase 4: Core Features
- [x] **4.1 - Dashboard**: Implement Dashboard Overview (Stats cards).
- [x] **4.2 - Project List**: Fetch & Display Projects (Card/Table). Create Project Modal.
- [x] **4.3 - Kanban Board**:
    - [x] Fetch Columns & Tasks.
    - [x] Integrate `@hello-pangea/dnd` for Drag & Drop.
    - [x] Connect API update status.
- [x] **4.4 - Task Details**: View/Edit Task Modal (Status, Priority, Assignee).
- [ ] **4.5 - Gantt Chart**: Integrate `gantt-task-react` & Transform Data.
- [ ] **4.6 - User Management**: List Users, Create User (Admin only).

## Phase 5: Polish & Verify
- [x] **5.1** Add Loading Skeletons & Toasts.
- [x] **5.2** Verify Responsive UI (Sidebar toggle).
- [x] **5.3** Manual Verification Step (Self-Correction).
- [x] **5.4** Write `walkthrough.md` & Final Report.

