# 📋 Project Implementation Plan

> **Project**: QLPM - Project Management System
> **Status**: DRAFT
> **Last Updated**: 2026-01-13

---

## 1. Goal Description
Xây dựng một hệ thống quản lý dự án (Project Management System) hiện đại, tập trung vào trải nghiệm người dùng với các công cụ trực quan như Kanban, Gantt Chart và Dashboard. Hệ thống sẽ sử dụng React (Vite) cho Frontend và Node.js (Express) + PostgreSQL cho Backend.

---

## 2. Technical Stack & Architecture

### Frontend (Client)
- **Framework**: React 18 (Vite)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Shadcn/UI (Radix Primitives) + Lucide Icons
- **State**: Zustand (Global Store) + TanStack Query (Server State)
- **Routing**: React Router DOM v6
- **Forms**: React Hook Form + Zod
- **Special Libs**: 
    - `@hello-pangea/dnd` (Clean Kanban Drag & Drop)
    - `gantt-task-react` (Gantt Chart)
    - `recharts` (Charts)

### Backend (Server)
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL (Production) / SQLite (Dev MVP)
- **ORM**: Prisma IO
- **Auth**: JWT (Access + Refresh Token)
- **Validation**: Zod (Shared with FE if monorepo, otherwise duplicated)

---

## 3. Implementation Phases

### Phase 1: Project Setup & Infrastructure (Estimated: 2h)
- [ ] Initialize Git Repo.
- [ ] Setup Monorepo structure (optional) or separate `client` and `server` folders.
- [ ] **Server**: Init Express, TS, Nodemon, Prisma.
- [ ] **Client**: Init Vite, Tailwind, Shadcn/UI.
- [ ] Setup Basic ESLint/Prettier.

### Phase 2: Database & Backend Core (Estimated: 4h)
- [ ] Define Prisma Schema (User, Project, Column, Task, Member).
- [ ] Run Migrations.
- [ ] Implement Auth Module (Register, Login, Me, Middleware).
- [ ] Implement CRUD Projects API.
- [ ] Implement CRUD Tasks API.
- [ ] Implement CRUD Users API.

### Phase 3: Frontend Foundation & Auth (Estimated: 4h)
- [ ] Setup Layouts (AuthLayout, DashboardLayout with Sidebar/Header).
- [ ] Implement Login / Register Pages.
- [ ] Implement Protected Route logic.
- [ ] Setup Global State (Auth Store).
- [ ] Connect Auth API.

### Phase 4: Core Features Implementation (Estimated: 12h)
- [ ] **Dashboard**: Overview Stats & Charts.
- [ ] **Project List**: Grid/List view, Create Project Modal.
- [ ] **Kanban Board**:
    - [ ] Render Columns & Tasks.
    - [ ] Implement Drag & Drop (update status API).
    - [ ] Task Detail Modal (View/Edit).
- [ ] **Gantt Chart**:
    - [ ] Integrate library.
    - [ ] Transform data to Gantt format.
    - [ ] Handle interactions (optional resize/move).
- [ ] **User Management**: Admin view.

### Phase 5: Polish & UI/UX Refinements (Estimated: 4h)
- [ ] Add Loading States (Skeleton loaders).
- [ ] Add Toasts/Notifications (Success/Error feedback).
- [ ] Verify Responsive Design (Mobile checks).
- [ ] Final Bug Fixes.

---

## 4. Verification Plan

### Automated Tests
- **Backend**: Jest/Supertest for Auth & CRUD APIs.
- **Frontend**: Vitest (Unit test utils) - *MVP might skip heavy FE testing in favor of manual*.

### Manual Verification
- **Auth Flow**: Login, Logout, Token Expiry.
- **Kanban**: Drag task A from Todo to Done -> Refresh -> Persist.
- **Gantt**: Ensure tasks align with dates.
- **Permissions**: Member cannot delete Project.

---

## 5. File Structure (Proposed)

```
/qlpm
  /server
    /src
      /controllers
      /routes
      /middleware
      /prisma
      app.ts
  /client
    /src
      /components
        /ui (Shadcn)
        /common
      /features
        /auth
        /projects
        /tasks
      /hooks
      /lib
      App.tsx
```
