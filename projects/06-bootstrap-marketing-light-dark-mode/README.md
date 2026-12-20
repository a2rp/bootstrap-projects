# Daymark Marketing Page

Daymark is a fictional team-workspace concept presented as a responsive, single-page marketing site. This frontend demo focuses on Bootstrap 5.3 color modes, a theme switcher, and a polished responsive layout.

It does not provide a real workspace, account, trial, payment flow, or backend. Testimonials and product examples are illustrative demo content.

## Features

- Light and dark themes using Bootstrap's `data-bs-theme` color modes
- Theme preference saved in `localStorage` and restored after refresh
- System color preference used on the first visit when no saved choice exists
- Responsive Bootstrap navigation that closes after choosing a section on mobile
- Product preview assembled from Bootstrap cards and utilities
- Responsive feature cards and a three-step workflow section
- Clearly labeled sample testimonials
- Accessible Bootstrap FAQ accordion
- Responsive call-to-action and footer with the creator's profile link
- Bootstrap Icons for interface illustrations
- No custom stylesheet in the app entry point

## Screenshots

### Hero and product preview

![Daymark hero and workspace preview](docs/screenshots/hero.png)

### Features and workflow

![Daymark feature cards and workflow section](docs/screenshots/features.png)

### FAQ accordion

![Daymark FAQ section with an answer expanded](docs/screenshots/faq.png)

### Mobile layout and navigation

![Daymark mobile layout with navigation open](docs/screenshots/mobile.png)

## Technology

- **React** builds reusable page sections and manages the selected theme.
- **Vite** runs the local development server and creates the production build.
- **Bootstrap 5.3** supplies responsive layout utilities, components, and color modes.
- **Bootstrap Icons** supplies the interface icons.
- **localStorage** remembers the selected theme in the current browser.

## Run locally

Open a terminal in this project folder and install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Use the local URL printed in the terminal. Run the quality checks and production build with:

```bash
npm run lint
npm run build
```

Vite writes the production files to `dist/`.

## Theme behavior

The theme switcher sets Bootstrap's `data-bs-theme` attribute on the document root. Daymark stores either `light` or `dark` under the `daymark-theme` local storage key. When no saved theme exists, the page starts with the browser's preferred color scheme. The theme initialization script in `index.html` applies the choice before React renders to avoid showing the wrong mode briefly.

## Project assets

The existing `public/` folder includes `favicon.ico`, `logo.png`, `profile.png`, and `preview.png`. The `logo.png` and `profile.png` files are personal AR branding assets, so they are not presented as Daymark product branding or fictional customer portraits. The hero's workspace preview is built with Bootstrap markup and does not load a remote image.

## Project structure

```text
src/
  components/       Announcement, navigation, theme toggle, and page sections
  data/             Daymark branding and illustrative marketing copy
  hooks/            Persistent Bootstrap color-mode state
  App.jsx           Single-page section order and theme wiring
  main.jsx          Bootstrap imports and React entry point
public/             Existing local favicon and image assets
docs/screenshots/   UI screenshots used in this README
```

## Deployment
[Open the Daymark marketing page](https://06-bootstrap-marketing-light-d-ashish-ranjans-projects-07143906.vercel.app/)
## License

This demo is part of the Bootstrap Projects repository. See the repository's [MIT License](../../LICENSE) for the terms.
