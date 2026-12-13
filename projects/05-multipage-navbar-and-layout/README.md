# Multipage Navbar and Layout

Studio Workbench is a responsive, single-page studio dashboard built to demonstrate a multi-section layout with page-like navigation. The interface brings project status, current priorities, a daily agenda, a four-stage workflow, and contact links into one place. Although the project name describes the layout pattern, this implementation has no separate routes: each navigation item scrolls to a section on the same page.

**Live demo:** [05-multipage-navbar-and-layout.vercel.app](https://05-multipage-navbar-and-layout.vercel.app)

## What you can explore

- A workspace overview with summary metrics, project priorities, progress indicators, and a sample daily agenda.
- A project board with three example projects, client labels, statuses, progress bars, and next-step links.
- A four-stage workflow from initial brief through delivery.
- A short explanation of the layout and navigation choices.
- A contact section with email, GitHub, and LinkedIn links.
- A sticky header that highlights the section currently in view, plus a compact mobile navigation menu.
- A floating, accessible scroll-to-top control that appears after scrolling.

The project and schedule information is illustrative sample content. It is not connected to a live project-management service, and the summary values are not calculated from a database.

## Who this project is for

This project is for learners who know basic HTML and CSS and want to practice arranging a polished React interface with Bootstrap. It is useful if you want to see how one navigation shell can move between several content areas without adding separate routes. By exploring it, you can practice responsive grids, component boundaries, active navigation, a mobile menu, semantic sections, and project-specific styling.

## Technology and what it demonstrates

- **React** composes the interface from reusable header, footer, navigation, and page-section components. The mobile menu and active-section state use React hooks.
- **Bootstrap 5** supplies the responsive container, row, and column grid used to arrange the summary cards, project cards, and workflow stages.
- **CSS Modules** keep each section and component's styles local. Nested media queries adapt the layouts for smaller screens.
- **React Icons** provides consistent interface icons for navigation, project status, and contact links.
- **Vite** runs the local development server and creates the optimized production bundle.
- **Semantic HTML and accessibility features** include landmarks, labeled sections, a skip link, keyboard focus indicators, an expandable mobile menu, active navigation state, progress-bar values, and reduced-motion support.

The visual palette and layout are specific to this workspace dashboard. At mobile widths, sections can grow beyond one viewport when their content needs more room, so cards remain readable and do not overlap the next section.

## Run locally

Use Node.js and npm, then run these commands from this project directory:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To verify a production build, run:

```bash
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
  pages/
    about/
    contact/
    home/
    process/
    work/
  App.jsx
  App.styled.css
  index.css
```

Each component and section lives in its own folder with `index.jsx` and `styles.module.css`. `App.jsx` assembles the single page and its shared components.

## Screenshots

These captures come from the built app served with Vite Preview. They show the five same-page sections and useful responsive interaction states.

### Desktop sections

**Overview**

![Desktop overview dashboard](screenshots/home-desktop.png)

**Projects**

![Desktop project cards and progress](screenshots/projects-desktop.png)

**Workflow**

![Desktop four-stage workflow](screenshots/workflow-desktop.png)

**Studio layout notes**

![Desktop layout principles section](screenshots/studio-desktop.png)

**Contact**

![Desktop contact section](screenshots/contact-desktop.png)

### Mobile and interaction states

**Expanded mobile navigation**

![Mobile navigation menu expanded](screenshots/mobile-navigation-open.png)

**Contact section on a phone-width viewport**

![Mobile contact section](screenshots/contact-mobile.png)

**Footer and scroll-to-top control**

![Mobile footer with scroll-to-top control visible](screenshots/mobile-footer-and-back-to-top.png)

## Practice ideas

1. Replace the sample projects with your own data and render the cards from an array.
2. Add a filter for project status while keeping the same page and section navigation.
3. Test the mobile menu and every link using only a keyboard.
4. Adjust the Bootstrap breakpoints and compare the layout at tablet and phone widths.
5. Connect the summary values to a data source, then add loading, empty, and error states.

## License

This project is distributed under the repository's MIT License. See [`../../LICENSE`](../../LICENSE).
