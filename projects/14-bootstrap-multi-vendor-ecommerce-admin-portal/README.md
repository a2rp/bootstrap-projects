# Marketlane Admin

Marketlane Admin is a responsive multi-vendor commerce operations dashboard built with React, Vite, React Router, Bootstrap, Bootstrap Icons, and Chart.js. It demonstrates how a marketplace team can review sales, orders, seller accounts, and product availability from one workspace.

This is a frontend-only demo. The dashboard uses illustrative sample data. Order and vendor status changes, inventory edits, and workspace preferences are saved in the current browser with `localStorage`; they do not update a live store or backend.

## Pages

| Route | What it shows |
| --- | --- |
| `/overview` | Marketplace KPIs, revenue and sales channel charts, alerts, activity, and recent orders |
| `/orders` | Searchable and filterable orders, status updates, bulk actions, and pagination |
| `/inventory` | Catalog search and filters, stock summaries, inline stock editing, and an add/edit product modal |
| `/vendors` | Vendor directory, seller metrics, status filters, and local approval updates |
| `/analytics` | Selectable reporting period, revenue trends, channel share, and vendor comparisons |
| `/settings` | Local workspace profile and notification preferences |

Unknown routes show a not-found page. Route pages are lazy-loaded, and the mobile sidebar closes after navigation.

## Features

- Responsive Bootstrap sidebar that becomes a mobile navigation drawer
- Fixed topbar with global order search, notifications, and a profile menu
- Search, status and date filters, row selection, bulk status changes, and pagination
- Inventory stock updates and validated product add/edit form
- Vendor search, approval status updates, and sample performance figures
- Responsive Chart.js visualizations with accessible text summaries
- Browser persistence for demo order, inventory, vendor, and settings changes
- Local logo, favicon, and profile images
- Clear sample-data labels and no external image or data service dependencies

## Setup

```bash
npm install
npm run dev
```

Run the quality checks from this folder:

```bash
npm run lint
npm run build
```

## Screenshots

Screenshots will be saved under [`docs/screenshots/`](docs/screenshots/) after the CLI capture step.

## Technology

- React and Vite for the client application
- React Router for page routes
- Bootstrap and Bootstrap Icons for responsive UI patterns
- Chart.js and `react-chartjs-2` for dashboard charts
- `localStorage` for browser-only demo state
