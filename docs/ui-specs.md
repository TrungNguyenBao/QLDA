# UI Specifications

> **Project**: QLPM
> **Style**: Clean, Professional, Dashboard-style
> **Framework**: Tailwind CSS + Shadcn/UI

---

## 1. General Layout

### 1.1 App Shell
- **Sidebar (Left, Fixed)**:
  - Logo (Top Left)
  - Navigation Menu: Dashboard, Projects, My Tasks, Users (Admin only), Settings.
  - User Profile Snippet (Bottom Left) - Click to logout/profile.
- **Top Bar (Header)**:
  - Breadcrumbs (e.g., Projects > Project A > Kanban)
  - Global Search Input
  - Notifications Icon
  - Theme Toggle (Dark/Light)

### 1.2 Color Palette (Draft)
- **Primary**: Blue/Indigo (Profession, Trust)
- **Background**: White / Slate-50 (Light), Slate-900 (Dark)
- **Status Colors**:
  - Success (Done): Green-500
  - Warning (Review): Yellow-500
  - Info (In Progress): Blue-500
  - Neutral (Todo): Gray-500
  - Danger (Overdue): Red-500

---

## 2. Key Screens

### 2.1 Dashboard
- **Layout**: Grid 4 columns for metrics, followed by 2 columns for charts.
- **Metric Cards**:
  1. Activce Projects
  2. Pending Tasks
  3. Overdue Tasks
  4. Team Members
- **Charts**:
  - Task Status Distribution (Pie)
  - Tasks Completed per Day (Bar)

### 2.2 Project Board (Kanban)
- **Header**: Project Name, View Switcher (Kanban | Gantt | List | Settings), Filter Bar (Member, Date).
- **Body**: Horizontal scrollable area containing Columns.
- **Column**: Header (Name + Count), Body (Vertical list of cards), Footer (Add Task button).
- **Card**:
  - Top: Labels/Tags
  - Middle: Task Title
  - Bottom: Avatar (Assignee), Priority Icon, Due Date (Red if overdue).

### 2.3 Project Gantt View
- **Toolbar**: Zoom In/Out, Today button.
- **Main Area**: Split pane. Left: Task List tree. Right: Time bars.

### 2.4 Task Detail (Modal/Drawer)
- **Title**: Editable large text.
- **Meta**: Status Dropdown, Priority Dropdown, Assignee Selector, Dates.
- **Description**: Rich Text Editor (Markdown support).
- **Sub-items**: Checkbox list.
- **Activity/Comments**: List of history and comments at bottom.

---

## 3. Responsive Behavior
- **Mobile**: Sidebar becomes Hamburger menu (Drawer).
- **Kanban**: Stack columns vertically or keep horizontal scroll? Preference: Horizontal scroll but snap to column.
- **Gantt**: Hide on mobile or show simplified list view alternative.
