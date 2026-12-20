# Northstar Multi-Step Onboarding Form

A single-page onboarding interface built with React, Vite, and Bootstrap. It guides a visitor through account details, a profile, preferences, and a final review screen.

- **Live site:** [Open the Northstar onboarding demo](https://09-bootstrap-multi-step-onboarding.vercel.app/)
- **Social preview:** [`public/preview.png`](public/preview.png)

This is a frontend demonstration. It does not create an account, call an API, send form data, or save entries to browser storage. Entries remain in React state and are cleared when the page is refreshed or closed.

## Features

- Four guided steps with a progress bar and step labels
- Required-field and email format validation
- Back and Continue navigation that keeps entered values
- Profile and preference choices presented with Bootstrap controls
- Final review screen with shortcuts to edit each section
- Completion screen that explains the demo did not create an account
- Responsive layout and collapsible mobile navigation
- Bootstrap Icons and accessible labels for controls and status messages

## Technology

- React for the interactive form and state
- Vite for local development and production builds
- Bootstrap for responsive layout, forms, buttons, cards, and progress UI
- Bootstrap Icons for interface symbols
- ESLint for code checks

## Run locally

From this project directory, install dependencies and start the development server:

```bash
npm install
npm run dev
```

To verify the code and create a production build:

```bash
npm run lint
npm run build
```

## Screenshots

Screenshots are stored in [`docs/screenshots/`](docs/screenshots/).

| View | Screenshot |
| --- | --- |
| Account details | [account-step.png](docs/screenshots/account-step.png) |
| Validation feedback | [validation.png](docs/screenshots/validation.png) |
| Preferences | [preferences.png](docs/screenshots/preferences.png) |
| Final review | [review.png](docs/screenshots/review.png) |
| Demo completion | [completion.png](docs/screenshots/completion.png) |
| Mobile layout | [mobile.png](docs/screenshots/mobile.png) |

## Project structure

```text
src/
  components/     Reusable fields, step content, progress, review, and footer
  data/           Shared site copy and onboarding options
  hooks/          Form state and per-step validation
  App.jsx         Single-page composition and component wiring
  main.jsx        Bootstrap imports and React entry point
```

## Demo boundary

The form is designed to demonstrate onboarding interaction patterns only. It has no authentication, account creation, server, email delivery, or persistent storage. Do not enter sensitive personal information.
