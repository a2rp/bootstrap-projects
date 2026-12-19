# Bootstrap Personal Portfolio with Scrollspy

A responsive, single-page portfolio built with React, Vite, Bootstrap 5, and Bootstrap Icons. It demonstrates Bootstrap layout utilities and components, responsive navigation, and Scrollspy section tracking without custom component stylesheets.

## Features

- Responsive Bootstrap navigation with links to each portfolio section
- Bootstrap Scrollspy highlights the section currently in view
- Hero section with profile image and profile links
- About, skills, education, certification, and language details
- Project cards covering current full-stack demos and earlier desktop and web applications
- Project dates, technology badges, and source links where a public repository is available
- Contact form with browser-side validation and accessible feedback
- Footer with copyright and profile links
- Favicon and Open Graph and Twitter sharing metadata
- Keyboard skip link for the main content

The profile content is based on verified details from the public LinkedIn profile and the listed projects. The contact form is a frontend demonstration. It validates the fields in the browser but does not send messages because no backend is configured. Profile content and project details are maintained in `src/data/portfolioData.js`.

## Portfolio section screenshots

The screenshots below show the portfolio as it renders in the browser. Each image focuses on one section of the page.

### Home

![Home section with profile introduction and links](docs/screenshots/home.png)

### About

![About section describing development background and areas of work](docs/screenshots/about.png)

### Skills

![Skills section grouped by frontend, backend, databases, and tools](docs/screenshots/skills.png)

### Projects

![Projects section with project descriptions and technology badges](docs/screenshots/projects.png)

### Background

![Education, certification, and languages section](docs/screenshots/background.png)

### Contact

![Contact form and profile links section](docs/screenshots/contact.png)

### Footer

![Footer with copyright and profile links](docs/screenshots/footer.png)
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

The project has a Vercel deployment at:

https://02-bootstrap-personal-portfolio-scr.vercel.app

Automatic Git deployments depend on this specific Vercel project being connected to the `a2rp/bootstrap-projects` repository under **Project Settings > Git**, with deployments enabled. Connecting a GitHub account to a Vercel team alone does not connect every repository. If deployment protection is enabled, visitors and social-preview crawlers may need authentication to access the site and its preview image.
