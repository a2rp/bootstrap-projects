# Common Ground Studio Contact Form

A responsive contact form for a fictional independent studio. It helps a visitor share a project idea through a short, guided form, then gives clear feedback when an entry needs attention.

## Live demo

[Live demo: open the contact form](https://08-contact-form-with-validation.vercel.app/)

The production URL was checked without signing in. The form is a front-end demonstration: validation runs in the browser, and a successful check does not send or store the entered information.

## Who this project is for

This project is for people learning React forms, Bootstrap layout, CSS Modules, and accessible client-side validation. It is also a reference for creating a calm, usable contact experience that explains each field and makes errors easy to fix.

## What you can explore

- Enter a name, email address, enquiry topic, and project message.
- Submit an empty or incomplete form to see focused, field-level validation feedback.
- Use an invalid email or a message shorter than 20 characters to see specific guidance.
- Complete every field to see the local-only confirmation, then edit or restart the form.
- Use the same-page Contact and About links, keyboard focus styles, and the floating scroll-to-top control.
- Resize the page to see the layout change from two columns to a single column.

## What the technologies demonstrate

- **React** composes the header, contact section, About section, footer, and scroll control. The form uses `useState` for field values, validation messages, and its confirmation state. A small validation function checks required values, basic email shape, and a 20-character message minimum.
- **Bootstrap 5** supplies the responsive form layout. The contact area uses `container-fluid`, `row`, `col-lg-6`, and gutter classes; form fields use Bootstrap's `form-control`, `form-select`, and `form-label` patterns.
- **CSS Modules** keep the Home, About, Header, Footer, and GoToTop styles alongside their components. `src/index.css` defines the project palette and shared element defaults.
- **React Icons** provides consistent icons for contact details, links, confirmation, and the scroll control. Decorative icons are hidden from assistive technology, while icon-only controls have accessible names.
- **Vite** runs the development server and creates the production bundle. Builds target ES2019 and source maps are disabled.

## Validation and accessibility

Every field has a visible label. Invalid controls expose `aria-invalid` and an associated error message, and submitting an invalid form moves focus to the first field that needs attention. The form announces its validation summary and success confirmation. A skip link, semantic landmarks, visible focus indicators, reduced-motion handling, and responsive layouts support keyboard and small-screen use.

## Run locally

From this directory:

```bash
npm install
npm run dev
```

Build and preview the production version with:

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
    home/
  App.jsx
  App.styled.css
  index.css
  main.jsx
```

This is a single-page project. The header links scroll to sections on the same page; the project has no router or separate routes.

## Screenshots

These screenshots were captured from the public production site with headless Chromium.

### Contact form

![Common Ground Studio contact form on desktop](screenshots/home-desktop.png)

![Common Ground Studio contact form on a mobile screen](screenshots/home-mobile.png)

![Validation errors shown beside the fields that need attention](screenshots/validation-errors.png)

![Successful local-only form confirmation](screenshots/success-confirmation.png)

### About and page controls

![About section with the scroll-to-top button visible](screenshots/about-desktop.png)

![Floating scroll-to-top button after moving down the page](screenshots/scroll-to-top-visible.png)
