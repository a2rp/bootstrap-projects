# Responsive Portfolio Landing Page

A responsive, single-page portfolio built with React and Bootstrap. It presents a developer profile through four same-page sections: Home, Work, About, and Contact. It is a learning project for practicing responsive Bootstrap layouts and composing an accessible page from reusable React components.

## What this project demonstrates

- **React 19** - the page is composed from reusable Header, Home, Work, About, Contact, Footer, and GoToTop components. The mobile navigation uses `useState`; the GoToTop control responds to scroll position; and skills and project cards are rendered from JavaScript arrays with `.map()`.
- **Bootstrap 5** - the page uses Bootstrap's `container`, `row`, `col-lg-*`, `col-md-*`, gutters, flex utilities, and spacing helpers. For example, the Home and Work sections use responsive columns that stack on narrow screens and sit side by side on wider screens.
- **CSS Modules** - each section and component has its own `styles.module.css` file, keeping its styles scoped. The shared `src/index.css` defines the project's cream, ink, blue, lime, and orange palette as CSS variables and sets global defaults.
- **React Icons** - navigation, contact actions, project cards, and the scroll-to-top control use icons from `react-icons/fi`. Decorative icons are hidden from assistive technology, and icon-only controls have accessible labels.
- **Responsive and accessible UI** - the header switches to a collapsible mobile menu, section links point to matching IDs, a skip link leads to the main content, and the GoToTop button appears after scrolling. The stylesheet also respects reduced-motion preferences.
- **Vite** - Vite runs the local development server and creates the production build. `vite.config.js` targets ES2019 and disables source maps.

This is a frontend-only example. The contact section opens an email client, and the project cards link to their associated learning projects. It has no router, backend, or form submission service.

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

To verify a production build locally:

```bash
npm run build
npm run preview
```

## Project sections

| Section | What it contains | Learning focus |
| --- | --- | --- |
| Home | Introduction, profile card, technology tags, and calls to action | Bootstrap columns, responsive alignment, reusable buttons |
| Work | Three project cards with links to source or a live demo | Bootstrap grid, data-driven React rendering, card layouts |
| About | Developer profile, portrait, description, and skills | Responsive two-column layout and CSS Modules |
| Contact | Email action, location, and social links | Accessible links, React Icons, responsive spacing |

## Screenshots

Screenshots below were captured from the running production build.

### Home

![Responsive portfolio Home section on desktop](screenshots/home-desktop.png)

![Responsive portfolio Home section on mobile](screenshots/home-mobile.png)

### Work

![Responsive portfolio Work section on desktop](screenshots/work-desktop.png)

### About

![Responsive portfolio About section on desktop](screenshots/about-desktop.png)

### Contact

![Responsive portfolio Contact section on desktop](screenshots/contact-desktop.png)

![Responsive portfolio Contact section on mobile](screenshots/contact-mobile.png)

## Source structure

```text
src/
  components/
    footer/
    go-to-top/
    header/
  pages/
    about/
    contact/
    home/
    work/
  App.jsx
  App.styled.css
  index.css
```

## Project links

- [Live demo](https://04-responsive-portfolio-landing-pag.vercel.app)
- [Open this project on GitHub](https://github.com/a2rp/bootstrap-projects/tree/main/projects/04-responsive-portfolio-landing-page)
- [Browse the Bootstrap Projects collection](../../README.md)

The production site is deployed with the Vercel CLI. GitHub automatic deployments are not configured.
