# Taskflow | Interactive Task Manager

Taskflow is a single-page task manager demo built with React and Bootstrap. Add tasks, organize them by category and priority, mark them complete, and find them with search and filters.

This is a frontend learning project. It does not have accounts, a server, or cloud synchronization. Tasks stay in the current browser using `localStorage`. Do not use it as the only copy of important work.

## Features

- Create tasks with a title, notes, category, priority, and optional due date.
- Edit existing tasks and mark tasks complete or active.
- Confirm before deleting a task.
- Search task titles, notes, and categories.
- Filter tasks by status and category.
- See live total, open, completed, and progress summaries.
- Keep task data in browser `localStorage` between refreshes.
- Use the responsive Bootstrap navigation and task layout on mobile and desktop.
- Start with three example tasks that can be changed or deleted.

## Technology

- React 19 for the interactive interface and task state.
- Vite for local development and production builds.
- Bootstrap 5 for responsive layout, forms, buttons, cards, navigation, and modals.
- Bootstrap Icons for interface icons.
- Browser `localStorage` for local task persistence.
- Native browser form validation for the required task title.

The interface is styled with Bootstrap classes. No custom stylesheet is used.

## Run locally

From this project directory, install dependencies and start the development server:

```bash
npm install
npm run dev
```

Use the local URL printed by Vite. To check the code and create a production build:

```bash
npm run lint
npm run build
```

## Screenshots

Screenshots below show the main workspace and the key task flows.

### Main task list and summary

![Taskflow main task list, progress summary, filters, and footer](docs/screenshots/task-list.png)

### Add a task

![Bootstrap modal for creating a task](docs/screenshots/add-task.png)

### Edit a task

![Bootstrap modal for editing a task](docs/screenshots/edit-task.png)

### Filtered and completed tasks

![Task list filtered to completed tasks](docs/screenshots/filtered-tasks.png)

### Delete confirmation

![Confirmation modal shown before removing a task](docs/screenshots/delete-confirmation.png)

### Mobile layout

![Taskflow responsive mobile layout with navigation expanded](docs/screenshots/mobile.png)

## Project structure

```text
src/
  components/    Bootstrap-based interface sections
  data/          App labels, categories, priorities, and sample tasks
  hooks/         Task state and localStorage persistence
  App.jsx        Page composition and interaction wiring
  main.jsx       Bootstrap imports and React entry point
public/          Favicon and project brand assets
docs/screenshots/ UI captures for the project README
```

## Demo data and privacy

The first visit shows a few example tasks. Task changes are saved in the browser under the `taskflow.tasks.v1` localStorage key. Clearing browser site data removes those tasks. No task information is sent to a server by this app.

## Author

Built by [Ashish Ranjan](https://ashishranjan.net).

## Source and deployment

- **Source:** [Browse this project on GitHub](https://github.com/a2rp/bootstrap-projects/tree/main/projects/08-bootstrap-interactive-task-manager)
- **Production:** [Open Taskflow](https://08-bootstrap-interactive-task-manag.vercel.app/)
