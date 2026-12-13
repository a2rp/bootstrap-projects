# Project 10 - Responsive Dashboard Cards

Fieldnote is a single-page team dashboard that turns a few useful signals into an easy-to-scan daily overview. It brings project counts, team activity, work trends, and a weekly goal together in a layout that rearranges for smaller screens.

**Live demo:** [Open Fieldnote](https://10-responsive-dashboard-cards.vercel.app/)

## Who this project is for

This project is for people learning how dashboard interfaces are structured with React and Bootstrap. It is also useful to anyone practicing responsive card grids, small data visualizations, and accessible controls. No account or server is needed to explore it.

## What you can explore

- Four summary cards show active projects, teammates, completed tasks, and focused hours.
- The Week and Month controls update the example totals and the momentum chart together.
- A responsive SVG chart shows weekly progress without requiring a charting library.
- The weekly goal card shows completion progress and reveals a short explanation when opened.
- The recent activity selector filters example updates by task, project, or team.
- Export snapshot opens the browser print dialog so the dashboard can be saved as a PDF.
- The top navigation moves between the dashboard and the About section on the same page.
- A floating, labeled control appears after scrolling and returns the visitor to the top.

The figures and activity are sample content. This interface does not connect to a real account or persist changes.

## Technologies and what they demonstrate

- **React 19** composes the dashboard from small components and keeps the selected reporting period, activity filter, and goal disclosure in state.
- **Bootstrap 5** provides the responsive row and column layout for the summary cards. The cards use a two-column grid at small widths and expand across the row on larger screens.
- **CSS Modules** keep the styles for the header, cards, chart, feed, and page sections scoped to their components. The project has a distinct forest, mint, and lime palette in `src/index.css`.
- **React Icons** provides consistent interface icons with accessible names or hidden decorative labels.
- **Inline SVG** draws the lightweight trend line and circular goal indicator from the example data.
- **Vite** runs the local development server and creates an ES2019 production build with source maps disabled.

## Run locally

Use a current Node.js LTS release and npm.

```bash
npm install
npm run dev
```

Open the local address printed by Vite. To verify the production output, run:

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  components/
    activity-feed/
    focus-card/
    footer/
    go-to-top/
    header/
    stat-card/
    trend-chart/
  pages/
    about/
    home/
```

Each page and component has its own `index.jsx` and `styles.module.css`. `App.jsx` composes the single page. There is no router or route configuration.

## Practice ideas

1. Change the summary data and add a third reporting period.
2. Add a new activity category and make it available in the filter.
3. Replace the sample chart points with data from a small local array.
4. Check the keyboard focus outline and test the controls without a mouse.
5. Add a compact card layout for a screen narrower than 360 pixels.

## License

This project is part of the Bootstrap Projects collection and is released under the repository's MIT License.
