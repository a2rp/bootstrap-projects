# Bootstrap Learning Lab

Bootstrap Learning Lab is moving toward one beginner-friendly learning website for understanding Bootstrap: what it offers, how its classes and components work, and how to build responsive interfaces with it. Lessons and demonstrations will be organized together in one site instead of expanding the repository with more standalone apps. The numbered folders currently in this repository are earlier demos retained as examples during that transition.

The learning site uses React for its interface, routes, and interactive examples. Bootstrap is the subject of the lessons: its grid, utilities, components, customization, and responsive behavior will be explained through practical examples.

## Who this repository is for

- Beginners who know a little HTML and CSS and want to build their first React interfaces.
- React learners who want to make layouts responsive and style them with Bootstrap.
- Developers who want practical examples of forms, tables, dashboards, API-consuming screens, and reusable UI patterns.

You do not need to know every Bootstrap class before starting. Each project is intended to introduce a small set of ideas and reuse them in later projects.

## Technology

- **React** for components, props, and interactive application state.
- **Bootstrap** for responsive layout, spacing, typography, and common UI patterns.
- **Vite** as the development server and build tool for the standalone apps.
- **JavaScript or TypeScript**, depending on the individual project.

This repository focuses on the browser interface: components, styling, client-side state, and frontend integration with APIs. API examples consume an existing public or mock API where needed; their server-side implementation is outside this repository.

Projects will primarily use Bootstrap's CSS classes in React. A project may use React-Bootstrap when a component benefits from a React-native API; it is an optional library, not a requirement for using Bootstrap.

## Project structure

Each app is intended to live in its own directory under `projects/` and to have its own `package.json` and dependencies.

```text
bootstrap-projects/
├── .gitignore
├── LICENSE
├── README.md
└── projects/
    ├── 01-bootstrap-starter-and-profile-card/
    ├── 02-responsive-grid-photo-gallery/
    ├── 03-buttons-badges-alerts-component-gallery/
    ├── 04-responsive-portfolio-landing-page/
    └── ...
```

