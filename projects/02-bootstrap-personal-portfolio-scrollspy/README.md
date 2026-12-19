# Bootstrap Personal Portfolio with Scrollspy

A responsive, single-page portfolio built with React, Vite, Bootstrap 5, and Bootstrap Icons. It demonstrates Bootstrap layout utilities and components, responsive navigation, and Scrollspy section tracking without custom component stylesheets.

## Features

- Responsive Bootstrap navigation with links to each portfolio section
- Bootstrap Scrollspy highlights the section currently in view
- Hero section with profile image and profile links
- About, skills, projects, experience, and education sections
- Responsive project cards with technology badges and source links
- Contact form with browser-side validation and accessible feedback
- Footer with copyright and profile links
- Favicon and Open Graph and Twitter sharing metadata
- Keyboard skip link for the main content

The contact form is a frontend demonstration. It validates the fields in the browser but does not send messages because no backend is configured. Experience and education entries are stored in `src/data/portfolioData.js`; add verified details there to populate the timeline.

## Technology

- **React** provides reusable interface components.
- **Vite** runs the development server and creates the production build.
- **Bootstrap 5** provides the responsive grid, navbar, cards, form controls, badges, and utility classes.
- **Bootstrap Icons** provides icons used in the interface.
- **Bootstrap JavaScript bundle** powers the responsive navbar and Scrollspy behavior.
- **ESLint** checks the JavaScript and JSX source files.

Styling is done with Bootstrap classes. There are no custom CSS modules or standalone component stylesheets.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

Open a terminal in this project directory and install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite.

## Quality checks

```bash
npm run lint
npm run build
```

To serve the production build locally, run `npm run build` and then:

```bash
npm run preview
```

Vite writes production files to `dist/`. This generated directory is excluded from Git.

## Project structure

```text
.
├── public/
│   ├── favicon.ico
│   ├── logo.png
│   ├── preview.png
│   └── profile.png
├── src/
│   ├── components/
│   │   ├── about/index.jsx
│   │   ├── contact/index.jsx
│   │   ├── experience/index.jsx
│   │   ├── footer/index.jsx
│   │   ├── hero/index.jsx
│   │   ├── navigation/index.jsx
│   │   ├── projects/index.jsx
│   │   └── skills/index.jsx
│   ├── data/portfolioData.js
│   ├── hooks/useScrollSpy.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Deployment

The project has a Vercel production deployment at:

https://02-bootstrap-personal-portfolio-scr.vercel.app

Deployment protection is enabled for the Vercel project. Adjust the protection settings before sharing the URL publicly. GitHub automatic deployment is not connected, so deploy new commits from the Vercel CLI or connect the repository in Vercel project settings.
