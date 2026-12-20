# Northstar Board

A responsive, frontend-only project management board built to practice Bootstrap layouts and accessible drag-and-drop interactions. Move work through Backlog, In progress, In review, and Done, then refresh the page to see the saved board again.

## Features

- Four workflow columns with task counts and sample project tasks
- Drag tasks between columns using the visible drag handle
- Add and edit tasks with title, description, status, priority, assignee, due date, and labels
- Search tasks by title, description, or label
- Filter by priority and assignee
- Summary cards for total, active, overdue, and completed work
- Confirm before deleting a task
- Save task changes in browser `localStorage`
- Responsive navigation and horizontally scrollable board columns on smaller screens
- Bootstrap Icons and keyboard-friendly controls

## Demo behavior

This project has no server, account system, or cloud sync. The included task content is sample data. Changes are stored only in the current browser, so they do not appear on another device or browser profile. Clearing site data also clears the saved board.

## Technology

- React and Vite
- Bootstrap 5 and Bootstrap Icons
- dnd-kit React adapter for drag-and-drop
- Browser `localStorage` for local persistence

## Run locally

```bash
npm install
npm run dev
```

The development server prints the local address in the terminal. To run the project checks:

```bash
npm run lint
npm run build
```

## Screenshots

| Board view | Task form |
| --- | --- |
| ![Kanban board with four workflow columns](docs/screenshots/board.png) | ![Task creation form](docs/screenshots/task-modal.png) |

| Filtered board | Task moved between columns |
| --- | --- |
| ![Board filtered by task details](docs/screenshots/filtered-board.png) | ![Board after moving a task](docs/screenshots/moved-task.png) |

| Delete confirmation | Mobile layout |
| --- | --- |
| ![Task deletion confirmation](docs/screenshots/delete-confirmation.png) | ![Responsive board on a mobile screen](docs/screenshots/mobile.png) |

## Project files

```text
src/
  components/    Bootstrap-based navigation, board, task cards, and dialogs
  data/          Workspace labels and sample task content
  hooks/         Task persistence and drag-and-drop behavior
  App.jsx        Page composition and interaction state
```

## Source

[Browse this project in the Bootstrap projects repository](https://github.com/a2rp/bootstrap-projects/tree/main/projects/11-bootstrap-project-management-kanban-board)

## Deployment

[Open Northstar Board](https://11-bootstrap-project-management-kan.vercel.app/)
