# User Stories

> **Project**: QLPM
> **Status**: DRAFT

---

## 1. Authentication & User Management

| ID | As a | I want to | So that | Acceptance Criteria |
|----|------|-----------|---------|---------------------|
| US-01 | Guest | Login into the system | I can access my projects | - Login with Email/Password<br>- Error message if failed<br>- Redirect to Dashboard on success |
| US-02 | Admin | Create new users | New employees can access the system | - Form inputs: Name, Email, Role<br>- Password auto-generated or set manually |
| US-03 | Admin | Assign roles to users | I can control access permissions | - Roles: Admin, PM, Member, Viewer |
| US-04 | User | Update my profile | My information is correct | - Change Name, Avatar, Password |

## 2. Project Management

| ID | As a | I want to | So that | Acceptance Criteria |
|----|------|-----------|---------|---------------------|
| US-05 | PM | Create a new project | I can manage work for a new initiative | - Inputs: Name, Desc, Start/End Date<br>- Project created successfully |
| US-06 | PM | Add members to project | They can collaborate | - Select users from list<br>- Assign roles within project (optional) |
| US-07 | User | View list of my projects | I know what I'm involved in | - List displays active projects<br>- Search/Filter capability |

## 3. Task Management (Kanban/List)

| ID | As a | I want to | So that | Acceptance Criteria |
|----|------|-----------|---------|---------------------|
| US-08 | Member | Create a task | I can track a piece of work | - Attributes: Title, Desc, Priority, Due Date |
| US-09 | Member | View tasks on Kanban Board | I can visualize workflow | - Columns: Todo, In Progress, Review, Done<br>- Cards show key info |
| US-10 | Member | Drag and drop tasks | I can update status quickly | - Drag card from one column to another updates status |
| US-11 | Member | Filter tasks by assignee | I can see what I need to do | - Filter works on Board and List view |

## 4. Planning (Gantt)

| ID | As a | I want to | So that | Acceptance Criteria |
|----|------|-----------|---------|---------------------|
| US-12 | PM | View project timeline (Gantt) | I can see the schedule overview | - Bars represent tasks<br>- X-axis is time |
| US-13 | PM | Adjust task dates on Gantt | I can replan easily | - Drag bar ends to resize duration<br>- Drag bar to move dates |

## 5. Dashboard

| ID | As a | I want to | So that | Acceptance Criteria |
|----|------|-----------|---------|---------------------|
| US-14 | PM | See project statistics | I can monitor health | - Pie chart of Task Status<br>- Bar chart of Member workload |
| US-15 | User | See my upcoming deadlines | I don't miss work | - List of tasks assigned to me due soon |
