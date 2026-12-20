# Northstar Admin Analytics Dashboard

A responsive, frontend-only admin dashboard demo built with React, Vite, Bootstrap, and Chart.js. Its routed workspace separates the overview, analytics, transactions, reports, settings, and help pages while keeping the sidebar and topbar available throughout.

> All figures and transaction records are sample data for UI demonstration. The app is not connected to a live business, database, or API.

## Features

- Responsive Bootstrap layout with a desktop sidebar and mobile offcanvas navigation
- Six focused pages with React Router and active sidebar `NavLink` states
- Page components lazy-loaded by route with a centered Bootstrap loading spinner
- KPI cards for revenue, active customers, completed orders, and refund rate
- Revenue and expense trend chart built with Chart.js
- Traffic source doughnut chart with a readable legend
- Sample alerts and recent workspace activity
- Transaction search by customer, email, or order ID
- Transaction status filtering and pagination with selectable page size
- Overview date range selector and a print action on the sample reports page
- Demo workspace preferences and a help page with common questions
- Existing local logo, profile, and favicon assets
- Footer credit linking to Ashish Ranjan's profile website

## Technology

- React for the interface and interactive state
- React Router for page routes and client-side navigation
- Vite for local development and production builds
- Bootstrap for responsive layout, controls, cards, tables, and offcanvas navigation
- Bootstrap Icons for interface icons
- Chart.js with `react-chartjs-2` for the analytics charts

## Run locally

From this project directory:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build:

```bash
npm run build
npm run preview
```

Run the linter with:

```bash
npm run lint
```

## Deployment

- **Live demo:** [Open Northstar Admin](https://10-bootstrap-admin-analytics-dashbo.vercel.app/)

## Screenshots

Screenshots captured from the running local interface:

### Overview page

![Dashboard overview](docs/screenshots/dashboard.png)

### Analytics charts

![Analytics charts](docs/screenshots/analytics.png)

### Transaction table

![Transaction table](docs/screenshots/transactions.png)

### Reports page

![Reports page](docs/screenshots/reports.png)

### Settings page

![Settings page](docs/screenshots/settings.png)

### Help page

![Help page](docs/screenshots/help.png)

### Notifications dropdown

![Open notifications dropdown](docs/screenshots/notifications.png)

### Profile dropdown

![Open profile dropdown](docs/screenshots/profile-menu.png)

### Mobile layout

![Mobile dashboard with navigation open](docs/screenshots/mobile.png)

## Pages

- `/` - Overview KPIs, alerts, and recent activity
- `/analytics` - Revenue and traffic charts with dashboard updates
- `/transactions` - Searchable, filterable, paginated sample payments
- `/reports` - Sample financial summary with a browser print action
- `/settings` - Workspace profile and interactive demo preferences
- `/help` - FAQ and shortcuts to other dashboard pages

## Project structure

```text
src/
  components/       Reusable dashboard UI
  data/             Sample analytics and transaction records
  pages/            Route-level dashboard pages
  AppRoutes.jsx     Lazy-loaded page routes and not-found screen
  App.jsx           Shared shell and page state
  main.jsx          Bootstrap imports and React entry point
public/             Local favicon, logo, profile, and social preview assets
docs/screenshots/   UI screenshots
```

## Demo limitations

This project is a UI and interaction demo. Search, status filters, and pagination work against local sample records. The date range selector records the selected display range, and the report button opens the browser print dialog. There is no authentication, server-side data, export service, or real analytics integration.
