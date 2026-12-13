# Orbit - Admin Dashboard with Sidebar

**Live demo:** [Open Orbit](https://11-admin-dashboard-with-sidebar.vercel.app/)

Orbit is a single-page admin dashboard for reviewing a team's projects, progress, and recent activity. Its persistent desktop sidebar and collapsible mobile navigation make the same workspace usable on wide and narrow screens.

## What you can explore

- Scan revenue, active members, completed tasks, and response-time summary cards.
- Change the reporting period and see the revenue total update.
- Review a compact growth chart and recent team updates.
- Search projects by name, code, owner, or team. Filter by status and team, and change due-date order.
- Create a sample project in the browser and export the currently filtered table as CSV.
- Navigate to Overview, Activity, Reports, Projects, Team, and About using same-page links.

The dashboard uses example names and numbers. Creating a project changes only the current page state; it is not saved to an account or server.

## Run it locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, then preview that build with `npm run preview`.

## Project structure

```text
src/
  components/
    footer/
    go-to-top/
    header/
    sidebar/
  pages/
    about/
    activity/
    home/
```

Each page and reusable component keeps its JSX and CSS Module together. `src/App.jsx` composes the single page, and `src/index.css` defines the shared reset and Orbit color palette.

## Technologies

- React and JavaScript for the interface and local interactions.
- Bootstrap 5 for responsive grid columns and the project table's base layout.
- CSS Modules for component-specific styles.
- React Icons for interface controls and navigation.
- Vite for local development and the production build.
