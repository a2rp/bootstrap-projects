# Tandem Plans

A single-page pricing experience for a fictional team workspace. It brings three plan options, illustrative customer stories, and practical answers together so a visitor can compare choices without hunting through separate pages.

This is a frontend learning project. It demonstrates the interface and its interactions; it does not create accounts, charge a card, or submit a real subscription.

## Live demo

[Open Tandem Plans](https://07-pricing-faq-and-testimonials.vercel.app/)

The production page is publicly accessible without signing in.

## What you can explore

- Compare Starter, Growth, and Scale features in a responsive three-column plan layout.
- Switch between monthly and yearly billing. The displayed Growth and Scale prices update, and the yearly view calls out the saving.
- Browse three clearly illustrative customer stories with previous, next, and direct-selection controls.
- Open and close FAQ answers with keyboard-operable accordion buttons.
- Use the sticky navigation to move between Pricing, Stories, FAQ, and About on the same page.
- Use the floating scroll-to-top control after moving down the page.

## Who this project is for

This project is for learners practicing React state, Bootstrap layout, component structure, and accessible interactions. It is also a useful reference for anyone designing a clear pricing page with a comparison, proof points, and supporting questions.

## What the technologies demonstrate

- **React** composes the page from reusable sections and components. `useState` changes the billing period, selected story, mobile navigation, and open FAQ item without reloading the page.
- **Bootstrap 5** supplies the pricing layout grid through its container, row, column, and gutter classes. For example, plan cards use `row g-3 g-xl-4` and `col-12 col-md-4` so they stack on phones and form three columns on wider screens.
- **CSS Modules** keep component styles scoped. Each page and shared component has its own `styles.module.css`, while project-wide colors and element defaults live in `src/index.css`.
- **React Icons** provides consistent interface icons for actions, plan features, navigation, and controls. Icon-only buttons have accessible names.
- **Vite** runs the local development server and creates the production bundle. The production build targets ES2019 and disables source maps.

## Accessibility and responsive behavior

The page has a skip link, semantic header, navigation, main content, named sections, and footer. Controls use buttons and links according to their behavior. The FAQ exposes its expanded state and answer relationship, the story controls announce the selected position, focus styles remain visible, and reduced-motion preferences are respected. The layout adapts for small screens without forcing plan cards or answers into a fixed-height crop.

## Run locally

From this directory:

```bash
npm install
npm run dev
```

Create and preview a production build with:

```bash
npm run build
npm run preview
```

## Screenshots

These screenshots were captured from the public production build with headless Chromium.

### Pricing

![Desktop monthly pricing comparison](screenshots/desktop-pricing.png)

![Desktop yearly pricing after changing the billing period](screenshots/desktop-yearly-pricing.png)

![Mobile pricing page](screenshots/mobile-pricing.png)

![Mobile navigation menu open](screenshots/mobile-navigation-open.png)

### Stories and FAQ

![Customer story section](screenshots/desktop-stories.png)

![FAQ section with a question expanded](screenshots/desktop-faq-open.png)

## Project structure

```text
src/
  components/
    footer/
    go-to-top/
    header/
  pages/
    about/
    faq/
    home/
    testimonials/
```

Each page and shared component keeps its JSX and CSS Module together. `src/App.jsx` composes the single page, and there is no router or route-based navigation.
