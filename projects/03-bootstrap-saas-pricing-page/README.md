# Flowbase SaaS Pricing Page

A polished, responsive, single-page SaaS pricing demo built with React, Vite, and Bootstrap. The fictional Flowbase product concept presents three plans, a monthly and yearly price selector, a feature comparison table, and an FAQ accordion.

This project is a frontend demonstration. The plan names, prices, and product features are sample content. Plan buttons do not create accounts or process payments.

## Features

- Responsive Bootstrap navigation with links to page sections
- Product introduction with an illustrative workspace preview
- Starter, Pro, and Business plan cards
- React-controlled monthly and yearly billing selector
- Yearly pricing with a clearly stated 25% sample discount
- Responsive plan comparison table
- Bootstrap Accordion for common pricing questions
- Accessible section headings, button labels, table caption, and skip link
- Responsive layouts built with Bootstrap classes and utilities
- Bootstrap Icons for interface details

## Technology

- **React** provides reusable page components and manages the billing selector state.
- **Vite** serves the app during development and creates the production build.
- **Bootstrap 5** provides the responsive layout, cards, navbar, buttons, table, accordion, and utility classes.
- **Bootstrap Icons** provides the interface icons.
- **Bootstrap JavaScript bundle** powers the collapsible mobile navigation and FAQ accordion.
- **ESLint** checks the JavaScript and JSX source files.

The page uses Bootstrap classes for component styling. It does not use custom component stylesheets.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

Open a terminal in this project directory and install dependencies:

```bash
npm install
```

Start the Vite development server:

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

Vite writes generated production files to `dist/`. This directory is excluded from Git.

## Deployment

The production deployment is available at [03-bootstrap-saas-pricing-page.vercel.app](https://03-bootstrap-saas-pricing-page.vercel.app). Vercel Authentication is currently enabled, so visitors must sign in to view it.

The Vercel project is linked to this app directory. Deploy a production update from this directory with:

```bash
npx vercel --prod
```

The GitHub repository connection was not completed by Vercel, so pushing to GitHub will not automatically trigger a deployment yet.

## Project structure

```text
.
├── docs/
│   └── screenshots/
│       ├── comparison.png
│       ├── faq.png
│       ├── hero.png
│       └── pricing.png
├── public/
│   ├── favicon.ico
│   ├── logo.png
│   └── preview.png
├── src/
│   ├── components/
│   │   ├── announcementBar/
│   │   ├── benefits/
│   │   ├── faq/
│   │   ├── featureComparison/
│   │   ├── finalCta/
│   │   ├── footer/
│   │   ├── hero/
│   │   ├── navigation/
│   │   ├── pricing/
│   │   ├── pricingCard/
│   │   ├── pricingToggle/
│   │   └── sectionHeading/
│   ├── data/
│   │   ├── pricingData.js
│   │   └── siteData.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── .gitignore
├── eslint.config.js
├── package-lock.json
├── package.json
└── vite.config.js
```

## Screenshots

### Hero

![Flowbase pricing page hero](docs/screenshots/hero.png)

### Pricing plans

![Flowbase pricing plans and billing selector](docs/screenshots/pricing.png)

### Feature comparison

![Flowbase plan feature comparison](docs/screenshots/comparison.png)

### Frequently asked questions

![Flowbase pricing FAQ accordion](docs/screenshots/faq.png)
