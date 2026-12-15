# Bootstrap Learning Lab

Bootstrap Learning Lab is a single learning website for exploring Bootstrap's classes, layout system, components, helpers, utilities, and customization options. Lessons pair clear explanations with focused interface examples so you can see what each Bootstrap feature does and when to use it.

**Live site:** [Open Bootstrap Learning Lab](https://00-bootstrap-learning-lab.vercel.app)

**Source code:** [Browse this project's files on GitHub](https://github.com/a2rp/bootstrap-projects/tree/main/projects/00-bootstrap-learning-lab)

![Bootstrap Learning Lab homepage](./screenshot.png)

## Related project

For interactive examples of Bootstrap's components and utility classes, see [01 - Bootstrap Only Complete Project](../01-bootstrap-only-complete-project/README.md), [browse its source on GitHub](https://github.com/a2rp/bootstrap-projects/tree/main/projects/01-bootstrap-only-complete-project), or [open its live showcase](https://01-bootstrap-only-complete-project.vercel.app).

## What this project demonstrates

- A guided Bootstrap learning experience across 9 main topics and 100 topic pages.
- Core ideas including responsive breakpoints, containers, grid and columns, gutters, typography, images, tables, forms, and accessibility.
- Common interface components such as buttons, cards, navigation, modals, alerts, accordions, and feedback patterns.
- Utility classes for layout, spacing, color, sizing, borders, flexbox, and responsive behavior.
- Bootstrap customization topics covering Sass, design tokens, color modes, CSS variables, and extending the framework.
- A searchable, expandable sidebar, route-based lessons, responsive layouts, and accessible navigation.

The lessons focus on understanding and demonstrating Bootstrap techniques. The surrounding learning site is built with React and its own project-specific styling.

## Technology

- React 19 and Vite 8
- React Router for client-side routes and lazy-loaded pages
- CSS Modules for page and component styles
- React Icons for interface icons
- OverlayScrollbars for the custom scroll area
- JavaScript production build target: ES2017, with source maps disabled

## Run locally

Install dependencies and start the development server from this directory:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To check the code and create a production build:

```bash
npm run lint
npm run build
npm run preview
```

## Project structure

```text
public/       Static assets, including the browser favicon
src/data/     Main topic and lesson navigation data
src/pages/    Home, not-found, topic, and lesson pages
src/components/ Shared navigation, layout, and interface components
src/          Routes, global styles, and application entry points
```

Lessons are grouped under `src/pages/` by their main Bootstrap topic. Each lesson uses an `index.jsx` page and a matching `styles.module.css` file. Topic labels and routes are maintained in `src/data/bootstrapSections.js`.

## Reference

The lessons follow the Bootstrap 5.3 documentation. Use the [official Bootstrap documentation](https://getbootstrap.com/docs/5.3/) as the reference for framework APIs and version-specific details.
