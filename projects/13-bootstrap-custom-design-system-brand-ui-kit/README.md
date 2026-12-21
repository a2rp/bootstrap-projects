# Forma Design System

Forma is a multi-page, frontend-only design system and branded Bootstrap UI kit built with React, Vite, React Router, Bootstrap Sass, and Bootstrap Icons. It brings reusable design tokens, interactive component examples, accessible form patterns, and three persistent color modes together in a polished workspace for product teams and frontend learners.

## Live site

[Open Forma Design System](https://13-bootstrap-custom-design-system-b.vercel.app/)

## Pages

- **Overview** introduces the system and links to its main sections.
- **Foundations** documents the color palette, typography, spacing, shape, and elevation tokens.
- **Components** includes live Bootstrap examples with a preview/code switch and copyable markup.
- **Forms** demonstrates labeled controls, helper text, switches, and browser-based validation.
- **Themes** previews Light, Dark, and High Contrast modes. The selected mode is applied through `data-bs-theme` and saved in browser `localStorage`.

The sidebar is responsive, route pages are lazy-loaded, keyboard users can skip to the main content, and the right content area scrolls independently from the desktop sidebar and topbar.

## Local setup

```bash
npm install
npm run dev
```

Run the checks from this project folder:

```bash
npm run lint
npm run build
```

With the Vite server running, capture the route screenshots and run the UI smoke checks from a second terminal:

```bash
npm run capture:screenshots
```

Set `SCREENSHOT_BASE_URL` if Vite is using a different local port.

## Theme and styling

Bootstrap is compiled from its Sass source with Forma's variable overrides and custom CSS properties. Bootstrap utility and component classes handle most layout and interaction styling; the custom Sass files define brand tokens, theme modes, focused helper utilities, and accessibility defaults. Bootstrap's source files remain unchanged.

## Demo behavior

This is an interface showcase. The sample workspace form does not send or store data. Theme preference is stored locally in the current browser only. There is no backend, account, or cloud synchronization.

## Screenshots

Screenshots are stored locally in [`docs/screenshots/`](docs/screenshots/):

### Overview

![Forma overview](docs/screenshots/overview.png)

### Foundations

![Forma foundations](docs/screenshots/foundations.png)

### Components

![Forma component library](docs/screenshots/components.png)

### Forms

![Forma form patterns](docs/screenshots/forms.png)

### Themes

![Forma color modes](docs/screenshots/themes.png)

### Mobile navigation

![Forma mobile navigation](docs/screenshots/mobile-navigation.png)

## Preview

The social sharing preview is available at [`public/preview.png`](public/preview.png).
