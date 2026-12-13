# Searchable and Sortable Data Table

## Live demo

[Open the public demo](https://12-searchable-sortable-data-table.vercel.app/)

A compact Bootstrap and React example for browsing a small project register. Search the records, filter them by category or status, sort useful columns, and page through the results.

## Project and learner goals

This project is for people learning how Bootstrap can make a real data view responsive without replacing React. The sample registry contains project names, owners, teams, categories, statuses, and updated dates. It demonstrates a common work task: quickly find a record, narrow the list, compare a column, and move through the results.

The page stays deliberately focused. It has one Records section and one short About section, no backend, sign-in flow, or separate routes.

## How the technologies are used

- **Bootstrap 5:** `src/main.jsx` imports Bootstrap's stylesheet. The table component uses `row` and `col` for its toolbar, `input-group` and `form-control` for search, `form-select` for category and page size, `table-responsive` and `table-hover` for the table, `badge` for status and category, and `pagination` for page controls. Try narrowing the browser to see the responsive table keep its own horizontal scroll.
- **React:** `src/components/data-table/index.jsx` keeps the search text, selected filters, sort direction, current page, and page size in component state. `useMemo` derives the matching, ordered rows. For example, entering `Operations` narrows the list, and changing the status filter narrows that result again.
- **CSS Modules:** `styles.module.css` files style each component without placing its class names in the global namespace. `src/index.css` holds shared reset styles and the palette variables such as `--accent`, `--paper`, and `--line`.
- **Accessibility:** the search input has a visible label for assistive technology, status filters expose their pressed state, sortable table headers expose `aria-sort`, and previous or next buttons are disabled at the ends of pagination. The table has a clear empty state when no records match.
- **React Icons:** `react-icons` supplies the search, filter, sort, and page direction icons. Each icon is decorative next to text or has an accessible name on its control.
- **Vite:** Vite runs the local development server and produces the production build. `vite.config.js` targets ES2019 and disables source maps.

## What you can try

- Search by project name, owner, team, or record ID.
- Filter with the status buttons and category select.
- Sort the Name, Owner, or Updated columns in ascending or descending order.
- Change the page size and move between pages.
- Use the clear-filter action or empty state to return to the full list.
- Resize the browser and use the table's horizontal scroll on narrow screens.

The sample list is held in the React app. It does not send data to a server or require an account.

## Run locally

Use Node.js and npm, then run these commands from this directory:

```bash
npm install
npm run dev
```

For a production build and local preview:

```bash
npm run build
npm run preview
```

## Technologies demonstrated

- **Bootstrap 5** provides the responsive table, grid helpers, input group, form controls, badges, buttons, and pagination styles.
- **React** stores search, filter, sort, and page state, then derives the visible records from that state.
- **CSS Modules** add the project-specific palette and details while keeping component styles scoped.
- **React Icons** provide the search, filter, sort, and pagination icons.
- **Vite** serves the development app and builds the production files for ES2019 browsers.

## Project structure

```text
src/
  components/
    data-table/
    footer/
    go-to-top/
    header/
  pages/
    about/
    home/
  App.jsx
  App.styled.css
  index.css
```

The Records and About areas are sections on one page. The header links scroll to those sections; there is no router.

## Practice ideas

1. Search for `IDX-1043`, then search for a team such as `Operations`.
2. Filter to `Review`, then sort by Owner.
3. Change the page size to 12 and compare the page count.
4. Add a record to the sample array and confirm that search, filters, and sorting include it.
5. Try the controls at a narrow viewport and check that keyboard focus remains visible.

## Screenshots

These images are captures of the deployed demo. On mobile, the table keeps its own horizontal scroll area so all columns remain available without widening the page.

### Records table - desktop

![Searchable data table on desktop](screenshots/home-desktop.jpg)

### Status filter - desktop

![Data table filtered to in-progress records](screenshots/filtered-table-desktop.jpg)

### Empty search results - desktop

![Empty state after a search with no matching records](screenshots/empty-state-desktop.jpg)

### About section - desktop

![About section describing the data table demo](screenshots/about-desktop.jpg)

### Records table - mobile

![Responsive data table on a narrow mobile viewport](screenshots/table-mobile.jpg)

### About section - mobile

![About section and learning cards on a mobile viewport](screenshots/about-mobile.jpg)
## License

This project is part of the [Bootstrap Projects collection](../../README.md) and is covered by the repository [MIT License](../../LICENSE).
