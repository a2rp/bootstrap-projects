# Login and Registration Screens

Luma Access is a responsive, single-page account-form interface built as a frontend learning project. It demonstrates how a sign-in and registration screen can guide people through form entry, explain validation problems, and show a clear completion state.

**Live demo:** [https://09-login-and-registration-screens.vercel.app](https://09-login-and-registration-screens.vercel.app/)

## What the project demonstrates

- A single React page with sign-in and create-account modes. The mode switch changes the visible form without navigating to another route.
- Controlled form inputs and client-side checks for name, email format, minimum password length, and matching confirmation.
- Inline field messages, invalid-field focus, password visibility buttons, and a registration password checklist.
- A simulated password-reset message and form-completion state. Neither action sends data or creates an account.
- Responsive layout built with Bootstrap's container, row, and column utilities, then refined with CSS Modules.
- Accessible labels, keyboard focus indicators, a skip link, live status messages, icon labels, and reduced-motion support.

## Important demo limitation

This is only a browser interface. It has no server, authentication provider, database, email delivery, or session. Form values stay in the current page state and are cleared from the password fields after a successful demo submission. Do not enter real passwords or sensitive personal information.

## Run locally

Use a current Node.js LTS release and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build:

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  components/
    footer/
    goToTop/
    header/
  pages/
    about/
    home/
  App.jsx
  App.styled.css
  index.css
```

Each page or component lives in its own folder with `index.jsx` and `styles.module.css`. `App.jsx` composes the page sections and shared components. There is no router because this project intentionally demonstrates one page with same-page section links.

## Technology notes

- **React** holds the selected form mode, input values, validation messages, and demo feedback in component state.
- **Bootstrap** supplies the responsive grid foundation. The project-specific layout and visual design are written in CSS Modules.
- **CSS Modules** keep styles scoped to the page or component. `src/index.css` defines the reset and Luma's color tokens.
- **React Icons** provides the email, password, visibility, navigation, and status icons.
- **Vite** serves the development app and creates the production bundle targeting ES2019.

## Suggested learning exercises

1. Change the email validation message and test it with an empty value and a malformed address.
2. Add a phone field to the registration mode and provide a clear inline validation message.
3. Adjust the password checklist, then keep its visible guidance and validation rule in agreement.
4. Resize the viewport and verify that the fields, buttons, and About section remain usable without horizontal scrolling.

## Home page preview

![Luma Access sign-in screen on desktop](screenshots/home-desktop.png)

## License

This project is part of the Bootstrap Projects collection and is released under the repository's MIT License. See the [LICENSE](../../LICENSE).
