# Bootstrap Personal Portfolio with Scrollspy

A responsive personal portfolio project built with React, Vite, Bootstrap, and Bootstrap Icons. The goal is to practice Bootstrap's layout utilities and components while building a single-page portfolio with section navigation and Scrollspy.

## Project status

This project is in progress. The Vite and React starter app is set up, Bootstrap dependencies are installed, and a Vercel production deployment exists. Portfolio sections, Bootstrap styling, and Scrollspy behavior are still to be implemented.

## Planned sections

- Responsive navigation with links to page sections
- Hero introduction with profile image and action links
- About section
- Skills grouped by category
- Project cards with technology badges and links
- Experience and education timeline
- Contact form with browser-side validation
- Footer with copyright and profile links

The contact form will be a frontend demonstration. No message delivery backend is configured.

## Technology

- React for building reusable UI components
- Vite for local development and production builds
- Bootstrap 5 for responsive layout, components, and utility classes
- Bootstrap Icons for interface icons
- Bootstrap Scrollspy for highlighting the section currently in view
- ESLint for code quality checks

This project is intended to use Bootstrap classes for styling. It does not use custom CSS modules or standalone component stylesheets.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

From this project directory, install dependencies and start the Vite development server:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

## Quality checks

```bash
npm run lint
npm run build
npm run preview
```

`npm run preview` serves the generated production build locally. Run `npm run build` first.

## Build output

Vite writes production files to `dist/`. The `dist/` directory is generated and should not be committed.

## Deployment

The current starter app has been deployed to Vercel:

https://02-bootstrap-personal-portfolio-scr.vercel.app

The Vercel deployment currently has authentication protection enabled. Update the deployment protection settings before sharing the URL publicly. GitHub automatic deployment is not connected yet.

## Project structure

```text
.
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

As implementation continues, reusable components, portfolio data, and the Scrollspy hook will be added under `src/`.
