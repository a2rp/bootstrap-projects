# Searchable and Sortable Data Table

## Live demo

[Open the public demo](https://12-searchable-sortable-data-table.vercel.app/)

A compact Bootstrap and React example for browsing a small project register. Search the records, filter them by category or status, sort useful columns, and page through the results.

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

## License

This project is part of the [Bootstrap Projects collection](../../README.md) and is covered by the repository [MIT License](../../LICENSE).