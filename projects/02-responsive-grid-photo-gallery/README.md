# Responsive Grid Photo Gallery

A responsive, single-page photo gallery built with React, Bootstrap's grid system, CSS Modules, and Vite. Browse a small editorial collection, filter it by category, and open photos in an accessible viewer.

## Home page preview

![Screenshot of the responsive photo gallery home page](screenshots/home.png)

**Live demo:** [responsive-grid-photo-gallery.vercel.app](https://responsive-grid-photo-gallery.vercel.app)

## What this project is

This is a single-page frontend photo gallery. Visitors can browse a sample collection, filter it by subject, and open each image in a larger viewer. The project is designed to demonstrate how Bootstrap's responsive layout tools and React components work together to build an interactive interface. It has no backend and no route-based navigation.

## What it demonstrates

- How to arrange photo cards with Bootstrap rows, columns, gutters, and responsive breakpoints.
- How React state updates the visible photos when a category filter is selected.
- How to compose a page from reusable Header, Footer, About, Gallery, and photo-viewer components.
- How CSS Modules keep component styles scoped while nested CSS organizes related rules and media queries.
- How to build accessible interactions with a native dialog, keyboard controls, focus indicators, and reduced-motion preferences.

## Features

- Responsive Bootstrap columns for the photo collection, with custom image-card styling.
- Category filters for landscapes, architecture, and details.
- A full-size photo viewer with previous and next controls.
- Keyboard support in the viewer: `Escape` closes it, while the left and right arrow keys change photos.
- Same-page Home, Gallery, and About navigation with smooth scrolling.
- A scroll-to-top button that appears after scrolling down.
- Visible focus styles, descriptive image text, labeled icon buttons, and reduced-motion support.

## Run locally

Use Node.js 20.19+ or 22.12+ with npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build:

```sh
npm run build
npm run preview
```

## Project structure

```text
src/
  components/
    footer/
    go-to-top/
    header/
    photo-viewer/
  data/
    photos.js
  pages/
    about/
    gallery/
    home/
  App.jsx
  App.styled.css
  index.css
  main.jsx
```

Page sections and reusable components use a folder with `index.jsx` and `styles.module.css`. `App.jsx` composes the single page; the project has no routes or router.

## Add or edit photos

Edit the records in `src/data/photos.js`. Each record contains an ID, title, category, display location, alternative text, image URL, and layout shape. Keep the category value in sync with the filter choices in `src/pages/gallery/index.jsx`. Use accurate alternative text and verified location details for your own photographs.

The sample images load from Unsplash's image CDN, so an internet connection is needed to display them. The titles and locations are sample editorial labels for this demo. Replace the sample image URLs and labels with photos you have permission to use before publishing your own collection.

## Accessibility and interaction

Photo cards are keyboard-focusable buttons with descriptive accessible names. The viewer uses a native modal dialog, provides labeled close and navigation controls, and supports Escape and arrow keys. The document honors reduced-motion preferences for scrolling and animations.

## Technology

- **React** - builds the page from reusable components and manages the selected category and open photo.
- **Bootstrap 5** - supplies the responsive row and column layout, gutters, and breakpoint behavior for the gallery cards.
- **CSS Modules** - style each page section and component without leaking class names into other parts of the app.
- **Modern nested CSS** - groups responsive and interactive rules inside the component selectors they affect.
- **React Icons** - provides consistent icons for navigation, viewer controls, and actions.
- **Vite** - runs the local development server and creates the optimized production build.
