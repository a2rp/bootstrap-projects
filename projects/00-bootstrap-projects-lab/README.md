# Bootstrap Projects Lab

A React workspace for learning Bootstrap through small, focused interface examples. The lab is intended to keep related UI experiments together so they can be explored from one place as they are added.

## Current status

This folder currently contains the React and Vite starter app. Its starter screen demonstrates the development setup and links to the React and Vite documentation. Bootstrap is not installed yet, and the Bootstrap examples have not been added. This README describes the foundation that is in place without presenting planned work as completed.

## Technology

- **React** renders the interface and provides the component foundation for future examples.
- **Vite** runs the local development server and creates the production build.
- **ESLint** checks the JavaScript and React source files.
- **Bootstrap** is the subject of this lab, but it has not yet been added as a dependency.

The production build targets ES2017 and source maps are disabled in `vite.config.js`.

## Run locally

Use Node.js and npm. From this directory, install dependencies and start Vite:

```bash
npm install
npm run dev
```

Vite prints the local URL in the terminal. Open it in a browser to view the starter page. Changes to files in `src/` are reflected during development.

## Checks and production preview

Run the linter and create a production build:

```bash
npm run lint
npm run build
```

To serve the built output locally:

```bash
npm run preview
```

## Project structure

```text
public/       Static files copied to the production output
src/          React entry point, starter screen, styles, and image assets
index.html    Browser document and page metadata
vite.config.js Vite plugins and production build settings
```

## Next development direction

Add Bootstrap to this workspace when building the lab interface, then create small examples that each demonstrate a specific Bootstrap pattern. Keep examples easy to browse, responsive, and understandable on their own. Update this README as working examples are implemented.

## License

This workspace is part of the [Bootstrap Projects collection](../../README.md) and uses the repository's [MIT License](../../LICENSE).
