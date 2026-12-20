# Frame & Field Photo and Video Gallery

Frame & Field is a responsive, single-page gallery built with React, Vite, and Bootstrap. It presents a small collection of landscapes, architecture, travel photographs, and a short video.

This is a frontend demo. It has no backend, account system, upload feature, or remote media service. The displayed photos, video, and video poster are stored in this project and load from local paths.

## Features

- Responsive Bootstrap navigation that closes after choosing a section on mobile
- Hero section with a local gallery image
- Category filters for all media, photos, videos, nature, travel, and architecture
- Result counts for each category
- Responsive Bootstrap media grid with descriptive captions and accessible controls
- Bootstrap lightbox modal for viewing photos
- Native video player with controls for the local MP4 sample
- Keyboard dismissal and backdrop dismissal for the modal
- Bootstrap utility classes and Bootstrap Icons without a custom stylesheet

## Technology

- **React** manages the filter selection, selected media, and reusable UI components.
- **Vite** runs the local development server and creates the production build.
- **Bootstrap 5** provides the responsive grid, navbar, buttons, cards, and modal.
- **Bootstrap Icons** provides the interface and media icons.
- **JavaScript modules** hold the gallery and site content.
- **HTML video** plays the bundled MP4 using native browser controls.

## Run locally

Open a terminal in this project folder and install its dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Use the local URL printed in the terminal. Run the checks and create a production build with:

```bash
npm run lint
npm run build
```

Vite writes the production files to `dist/`.

## Local media

The gallery reads media from the `public/` folder. Vite serves these assets from the site root, so a file in `public/media/images/` is referenced as `/media/images/file-name.jpg`.

```text
public/
  media/
    images/    Gallery photographs
    posters/   Local video poster image
    videos/    Local MP4 video
```

When adding media, put the file in the matching folder and add its local path, type, category, caption, and accessible alt text to `src/data/galleryData.js`. Large video files can increase repository size, so keep demo clips short and compressed.

## Screenshots

### Hero and introduction

![Frame & Field hero section](docs/screenshots/hero.png)

### Filters and responsive media grid

![Gallery filters and media cards](docs/screenshots/gallery.png)

### Photo lightbox

![Photo opened in the Bootstrap lightbox](docs/screenshots/photo-modal.png)

### Video player

![Local video opened in the Bootstrap modal](docs/screenshots/video-modal.png)

### Mobile navigation

![Responsive mobile navigation menu](docs/screenshots/mobile-menu.png)

### Footer and author credit

![Current footer with the Ashish Ranjan profile link](docs/screenshots/footer.png)

## Deployment

- **Live project:** [Open Frame & Field](https://05-bootstrap-photo-video-gallery.vercel.app)

## Sample media credits

The bundled photographs and video poster were downloaded from [Unsplash](https://unsplash.com/license) and are kept as local project files. The short `wildflowers.mp4` demo clip comes from the [MDN CC0 video example](https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4). These assets demonstrate a local-media workflow and are not user uploads.

## Project structure

```text
src/
  components/       Bootstrap navigation, hero, filters, cards, grid, modal, and footer
  data/             Site copy and local media catalogue
  App.jsx           Page layout and filter and modal state
  main.jsx          Bootstrap imports and React entry point
public/
  media/            Local photos, video poster, and MP4 sample
docs/screenshots/   UI screenshots used in this README
```
