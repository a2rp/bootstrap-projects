# The Margins: Blog and Content Hub

The Margins is a responsive editorial website demo built with React, React Router, and Bootstrap. It presents sample stories about design, culture, travel, and work through a featured story, category filters, paginated cards, and individual article pages.

This is a frontend-only project. Articles are local demo content, and the newsletter form only displays a confirmation in the browser. It does not send or store email addresses.

## Features

- Responsive Bootstrap navigation with links to story categories
- Featured article with a local cover image
- Category filters that update the URL
- Paginated article cards with shareable page query parameters
- Individual article pages with author details, reading time, article content, and related stories
- A not-found page for unknown routes and article slugs
- Browser-validated newsletter form with demo-only confirmation
- Local article cover images in `public/media/`
- Lazy-loaded route pages

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Featured story and latest articles |
| `/?category=Design` | Articles filtered by category |
| `/?category=Design&page=2` | A selected category and page |
| `/articles/spaces-that-make-room-to-think` | An individual article page |
| Any unknown route | Not-found page |

Category and page values are kept in the URL, so filtered lists can be bookmarked or shared.

## Local media

Article images are stored with the app and do not rely on third-party image hosting:

```text
public/
├── favicon.ico
├── logo.png
├── profile.png
├── preview.png
└── media/
    ├── 01-design-studio.png
    ├── 02-modern-architecture.png
    ├── 03-reading-culture.png
    ├── 04-slow-travel.png
    └── 05-modern-work.png
```

## Run locally

Use Node.js and npm, then run these commands from this project folder:

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal. To check the project and create a production build, run:

```bash
npm run lint
npm run build
```

## Technology

- **React** renders the page and reusable article components.
- **React Router** handles the home page, article routes, query-based filtering, and pagination.
- **Bootstrap** provides the responsive layout, navigation, cards, form controls, and pagination.
- **Bootstrap Icons** supplies small interface icons.
- **Vite** runs the local development server and builds the app.

The page styling uses Bootstrap classes. There is no custom stylesheet in the app entry point.

## Screenshots

Screenshots will be captured after the UI is ready:

- Home and featured story: [`docs/screenshots/home.png`](docs/screenshots/home.png)
- Category-filtered stories: [`docs/screenshots/category-filter.png`](docs/screenshots/category-filter.png)
- Article detail: [`docs/screenshots/article-detail.png`](docs/screenshots/article-detail.png)
- Newsletter confirmation: [`docs/screenshots/newsletter.png`](docs/screenshots/newsletter.png)
- Mobile layout: [`docs/screenshots/mobile.png`](docs/screenshots/mobile.png)

## Demo limitations

All article data is bundled with the frontend. The newsletter form validates an email address and shows an on-screen demo confirmation, but it has no mailing-list service or backend. No user data is stored or sent.
