# Bootstrap Learning Lab

Bootstrap Learning Lab is planned as one learning website for understanding Bootstrap: what it provides, how its classes and components work, and how to use them to build responsive interfaces. Lessons and examples will live together in this site instead of becoming separate full-sized applications.

## Current status

The React and Vite application shell is in place. It has a sliding navigation menu, route handling, an OverlayScrollbars viewport, a footer, and a floating go-to-top button. The Home and Not Found routes are still placeholders. Bootstrap itself and the Bootstrap lessons have not been added yet.

## Technology

- **React** provides the component and application structure.
- **Vite** runs the development server and creates production builds.
- **React Router** provides client-side route handling.
- **OverlayScrollbars** provides the custom overlay scrollbar.
- **Bootstrap** is the subject of the learning site and will be added with the lessons.

The production build targets ES2017 and source maps are disabled in `vite.config.js`.

## Run locally

Use Node.js and npm. From this directory, install dependencies and start Vite:

```bash
npm install
npm run dev
```

Vite prints a local URL in the terminal. Open it in a browser to view the site. Changes to files in `src/` appear during development.

## Checks and production preview

```bash
npm run lint
npm run build
npm run preview
```

## Project structure

```text
public/        Static files copied to the production output
src/           React app, routes, shared components, and styles
index.html     Browser document and social-sharing metadata
vite.config.js Vite plugins and production build settings
```

## Learning-site direction

The site will explain Bootstrap from beginner to advanced topics, with practical examples that show which classes and components are used and why. Planned areas include setup, containers and the grid, responsive breakpoints, utilities, typography, buttons, forms, navigation, cards, feedback components, accessibility, and customization. Each lesson should make the Bootstrap behavior easy to see and practice.

## License

This workspace is part of the [Bootstrap Learning Lab repository](../../README.md) and uses the repository's [MIT License](../../LICENSE).
