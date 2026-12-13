# Blog and Article Layout - The Margin

The Margin is a responsive, single-page editorial journal. It presents a featured essay, a small searchable story archive, an in-page article reader, publisher information, and a sample newsletter form.

## Live demo

[Open The Margin](https://06-blog-and-article-layout.vercel.app/)

## Who this project is for

This project is for learners who want to practice organizing long-form reading content in a calm, editorial layout. It is useful for anyone exploring the structure of a publication site, personal blog, reading list, or small online journal.

You can explore how to make story cards easy to scan, filter a local collection by category, search its text, open an article without leaving the page, and keep navigation usable at small screen sizes.

## What it demonstrates

- A featured essay that establishes the publication's editorial style.
- A four-story archive with category filters, text search, result counts, and a no-results message.
- A native in-page article reader with metadata, reading time, a close button, and Escape-key behavior.
- About and publisher sections, a mobile navigation menu, and a scroll-to-top button.
- A newsletter form demo with browser email validation and a confirmation state. It does not send or store email addresses.

## Technologies and how they are used

| Technology | Demonstration in this project |
| --- | --- |
| React | Components compose the page sections. `useState` manages the selected story, category, search text, mobile menu, and newsletter demo state. `useMemo` derives the filtered story list. |
| Bootstrap 5 | Containers, responsive grid columns, and spacing utilities shape the feature story and archive. The archive uses two columns on medium screens and four on wide screens. |
| CSS Modules | Each component and page section has scoped styles. Nested media queries adapt the journal layout to smaller screens. |
| Global CSS | `src/index.css` defines the project's paper, ink, oxblood, olive, and ochre palette, typography, reset, focus styles, and shared element defaults. |
| React Icons | Navigation, search, reading time, mail, and actions use icons with accessible labels or hidden decorative markup. |
| Native HTML | Semantic sections, labeled form controls, email validation, live status feedback, and the browser's `<dialog>` element support useful built-in behavior. |
| Vite | Runs the local development server and produces an ES2019 production build with source maps disabled. |

## How the main interactions work

The story objects live in `src/data/articles.js`. Each object contains its category, title, excerpt, author, date, reading time, cover style, and article paragraphs. The archive compares the selected category and the search query against those fields, then renders the matching cards. Try selecting **Design**, or search for **reading**.

Selecting **Read story** passes that story to the shared reader component. The component opens a native modal dialog, displays the story paragraphs, and closes with its close button or Escape. The newsletter form uses a controlled email field and the browser's built-in `type="email"` and `required` checks. Submitting a valid address shows a demo confirmation only; there is no mailing-list service connected.

## Accessibility and responsive behavior

- A skip link lets keyboard users move directly to the main content.
- The mobile navigation button exposes its expanded state and controls the menu.
- Story filters are buttons with `aria-pressed`; result updates use a polite live region.
- The article reader is a native modal dialog, so keyboard dismissal and modal focus behavior are provided by the browser.
- Form input has an explicit label, browser validation, and a live confirmation message.
- Focus indicators remain visible, and global smooth scrolling respects reduced-motion preferences.
- At narrow widths, the navigation, archive cards, author profile, and newsletter form adapt without horizontal page overflow.

## Project structure

```text
src/
  components/
    footer/
    go-to-top/
    header/
    story-reader/
  data/
    articles.js
  pages/
    about/
    articles/
    contact/
    home/
```

This is a single page with same-page section links. It has no router or separate article routes. The stories are local sample content rather than API data.

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

For a production build and local production preview:

```bash
npm run build
npm run preview
```

## Deployment

The production site is published through the Vercel CLI. Vercel returned an internal error while connecting the GitHub repository, so Git pushes do not trigger automatic deployments yet. To publish a later version, run `npx vercel deploy --prod` from this project folder.

## Screenshots

These optimized JPEG captures were taken from the running production build at desktop and mobile viewport sizes.

### Home page

![The Margin home page at desktop width](screenshots/home-desktop.jpg)

![The Margin home page at mobile width](screenshots/home-mobile.jpg)

### Story archive and search

![The complete story archive at desktop width](screenshots/archive-desktop.jpg)

![A search result in the story archive](screenshots/search-result-desktop.jpg)

![The story archive filtered to one category on mobile](screenshots/archive-mobile.jpg)

### Article reader

![The in-page story reader on desktop](screenshots/story-reader-desktop.jpg)

![The in-page story reader on mobile](screenshots/story-reader-mobile.jpg)

### About and newsletter

![About the journal at desktop width](screenshots/about-desktop.jpg)

![About the journal at mobile width](screenshots/about-mobile.jpg)

![The newsletter demo on desktop](screenshots/newsletter-desktop.jpg)

![The newsletter demo on mobile](screenshots/newsletter-mobile.jpg)

![The newsletter demo confirmation state](screenshots/newsletter-confirmed.jpg)

![The page footer and scroll-to-top control](screenshots/footer-desktop.jpg)

### Mobile navigation

![The expanded mobile navigation menu](screenshots/navigation-mobile.jpg)

## Related links

- [Bootstrap Projects collection](../../README.md)
- [Project directory](./)
- [MIT License](../../LICENSE)
