# Buttons, Badges, and Alerts Component Gallery

A responsive, single-page React gallery for learning how Bootstrap buttons, badges, and alerts help people understand and use an interface. The examples show common variants and states, and the controls let you try a few small interactions in the browser.

**Live demo:** [Buttons, Badges, and Alerts Component Gallery](https://03-buttons-badges-alerts-component.vercel.app)

**Access note:** Vercel Authentication currently protects this production deployment. Visitors who are not signed in to an authorized Vercel account may be asked to sign in.

## What you can explore

- Compare primary, secondary, success, danger, warning, information, and outline button variants.
- Switch a sample action between small, regular, and large sizes.
- See button patterns for saving, creating, downloading, and unavailable actions.
- Review status labels, count badges, category badges, and pill-shaped badges.
- Filter a sample work list by status and see the number of matching items change.
- Dismiss example alerts, restore them, and compare routine status messages with urgent alerts.
- Read a short guide to choosing clear component text and accessible status messages.

This is a front-end learning project. Button actions update local React state only. It does not send data to a server or make purchases, save account settings, or perform real downloads.

## Technology and what it demonstrates

- **React** splits the interface into reusable components and manages the button-size selection, badge filters, action feedback, and dismissible alert list with state.
- **Bootstrap 5** supplies the responsive grid, spacing utilities, button variants and sizes, badges, and alert patterns. The gallery adjusts selected Bootstrap color variables to use its own coral and deep-green palette.
- **CSS Modules** keep each header, footer, page section, and floating control style local to its component. The styles use nested rules and responsive media queries.
- **Vite** runs the development server and creates the production bundle.
- **React Icons** adds small, labeled visual cues. Decorative icons are hidden from assistive technology, while icon-only buttons have accessible names.

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To check the production build:

```bash
npm run build
npm run preview
```

## How the interactions work

1. In **Buttons**, choose a size and use the preview action. The selected size and a short status response update in the page.
2. In **Badges**, choose a status filter. The list and its result count update to match the selection.
3. In **Alerts**, close individual messages. Use **Restore examples** to bring the original list back.
4. Use the header links to move between sections of the same page. The floating arrow appears after scrolling and returns to the top.

## Accessibility details

- Each section has a heading and a matching navigation target.
- Status is communicated with text as well as color.
- The filter controls expose their selected state, and changing the list updates a live result count.
- Alert examples use appropriate `status` or `alert` roles. Dismiss and restore controls are keyboard-operable buttons with accessible names.
- Visible keyboard focus styles are provided for interactive controls.
- The layout adapts to narrow screens, including a wrapped header navigation.

## Screenshots

Captured from the production build using a command-line browser workflow.

### Home

![Desktop home section](screenshots/home.png)

![Home section at a mobile viewport](screenshots/home-mobile.png)

### Buttons

![Buttons section with variants, sizes, and common patterns](screenshots/buttons.png)

### Badges

![Badges section with status labels and the full work list](screenshots/badges.png)

![Badges section after selecting the Warning filter](screenshots/badges-warning-filter.png)

### Alerts

![Alerts section with all example messages](screenshots/alerts.png)

![Alerts section after dismissing one message](screenshots/alerts-one-dismissed.png)

### About

![About section describing the component gallery](screenshots/about.png)

## Project structure

```text
src/
├── components/
│   ├── footer/
│   ├── go-to-top/
│   └── header/
├── pages/
│   ├── about/
│   ├── alerts/
│   ├── badges/
│   ├── buttons/
│   └── home/
├── App.jsx
├── App.styled.css
├── index.css
└── main.jsx
```

The Home, Buttons, Badges, Alerts, and About sections are all rendered on one page. There is no router or route-based navigation.

## License

This project is part of the [Bootstrap Projects](../../README.md) learning repository and is distributed under its MIT License.