Project 01 is implemented and ready to run. Its single-page profile card demonstrates the first roadmap topics. [Project 02, the responsive grid photo gallery](projects/02-responsive-grid-photo-gallery/README.md), is complete and live at [responsive-grid-photo-gallery.vercel.app](https://responsive-grid-photo-gallery.vercel.app). [Project 03, the buttons, badges, and alerts gallery](projects/03-buttons-badges-alerts-component-gallery/README.md), is complete and deployed at [03-buttons-badges-alerts-component.vercel.app](https://03-buttons-badges-alerts-component.vercel.app). Its production deployment currently requires Vercel authentication. Later roadmap entries are planned projects.

## Project home page previews

### 01 - Bootstrap starter and profile card

![Home page screenshot of the developer profile card](projects/01-bootstrap-starter-and-profile-card/screenshots/home.png)

[Open the project README](projects/01-bootstrap-starter-and-profile-card/README.md)

### 02 - Responsive grid photo gallery

![Home page screenshot of the responsive grid photo gallery](projects/02-responsive-grid-photo-gallery/screenshots/home.png)

[Open the project README](projects/02-responsive-grid-photo-gallery/README.md)

### 03 - Buttons, badges, alerts, and component gallery

![Home page screenshot of the buttons, badges, and alerts component gallery](projects/03-buttons-badges-alerts-component-gallery/screenshots/home.png)

[Open the project README](projects/03-buttons-badges-alerts-component-gallery/README.md)

[Browse the project directory](projects/03-buttons-badges-alerts-component-gallery/)

### 04 - Responsive portfolio landing page

![Home page screenshot of the responsive portfolio landing page](projects/04-responsive-portfolio-landing-page/screenshots/home-desktop.png)

[Open the project README](projects/04-responsive-portfolio-landing-page/README.md) | [Browse the project directory](projects/04-responsive-portfolio-landing-page/) | [Live demo](https://04-responsive-portfolio-landing-pag.vercel.app)

### 05 - Multipage navbar and layout

![Studio Workbench project home page showing the overview dashboard](projects/05-multipage-navbar-and-layout/screenshots/home-desktop.png)

[Open the project README](projects/05-multipage-navbar-and-layout/README.md) | [Browse the project directory](projects/05-multipage-navbar-and-layout/) | [Live demo](https://05-multipage-navbar-and-layout.vercel.app)

### 06 - Blog and article layout

![The Margin blog home page](projects/06-blog-and-article-layout/screenshots/home-desktop.jpg)

[Open the project README](projects/06-blog-and-article-layout/README.md) | [Browse the project directory](projects/06-blog-and-article-layout/) | [Live demo](https://06-blog-and-article-layout.vercel.app)

## Learning roadmap

### Beginner: layout and core components

1. **[Bootstrap starter and profile card](projects/01-bootstrap-starter-and-profile-card/README.md)** - project structure, containers, buttons, cards, and spacing utilities. **Complete.**
2. **[Responsive grid photo gallery](projects/02-responsive-grid-photo-gallery/README.md)** - rows, columns, breakpoints, gutters, responsive images, category filters, and an accessible photo viewer. [Open the live demo](https://responsive-grid-photo-gallery.vercel.app). **Complete and live.**
3. **[Buttons, badges, alerts, and component gallery](projects/03-buttons-badges-alerts-component-gallery/README.md)** - Bootstrap button variants, badge patterns, dismissible alerts, React state, and accessibility. [Live demo](https://03-buttons-badges-alerts-component.vercel.app) (Vercel sign-in required). **Complete.**
4. **[Responsive portfolio landing page](projects/04-responsive-portfolio-landing-page/README.md)** - React components, Bootstrap responsive columns and utilities, mobile navigation, accessible same-page links, and scoped CSS Modules. [Browse project files](projects/04-responsive-portfolio-landing-page/). [Live demo](https://04-responsive-portfolio-landing-pag.vercel.app). **Complete and live.**
5. **[Multipage navbar and layout](projects/05-multipage-navbar-and-layout/README.md)** - responsive React and Bootstrap dashboard with same-page section navigation, mobile menu, active section states, and accessible layout. [Browse project files](projects/05-multipage-navbar-and-layout/). [Live demo](https://05-multipage-navbar-and-layout.vercel.app). **Complete and live.**
6. **[Blog and article layout](projects/06-blog-and-article-layout/README.md)** - an editorial journal with a featured essay, searchable and filterable story archive, in-page article reader, and newsletter form demo. [Browse project files](projects/06-blog-and-article-layout/). [Live demo](https://06-blog-and-article-layout.vercel.app). **Complete and live.**
7. **[Pricing, FAQ, and testimonials](projects/07-pricing-faq-and-testimonials/README.md)** - responsive plan comparison, monthly and yearly billing toggle, illustrative customer stories, and an accessible FAQ accordion. [Browse project files](projects/07-pricing-faq-and-testimonials/). [Live demo](https://07-pricing-faq-and-testimonials.vercel.app/). **Complete and live.**
8. **[Contact form with validation](projects/08-contact-form-with-validation/README.md)** - controlled React inputs, clear client-side validation, accessible field errors, and a responsive Bootstrap layout. [Browse project files](projects/08-contact-form-with-validation/). [Live demo](https://08-contact-form-with-validation.vercel.app/). **Complete and live.**

### Intermediate: application screens and state

9. **[Login and registration screens](projects/09-login-and-registration-screens/README.md)** - responsive React and Bootstrap account forms, accessible client-side validation, password visibility and guidance, and frontend-only completion feedback. [Project directory](projects/09-login-and-registration-screens/). [Live demo](https://09-login-and-registration-screens.vercel.app/). **Complete and live.**
10. **[Responsive dashboard cards](projects/10-responsive-dashboard-cards/README.md)** - a responsive team overview with period-aware metrics, an SVG momentum chart, a weekly goal card, and filterable activity. [Project directory](projects/10-responsive-dashboard-cards/). [Live demo](https://10-responsive-dashboard-cards.vercel.app/). **Complete and live.**
11. **[Admin dashboard with sidebar](projects/11-admin-dashboard-with-sidebar/README.md)** - a responsive operations workspace with a collapsible sidebar, interactive metrics, recent activity, searchable project management, team filters, local project creation, and CSV export. [Project directory](projects/11-admin-dashboard-with-sidebar/). [Live demo](https://11-admin-dashboard-with-sidebar.vercel.app/). **Complete and live.**
12. **[Searchable and sortable data table](projects/12-searchable-sortable-data-table/README.md)** - Bootstrap responsive tables, search, status and category filters, sortable columns, and pagination. [Project directory](projects/12-searchable-sortable-data-table/). [Live demo](https://12-searchable-sortable-data-table.vercel.app/). **Complete and live.**
13. **Product catalog with filters** - product cards, category filters, sorting, and responsive grids.
14. **Shopping cart and checkout** - cart state, quantity controls, totals, and checkout form structure.
15. **Complete ecommerce storefront** - combine product browsing, details, cart, and reusable page sections.
16. **Event registration and ticket form** - multi-section forms, selection controls, and confirmation states.
17. **Travel booking interface** - search panels, result cards, filters, and booking summaries.
18. **Recipe search API app** - loading, success, empty, and error states while displaying remote data.

### Advanced: reusable systems and larger interfaces

19. **Weather dashboard API app** - API data, loading states, responsive summaries, and forecast cards.
20. **Task manager with local storage** - create, update, complete, filter, and persist tasks in the browser.
21. **Kanban project board** - columns, task cards, status changes, and board-level state.
22. **Responsive chat interface** - conversation lists, message history, composer layout, and small-screen behavior.
23. **Invoice and expense tracker** - structured forms, totals, status labels, and summary tables.
24. **Analytics dashboard with charts** - data summaries, chart layouts, filters, and readable visual hierarchy.
25. **Light and dark theme switcher** - theme tokens, CSS variables, persistence, and contrast checks.
26. **Reusable Bootstrap React components** - shared buttons, cards, fields, alerts, and component variants.
27. **Accessible component patterns** - keyboard interaction, focus visibility, semantic markup, and accessible form feedback.
28. **Custom Bootstrap theme and design system** - customize theme colors, spacing, typography, and reusable design rules.
29. **Responsive performance and image gallery** - image sizing, responsive layouts, lazy loading, and performance-minded UI.
30. **SaaS dashboard UI with simulated account states** - demonstrate signed-in and signed-out screens with a clearly labeled client-side demo flow.
31. **Project management dashboard UI** - combine dashboard, boards, tasks, filters, and API-ready frontend screens.
32. **Advanced product-platform capstone** - combine reusable components, navigation, forms, data views, theming, and accessibility.

## Project 07 preview

![Tandem Plans pricing comparison on desktop](projects/07-pricing-faq-and-testimonials/screenshots/desktop-pricing.png)

[Project README](projects/07-pricing-faq-and-testimonials/README.md) | [Project directory](projects/07-pricing-faq-and-testimonials/) | [Live demo](https://07-pricing-faq-and-testimonials.vercel.app/)

### Project 08 - Common Ground Studio Contact Form

![Common Ground Studio contact form home page](projects/08-contact-form-with-validation/screenshots/home-desktop.png)

[Project README](projects/08-contact-form-with-validation/README.md) | [Project directory](projects/08-contact-form-with-validation/) | [Live demo](https://08-contact-form-with-validation.vercel.app/)

### Project 09 - Luma Access Login and Registration

![Luma Access sign-in screen on desktop](projects/09-login-and-registration-screens/screenshots/home-desktop.png)

[Project README](projects/09-login-and-registration-screens/README.md) | [Project directory](projects/09-login-and-registration-screens/) | [Live demo](https://09-login-and-registration-screens.vercel.app/)

### Project 10 - Fieldnote Responsive Dashboard Cards

![Fieldnote team dashboard showing responsive summary cards, weekly momentum, and recent activity](projects/10-responsive-dashboard-cards/screenshots/home-desktop.jpg)

[Project README](projects/10-responsive-dashboard-cards/README.md) | [Project directory](projects/10-responsive-dashboard-cards/) | [Live demo](https://10-responsive-dashboard-cards.vercel.app/)

### Project 11 - Orbit Admin Dashboard with Sidebar

![Orbit admin dashboard showing its responsive sidebar, KPI cards, growth chart, and recent activity](projects/11-admin-dashboard-with-sidebar/screenshots/home-desktop.jpg)

[Project README](projects/11-admin-dashboard-with-sidebar/README.md) | [Project directory](projects/11-admin-dashboard-with-sidebar/) | [Live demo](https://11-admin-dashboard-with-sidebar.vercel.app/)

### Project 12 - Index Searchable Data Table

![Index searchable data table on desktop](projects/12-searchable-sortable-data-table/screenshots/home-desktop.jpg)

[Project README](projects/12-searchable-sortable-data-table/README.md) | [Project directory](projects/12-searchable-sortable-data-table/) | [Live demo](https://12-searchable-sortable-data-table.vercel.app/)

API and account examples are for learning. Any project that uses a mock flow or browser storage will say so clearly; it should not be treated as production authentication or secure data storage.

## Running a project

Open a terminal in the project directory you want to run. Each app is independent, so install its dependencies from that directory.

```bash
cd projects/01-bootstrap-starter-and-profile-card
npm install
npm run dev
```

Vite prints a local development URL. Open it in a browser, edit the app, and the page will refresh as you work. When a project is ready for a production build, run:

```bash
npm run build
npm run preview
```

Requirements: a current Node.js LTS release, npm, and a modern web browser. Check a project's own README for any extra setup, environment variables, or API requirements.

## Suggested way to learn

1. Work through the roadmap in order, especially if you are new to responsive design or React state.
2. Run each project locally before changing it.
3. Resize the browser and test both narrow and wide screens.
4. Change a color, spacing value, or content item to see which Bootstrap class controls it.
5. Complete the exercises or extensions included with a project before moving on.
6. Keep API keys out of source control. Use a local environment file only when a project requires one, and follow its README.

## License

This repository is released under the MIT License. See [LICENSE](LICENSE) for the full terms.
