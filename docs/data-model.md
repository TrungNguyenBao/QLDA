# Data Model

> **Project**: QLPM
> **Database Type**: Relational (PostgreSQL / SQLite)

---

## 1. ER Diagram Overview

```mermaid
erDiagram
    User ||--o{ ProjectMember : "belongs to"
    User ||--o{ Task : "assigned to"
    User ||--o{ Task : "created"
    
    Project ||--o{ ProjectMember : "has members"
    Project ||--o{ Task : "contains"
    Project ||--o{ Column : "has kanban columns"
    
    Column ||--o{ Task : "contains"
    
    User {
        int id PK
        string username
        string email
        string password_hash
        string full_name
        string role "ADMIN, USER"
        datetime created_at
    }

    Project {
        int id PK
        string name
        string description
        datetime start_date
        datetime end_date
        int owner_id FK
        string status "ACTIVE, ARCHIVED"
        datetime created_at
    }

    ProjectMember {
        int project_id PK, FK
        int user_id PK, FK
        string role "PM, MEMBER, VIEWER"
        datetime joined_at
    }

    Column {
        int id PK
        int project_id FK
        string name
        int position
        string type "TODO, DOING, DONE"
    }

    Task {
        int id PK
        int project_id FK
        int column_id FK "Optional, maps to status"
        string title
        string description
        string priority "LOW, MEDIUM, HIGH"
        datetime start_date
        datetime due_date
        float estimation_hours
        int assignee_id FK
        int reporter_id FK
        int parent_task_id FK "Self-referencing for Sub-tasks"
        datetime created_at
        datetime updated_at
    }
```

---

## 2. Table Specifications

### 2.1 Users
- **id**: Integer, Primary Key, Auto Increment
- **email**: String, Unique, Not Null
- **password_hash**: String, Not Null
- **full_name**: String
- **role**: Enum/String (ADMIN, USER) - System level role
- **avatar_url**: String (Optional)

### 2.2 Projects
- **id**: Integer, PK
- **name**: String, Not Null
- **owner_id**: Integer, FK -> Users.id
- ...

### 2.3 ProjectMembers
- **project_id**: FK -> Projects.id
- **user_id**: FK -> Users.id
- **role_in_project**: Enum (MANAGER, LEADER, MEMBER, VIEWER)
- *Composite PK (project_id, user_id)*

### 2.4 Columns (Kanban Setup)
- **id**: PK
- **project_id**: FK
- **name**: String (e.g., "To Do", "In Progress")
- **position**: Integer (0, 1, 2...) for ordering

### 2.5 Tasks
- **id**: PK
- **project_id**: FK
- **column_id**: FK -> Columns.id (Current status/stage)
- **title**: String
- **description**: Text
- **assignee_id**: FK -> Users.id
- **start_date**: DateTime
- **due_date**: DateTime
- **priority**: Enum (LOW, MEDIUM, HIGH)

---

## 3. Relationships & Constraints
- A Project has many Members. Members have specific roles in that project.
- A Project has many Tasks.
- A Task belongs to one Project and one Column (Status).
- Deleting a Project should Cascade delete Tasks and Member associations (or Soft Delete).
