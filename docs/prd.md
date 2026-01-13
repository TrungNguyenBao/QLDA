# Product Requirements Document (PRD)

> **Project**: QLPM - Project Management System
> **Version**: 1.0.0
> **Status**: DRAFT
> **Last Updated**: 2026-01-13

---

## 1. Introduction

### 1.1 Purpose
Xây dựng hệ thống quản lý dự án (Project Management System) giúp các đội nhóm lập kế hoạch, theo dõi tiến độ và quản lý công việc hiệu quả thông qua các công cụ trực quan như Kanban, Gantt Chart và Dashboard.

### 1.2 Scope
Hệ thống bao gồm các module chính:
- Quản lý Dự án (Project)
- Quản lý Công việc (Task)
- Bảng Kanban (Kanban Board)
- Biểu đồ Gantt (Gantt Chart)
- Dashboard báo cáo
- Quản lý Người dùng & Phân quyền (User & Role)

---

## 2. User Personas

| Role | Description | Key Needs |
|------|-------------|-----------|
| **Admin** | Quản trị viên hệ thống | Quản lý user, role, cấu hình hệ thống, xem báo cáo tổng quan. |
| **Project Manager (PM)** | Quản lý dự án | Tạo dự án, lập kế hoạch (Gantt), giao việc (Assign), theo dõi tiến độ (Dashboard/Kanban). |
| **Team Member** | Thành viên dự án | Xem task được giao, cập nhật trạng thái (Kanban), báo cáo tiến độ. |
| **Viewer** | Người xem (Khách hàng/Sếp) | Chỉ xem dashboard và tiến độ, không chỉnh sửa. |

---

## 3. Classifications & Core Features

### 3.1 Project Management
- **Create/Edit/Delete Project**: Tạo mới dự án với các thông tin: Tên, Mô tả, Ngày bắt đầu, Deadline, PM phụ trách, Team members.
- **Project List**: Xem danh sách dự án (Grid/List view) với bộ lọc theo trạng thái.
- **Project Detail**: Trang chi tiết dự án tổng hợp các thông tin và shortcut đến các view khác.

### 3.2 Task Management
- **CRUD Task**: Tạo, sửa, xóa task.
- **Task Attributes**: Tên, Mô tả, Assignee, Priority (High/Medium/Low), Status (Todo/In Progress/Done), Start Date, Due Date, Estimation.
- **Sub-tasks**: (Optional - Phase 2) Chia nhỏ công việc.
- **Comments/Attachments**: (Optional - Phase 2) Thảo luận trong task.

### 3.3 Kanban Board
- **Drag & Drop**: Kéo thả task giữa các cột trạng thái (Todo -> In Progress -> Review -> Done).
- **Swimlanes**: (Optional) Nhóm theo Assignee hoặc Priority.
- **Filters**: Lọc task theo Member, Label, Priority trên board.

### 3.4 Gantt Chart
- **Timeline View**: Hiển thị task trên trục thời gian.
- **Dependencies**: (Optional - Phase 2) Liên kết các task (FS, SS, FF, SF).
- **Auto-schedule**: (Optional) Tự động điều chỉnh lịch khi task phụ thuộc thay đổi.

### 3.5 Dashboard
- **Overview Stats**: Tổng số task, task hoàn thành, task trễ hạn.
- **Progress Charts**: Biểu đồ tròn/cột thể hiện trạng thái task và workload của thành viên.
- **Activity Stream**: Nhật ký hoạt động gần đây.

### 3.6 User & Role Management
- **User Management**: Thêm/Sửa/Xóa user, Reset password.
- **Role-based Access Control (RBAC)**: Định nghĩa quyền hạn cho từng Role (Admin, PM, Member).

---

## 4. Non-Functional Requirements

- **Performance**: Tải trang < 2s, thao tác kéo thả mượt mà.
- **Security**: Authentication (JWT), Authorization (RBAC), Password Hashing.
- **UI/UX**: Giao diện hiện đại, responsive (Desktop first), Dark/Light mode hỗ trợ.
- **Scalability**: Thiết kế database chuẩn hóa để dễ mở rộng.

---

## 5. Technology Stack

### Frontend
- **Framework**: React 18+ (Vite)
- **Language**: TypeScript
- **Styling**: Tailwind CSS, Shadcn/UI (Components)
- **State Management**: Zustand / TanStack Query
- **Drag & Drop**: dnd-kit hoặc react-beautiful-dnd
- **Gantt Lib**: gantt-task-react (hoặc similar open source lib)

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js or NestJS
- **Language**: TypeScript
- **Database**: PostgreSQL (Production) / SQLite (Dev)
- **ORM**: Prisma IO or Drizzle ORM

---

## 6. Constraints & Assumptions
- Scope MVP tập trung vào core features trước.
- Chưa tích hợp Real-time socket (dùng polling cho MVP nếu cần).
