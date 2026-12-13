# Developer Profile Card

A responsive, single-page developer profile built with React, Bootstrap, and Vite. It introduces Ashish Ranjan, shows a compact profile card, and provides direct links to his work and social profiles. Bootstrap supplies the navbar, containers, card, button, and badge building blocks; CSS Modules provide the visual theme and responsive details.

## Home page preview

![Screenshot of the developer profile card home page](screenshots/home.png)

This project has **one page and no routes**. Home and About are sections on that same page, connected with smooth anchor links. It is a small front-end project, not a full-stack application.

## Live site

[Open the production deployment](https://01-bootstrap-starter-and-profile-ca.vercel.app/)

Next step: review the Vercel Deployment Protection setting and enable public visitor access. The production URL currently requires Vercel sign-in.

## Features

- Responsive hero and profile card
- Home and About sections on one page
- Working same-page navigation and a scroll-to-top button
- Profile, portfolio, email, and social links
- Keyboard-visible focus styles and reduced-motion support
- Browser title, favicon, and Open Graph and Twitter sharing metadata

## Run locally

You need Node.js and npm installed.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. The development server reloads the page when you edit a file.

## Useful commands

```bash
npm run lint      # check JavaScript and React code
npm run build     # create the production build in dist/
npm run preview   # preview the production build locally
```

Bootstrap is installed as a project dependency and its CSS is imported in `src/main.jsx`. This page does not need the Bootstrap JavaScript bundle.

## Project structure

```text
public/
  favicon.ico     # browser tab icon
  logo.png        # small brand mark
  profile.png     # profile brand artwork
  preview.png     # social sharing image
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
```

Each component or section has its own `index.jsx` and `styles.module.css`. `App.jsx` composes the single page. There is no routing package or route configuration.

## Personalize the profile

- Update the name, role, introduction, location, and technology labels in `src/pages/home/index.jsx`.
- Update the About copy and profile links in `src/pages/about/index.jsx`.
- Replace the image files in `public/` and update the matching metadata in `index.html` when using different assets.
- Change shared colors in `src/index.css`.

## Accessibility notes

Use the Tab key to move through links and buttons. Focus indicators remain visible, images have alternative text, and reduced-motion preferences turn off smooth scrolling and animated transitions.

## License

This project is provided under the MIT License. See [LICENSE](../../LICENSE) in the repository root.
