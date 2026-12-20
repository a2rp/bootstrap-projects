# Saffron & Ember Restaurant Landing Page

A responsive, single-page restaurant website concept built with React, Vite, and Bootstrap. It demonstrates a restaurant landing page with a photo carousel, story section, menu tabs, image gallery, guest review cards, venue details, and reservation form.

> **Frontend demo:** Saffron & Ember is a fictional restaurant concept. The address, contact details, menu, prices, hours, and guest reviews are sample content. The reservation form validates in the browser but does not send or save a reservation.

## Features

- Responsive Bootstrap navigation with a mobile menu that closes when a link is selected
- Rotating hero carousel with menu and reservation actions
- Restaurant story and sample menu with category tabs, dish descriptions, prices, and dietary labels
- Responsive photo gallery with an accessible Bootstrap lightbox modal
- Clearly identified sample guest reviews
- Sample address, opening hours, map, phone, and email links
- Reservation modal with browser validation for name, phone, date, time, and party size
- Bootstrap Icons and Bootstrap utility classes, with no custom stylesheet required
- Local image assets for reliable display after deployment

## Technology

- React for reusable components and modal selection state
- Vite for local development and production builds
- Bootstrap 5 for responsive layout, navigation, carousel, tabs, cards, and modals
- Bootstrap Icons for interface icons
- JavaScript ES modules for content data and interface behavior

## Run locally

Open a terminal in this project directory:

```bash
cd projects/04-bootstrap-restaurant-landing-page
npm install
npm run dev
```

Vite prints a local URL in the terminal. Open that address to view the app.

To check the project and build its production files:

```bash
npm run lint
npm run build
```

The production output is written to `dist/`.

## Deployment

- **Production URL:** [Open Saffron & Ember](https://04-bootstrap-restaurant-landing-pag.vercel.app)

## Screenshots

### Hero and restaurant story

![Restaurant landing page hero and story section](docs/screenshots/hero.png)

### Menu categories and dish cards

![Restaurant menu tabs with dish descriptions and prices](docs/screenshots/menu.png)

### Restaurant gallery

![Responsive restaurant photo gallery](docs/screenshots/gallery.png)

### Reservation form

![Reservation demo modal with validated sample details](docs/screenshots/reservation.png)

## Sample image credits

Restaurant photography is bundled locally from Unsplash for this frontend demo. The local copies are in `public/images/`.

- Dining room: [Unsplash image](https://images.unsplash.com/photo-1552566626-52f8b828add9)
- Dinner table: [Unsplash image](https://images.unsplash.com/photo-1600891964599-f61ba0e24092)
- Plated dish: [Unsplash image](https://images.unsplash.com/photo-1414235077428-338989a2e8c0)
- Seasonal bowl: [Unsplash image](https://images.unsplash.com/photo-1547592180-85f173990554)
- Shared table: [Unsplash image](https://images.unsplash.com/photo-1504674900247-0877df9cc836)

## Project structure

```text
src/
  components/   Reusable Bootstrap-based page sections and modals
  data/         Sample restaurant, menu, gallery, and review content
  App.jsx       Page composition and gallery selection state
  main.jsx      Bootstrap imports and React entry point
public/
  images/       Local restaurant photography
```

This project is a frontend learning demo. It has no server, database, payment flow, or reservation delivery service.
