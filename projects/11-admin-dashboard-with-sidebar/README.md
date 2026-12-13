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

## Who this project is for

This project is for learners who can read basic HTML and CSS and want to see how React state, a responsive layout, and everyday dashboard controls fit together. You can use it to study administrative interface patterns without connecting a database or creating an account.

## What the implementation demonstrates

- **React 19 and JavaScript:** `Header`, `Sidebar`, `Home`, `Activity`, and `About` keep the interface in reusable parts. React state controls the reporting period, status and team filters, table search, sort order, mobile menu, and new-project form. The filtered rows are derived with `useMemo`; the CSV export is built from those visible rows in the browser.
- **Bootstrap 5:** the KPI cards use responsive grid classes such as `row`, `g-3`, `col-12`, `col-sm-6`, and `col-xl-3`. The project list uses Bootstrap's responsive table wrapper, then adds a project-specific table treatment.
- **CSS Modules:** each component and page keeps its styles in `styles.module.css`. The dashboard palette is defined once in `src/index.css` and reused through CSS variables. Component media queries sit inside their relevant style selectors.
- **React Icons:** `react-icons/fi` supplies recognizable navigation, status, and action icons. Icon-only controls have accessible names.
- **Vite:** Vite provides the development server and production build. `vite.config.js` targets ES2019 and disables source maps for production output.

The interface has no routes or router. Its navigation moves between sections on one page. New projects exist only in the current browser session, while CSV export downloads the currently filtered sample list.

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

## Screenshots

These images were captured from the public production site.

### Desktop overview

![Orbit overview with sidebar, metric cards, growth chart, and recent activity](screenshots/home-desktop.jpg)

### Desktop project activity

![Project table with ownership, status, progress, and due dates](screenshots/activity-desktop.jpg)

### Status filter

![Project table filtered to show at-risk work](screenshots/status-filter-desktop.jpg)

### About section

![About Orbit content on desktop](screenshots/about-desktop.jpg)

### Mobile overview

![Orbit dashboard overview in a mobile viewport](screenshots/home-mobile.jpg)

### Mobile sidebar

![Expanded navigation sidebar on a mobile viewport](screenshots/sidebar-mobile-open.jpg)

### Mobile activity table

![Scrollable project activity table on mobile](screenshots/activity-mobile.jpg)

### New project form

![Accessible new project form on a mobile viewport](screenshots/project-form-mobile.jpg)

## Technologies

- React and JavaScript for the interface and local interactions.
- Bootstrap 5 for responsive grid columns and the project table's base layout.
- CSS Modules for component-specific styles.
- React Icons for interface controls and navigation.
- Vite for local development and the production build.
