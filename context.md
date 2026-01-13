# 📋 PROJECT CONTEXT

> 🔄 **File duy trì trạng thái dự án qua các phiên làm việc**
> 
> ⚠️ **QUAN TRỌNG**: AI Agent PHẢI đọc file này đầu tiên khi bắt đầu session mới
>
> 📅 **Last Updated**: 2026-01-13 16:16

---

## 🎯 Dự Án

**Tên**: QLPM - Project Management System
**Mô tả**: Phần mềm quản lý dự án bao gồm Project, Task, Kanban, Gantt, Dashboard, User & Role.
**Trạng thái**: EXECUTING

---

## 📌 CURRENT STATE (AI đọc phần này để biết đang ở đâu)

### Phase: `EXECUTING`

<!--
PHASE VALUES:
- NOT_STARTED  : Chưa bắt đầu dự án
- DISCOVERY    : Đang phân tích và tạo BA docs
- PLANNING     : Đang lên kế hoạch kỹ thuật
- EXECUTING    : Đang implement
- PAUSED       : Tạm dừng (có thể có issue)
- COMPLETED    : Hoàn thành
-->

### Current Task: `Setup & Infrastructure (Phase 1)`

### What Was Done Last Session:
```
1. Hoàn thành Phase 1: Planning
2. User approved Technical Plan & Task Queue
```

### What To Do Next:
```
1. Init Git & Project Structure (client/server)
2. Setup Backend: Express, TS, Prisma
3. Setup Frontend: Vite, React, Tailwind, Shadcn
```

---

## 📊 PROGRESS SUMMARY

| Metric | Value |
|--------|-------|
| Total Tasks | 20 |
| Completed | 0 |
| In Progress | 1 |
| Remaining | 19 |
| Progress | 0% |

### 🧪 Test Cases Status

| Category | Total | Passed | Failed |
|----------|-------|--------|--------|
| Functional | 0 | 0 | 0 |
| UI/UX | 0 | 0 | 0 |
| API | 0 | 0 | 0 |
| Security | 0 | 0 | 0 |

### 🎯 3 Tiêu Chí Chất Lượng

| Tiêu Chí | Status |
|----------|--------|
| ✅ Đúng đủ yêu cầu | ⬜ Chưa verify |
| 🎨 Giao diện đẹp, dễ dùng | ⬜ Chưa verify |
| 🔒 Bảo mật code tốt | ⬜ Chưa verify |

---

## 📁 BA Specifications (Phase 0)

| Document | Vai trò | Trạng thái | Notes |
|----------|---------|------------|-------|
| `docs/prd.md` | BA | 📝 Đang viết | Product Requirements |
| `docs/user-stories.md` | BA | ⏳ Chưa tạo | User Stories + AC |
| `docs/data-model.md` | Tech Lead | ⏳ Chưa tạo | Database Design |
| `docs/ui-specs.md` | Tech Lead | ⏳ Chưa tạo | UI Specifications |
| `docs/api-specs.md` | Tech Lead | ⏳ Chưa tạo | API Specifications |
| `docs/test-cases.md` | Tester Lead | ⏳ Chưa tạo | Test Cases |

---

## 🏗️ Kiến Trúc

```
[Sẽ được điền khi planning - Phase 1]
```

---

## 📁 Project Files

| File | Mục đích | Trạng thái |
|------|----------|------------|
| `project-plan.md` | Kế hoạch kỹ thuật | ⏳ Chưa tạo |
| `task-queue.md` | Danh sách tasks | ⏳ Chưa tạo |
| `src/` | Source code | ⏳ Chưa tạo |

---

## ⚠️ BLOCKERS & ISSUES

```
[Không có issues]
```

---

## 📝 SESSION LOG

| # | Timestamp | Phase | Action | Result |
|---|-----------|-------|--------|--------|
| 1 | 2026-01-13 16:00 | DISCOVERY | Init Project | Updated Context |

---

## 🔄 RESTART INSTRUCTIONS

Khi bắt đầu session mới, AI Agent nên:

1. **Đọc file này** (`context.md`) để hiểu trạng thái hiện tại
2. **Đọc `docs/*`** (nếu có) để hiểu specifications
3. **Đọc `task-queue.md`** (nếu có) để biết task tiếp theo
4. **Báo user**: "Tôi đã đọc context. [Tóm tắt trạng thái]. Tiếp tục không?"
5. **Làm 1 task** rồi cập nhật lại file này

---

> 🔄 *File này được cập nhật sau MỖI task hoàn thành*
