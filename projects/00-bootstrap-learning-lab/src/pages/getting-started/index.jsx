import {
    FiArrowDownRight,
    FiArrowRight,
    FiBookOpen,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiLayers,
    FiPackage,
    FiSmartphone,
    FiZap,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import { bootstrapSections } from "../../data/bootstrapSections.js";
import styles from "./styles.module.css";

const section = bootstrapSections.find((item) => item.slug === "getting-started");

const topics = {
    introduction: "Understand what Bootstrap provides and how its CSS classes fit into a page.",
    download: "Choose CDN files or install Bootstrap from a package manager.",
    contents: "Learn what is included in the compiled CSS and JavaScript files.",
    "browsers-and-devices": "Check responsive behavior and supported browsers and devices.",
    javascript: "See which interactive Bootstrap components need JavaScript.",
    "build-tools": "Prepare a local workflow for compiling and customizing Bootstrap.",
    webpack: "Connect Bootstrap styles and scripts to a Webpack build.",
    parcel: "Start a Bootstrap project with Parcel and its zero-config workflow.",
    vite: "Use Bootstrap in a fast Vite development project.",
    accessibility: "Build pages that work with keyboards, screen readers, and assistive settings.",
    "responsive-font-sizes": "See how Bootstrap adjusts heading sizes across screen widths.",
    "right-to-left-support": "Configure Bootstrap for right-to-left languages and layouts.",
};

const cdnExample = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>My first Bootstrap page</title>
    <link
      href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css"
      rel="stylesheet"
      integrity="sha384-yEPZ7jP9S0QKiUQ0m3jjsO4ProIW7wvR9gXkI7JOGa2XVsw53Yke2bsdkBbjmmiX"
      crossorigin="anonymous"
    >
  </head>
  <body>
    <main class="container py-5">
      <p class="text-primary fw-semibold">MY FIRST BOOTSTRAP PAGE</p>
      <h1 class="display-5 fw-bold">A page that starts small</h1>
      <p class="lead">Bootstrap gives this page useful layout and text classes.</p>
      <a class="btn btn-primary" href="#learn">Start learning</a>
    </main>
  </body>
</html>`;

const reactInstallExample = `npm install bootstrap`;

const reactCssExample = `// src/main.jsx
import "bootstrap/dist/css/bootstrap.min.css";
import App from "./App.jsx";

// Render your React app as usual.
// Bootstrap classes are now available in your JSX.`;

const reactJsExample = `// Add this only when you need Bootstrap JavaScript plugins.
import "bootstrap/dist/js/bootstrap.bundle.min.js";`;

const classExample = `<main className="container py-5">
  <div className="row g-4 align-items-center">
    <div className="col-12 col-lg-7">
      <p className="text-uppercase small fw-semibold text-primary">
        Learn by building
      </p>
      <h1 className="display-5 fw-bold">Bootstrap helps you build responsive pages</h1>
      <p className="lead">Compose small classes to control layout, spacing, and appearance.</p>
      <button className="btn btn-primary" type="button">Explore lessons</button>
    </div>
    <div className="col-12 col-lg-5">
      <div className="p-4 border rounded-3 shadow-sm">A responsive content card</div>
    </div>
  </div>
</main>`;

const responsiveExample = `<div className="container">
  <div className="row g-3">
    <div className="col-12 col-md-6 col-lg-4">First card</div>
    <div className="col-12 col-md-6 col-lg-4">Second card</div>
    <div className="col-12 col-md-6 col-lg-4">Third card</div>
  </div>
</div>`;

const exerciseAnswer = `<div className="container py-5">
  <h2 className="mb-4">Choose a lesson</h2>
  <div className="row g-3">
    <div className="col-12 col-md-6 col-xl-4">
      <article className="card h-100">
        <div className="card-body">
          <h3 className="h5 card-title">Layout</h3>
          <p className="card-text">Build pages with containers and the grid.</p>
          <a className="btn btn-outline-primary" href="#layout">Open lesson</a>
        </div>
      </article>
    </div>
  </div>
</div>`;

const CodeBlock = ({ label, children }) => (
    <div className={styles.codeBlock}>
        <div className={styles.codeHeader}>
            <span>{label}</span>
            <FiCode aria-hidden="true" />
        </div>
        <pre>
            <code>{children}</code>
        </pre>
    </div>
);

const GettingStarted = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <span>Getting started</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiZap aria-hidden="true" /> BOOTSTRAP FOUNDATIONS
                    </p>
                    <h1>Getting started with Bootstrap</h1>
                    <p className={styles.heroText}>
                        Learn how to add Bootstrap to a page, use its classes, and build a
                        responsive first layout. Start with plain HTML or use the Vite and React
                        setup shown below.
                    </p>
                    <div className={styles.heroActions}>
                        <a className={styles.primaryButton} href="#first-page">
                            Build your first page <FiArrowDownRight aria-hidden="true" />
                        </a>
                        <a
                            className={styles.secondaryButton}
                            href="https://getbootstrap.com/docs/5.3/getting-started/introduction/"
                            rel="noreferrer"
                            target="_blank"
                        >
                            Official introduction <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div aria-label="Bootstrap learning path" className={styles.heroCard}>
                    <div className={styles.heroCardIcon}>
                        <FiLayers aria-hidden="true" />
                    </div>
                    <p className={styles.heroCardLabel}>A simple learning path</p>
                    <ol>
                        <li>
                            <span>01</span> Add Bootstrap CSS
                        </li>
                        <li>
                            <span>02</span> Compose layout classes
                        </li>
                        <li>
                            <span>03</span> Add components and utilities
                        </li>
                        <li>
                            <span>04</span> Test at different widths
                        </li>
                    </ol>
                </div>
            </header>

            <div className={styles.quickFacts}>
                <div>
                    <FiPackage aria-hidden="true" />
                    <span>
                        <strong>CSS first</strong> Classes style your HTML
                    </span>
                </div>
                <div>
                    <FiSmartphone aria-hidden="true" />
                    <span>
                        <strong>Mobile first</strong> Responsive by design
                    </span>
                </div>
                <div>
                    <FiBookOpen aria-hidden="true" />
                    <span>
                        <strong>Learn by doing</strong> Build one section at a time
                    </span>
                </div>
            </div>

            <section aria-labelledby="bootstrap-basics" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>01 / THE BASICS</p>
                    <h2 id="bootstrap-basics">What Bootstrap does</h2>
                    <p>
                        Bootstrap is a front-end toolkit. Its CSS gives you ready-made classes for
                        layout, spacing, text, colors, forms, and components. You add those classes
                        to normal HTML elements, so the page structure remains yours.
                    </p>
                </div>

                <div className={styles.basicsGrid}>
                    <article className={styles.infoCard}>
                        <span className={styles.infoIcon}>
                            <FiCode aria-hidden="true" />
                        </span>
                        <h3>Classes describe the appearance</h3>
                        <p>
                            For example, <code>container</code> gives content a responsive width,
                            <code> row</code> starts a grid row, and <code>p-3</code> adds padding.
                        </p>
                    </article>
                    <article className={styles.infoCard}>
                        <span className={styles.infoIcon}>
                            <FiZap aria-hidden="true" />
                        </span>
                        <h3>CSS and JavaScript are separate</h3>
                        <p>
                            Most styling classes work with Bootstrap CSS alone. Interactive features
                            such as dropdowns and modals also need Bootstrap JavaScript.
                        </p>
                    </article>
                    <article className={styles.infoCard}>
                        <span className={styles.infoIcon}>
                            <FiSmartphone aria-hidden="true" />
                        </span>
                        <h3>Responsive behavior uses breakpoints</h3>
                        <p>
                            A class like <code>col-md-6</code> applies from the medium breakpoint
                            upward. Combine it with <code>col-12</code> for full-width small
                            screens.
                        </p>
                    </article>
                </div>
            </section>

            <section aria-labelledby="choose-setup" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>02 / PICK A SETUP</p>
                    <h2 id="choose-setup">Choose how to add Bootstrap</h2>
                    <p>
                        Use a CDN when you want to try a small HTML example quickly. Use npm when
                        Bootstrap belongs to a project that already has a build tool such as Vite.
                    </p>
                </div>

                <div className={styles.setupGrid}>
                    <article className={styles.setupCard}>
                        <div className={styles.cardHeading}>
                            <span className={styles.cardIcon}>
                                <FiExternalLink aria-hidden="true" />
                            </span>
                            <div>
                                <p>OPTION A</p>
                                <h3>Try a CDN</h3>
                            </div>
                        </div>
                        <p>
                            A CDN loads Bootstrap files from a hosted address. It is convenient for
                            a first HTML experiment because there is no install step.
                        </p>
                        <CodeBlock label="index.html">{cdnExample}</CodeBlock>
                        <div className={styles.note}>
                            <FiCheck aria-hidden="true" />
                            <p>
                                The viewport meta tag helps the layout use the device width. The
                                bundle script is optional unless you use interactive Bootstrap
                                components.
                            </p>
                        </div>
                    </article>

                    <article className={styles.setupCard}>
                        <div className={styles.cardHeading}>
                            <span className={styles.cardIcon}>
                                <FiPackage aria-hidden="true" />
                            </span>
                            <div>
                                <p>OPTION B</p>
                                <h3>Install with npm</h3>
                            </div>
                        </div>
                        <p>
                            For a Vite or React project, install Bootstrap into the project and
                            import its CSS from your entry file.
                        </p>
                        <CodeBlock label="Terminal">{reactInstallExample}</CodeBlock>
                        <CodeBlock label="src/main.jsx">{reactCssExample}</CodeBlock>
                        <details className={styles.optionalDetails}>
                            <summary>Need dropdowns, modals, or tooltips?</summary>
                            <p>
                                Add the bundled JavaScript only when you need Bootstrap's JavaScript
                                plugins. In React, avoid letting a Bootstrap plugin and React both
                                control the same element's state.
                            </p>
                            <CodeBlock label="src/main.jsx">{reactJsExample}</CodeBlock>
                        </details>
                    </article>
                </div>
            </section>

            <section aria-labelledby="first-page" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>03 / FIRST EXAMPLE</p>
                    <h2 id="first-page">Build a responsive page section</h2>
                    <p>
                        Bootstrap classes can be combined directly on elements. Read the example
                        from the outside in: container, row, columns, then spacing and appearance.
                    </p>
                </div>

                <div className={styles.exampleLayout}>
                    <div className={styles.examplePreview}>
                        <div className={styles.previewTopline}>
                            <span>LIVE CLASS COMBINATION</span>
                            <span className={styles.previewDot} />
                        </div>
                        <div className={styles.previewContent}>
                            <span className={styles.previewPill}>LEARN BY BUILDING</span>
                            <h3>Make a clear first impression.</h3>
                            <p>
                                A container keeps content readable. The grid aligns the text and
                                card, and the button uses Bootstrap's component styles.
                            </p>
                            <button className={styles.demoButton} type="button">
                                Explore lessons <FiArrowRight aria-hidden="true" />
                            </button>
                        </div>
                        <div className={styles.previewCard}>
                            <span className={styles.previewCardIcon}>
                                <FiCheck aria-hidden="true" />
                            </span>
                            <div>
                                <strong>Responsive structure</strong>
                                <span>
                                    One column on small screens, two columns on wide screens.
                                </span>
                            </div>
                        </div>
                    </div>
                    <CodeBlock label="React JSX">{classExample}</CodeBlock>
                </div>

                <div className={styles.breakpointExample}>
                    <div>
                        <span className={styles.infoIcon}>
                            <FiSmartphone aria-hidden="true" />
                        </span>
                        <h3>Understand the responsive classes</h3>
                        <p>
                            <code>col-12</code> means the item spans all 12 grid columns by default.{" "}
                            <code>col-md-6</code> makes it half width from the medium breakpoint.{" "}
                            <code>col-lg-4</code> makes it one third width on large screens.
                        </p>
                    </div>
                    <CodeBlock label="Three responsive cards">{responsiveExample}</CodeBlock>
                </div>
            </section>

            <section aria-labelledby="css-js" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>04 / KNOW THE DIFFERENCE</p>
                    <h2 id="css-js">When do you need Bootstrap JavaScript?</h2>
                    <p>
                        The visual classes and the interactive plugins solve different jobs. Start
                        with CSS, then add JavaScript only for behaviors that need it.
                    </p>
                </div>
                <div className={styles.behaviorGrid}>
                    <article className={styles.behaviorCard}>
                        <span className={styles.behaviorLabel}>CSS IS ENOUGH</span>
                        <h3>Static styles and layout</h3>
                        <ul>
                            <li>
                                <FiCheck aria-hidden="true" /> Grid, containers, and breakpoints
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Colors, spacing, borders, and text
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Buttons, cards, and form appearance
                            </li>
                        </ul>
                    </article>
                    <article className={styles.behaviorCard}>
                        <span className={styles.behaviorLabel}>JAVASCRIPT PLUGIN</span>
                        <h3>Behavior that changes state</h3>
                        <ul>
                            <li>
                                <FiArrowRight aria-hidden="true" /> Open and close a dropdown or
                                modal
                            </li>
                            <li>
                                <FiArrowRight aria-hidden="true" /> Expand a collapse panel or
                                accordion
                            </li>
                            <li>
                                <FiArrowRight aria-hidden="true" /> Move a carousel between slides
                            </li>
                        </ul>
                    </article>
                </div>
                <p className={styles.callout}>
                    <strong>React note:</strong> Bootstrap's CSS classes work naturally in JSX with{" "}
                    <code>className</code>. For interactive behavior, prefer React state or a React
                    component library when it gives your app clearer state ownership.
                </p>
            </section>

            <section aria-labelledby="practice" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>05 / PRACTICE</p>
                    <h2 id="practice">Try it yourself, then compare</h2>
                    <p>
                        Make a one-card lesson panel that fills the screen on mobile, half the row
                        on medium screens, and one third on extra-large screens.
                    </p>
                </div>
                <div className={styles.exerciseGrid}>
                    <article className={styles.exerciseCard}>
                        <span className={styles.exerciseNumber}>EXERCISE 01</span>
                        <h3>Build a responsive lesson card</h3>
                        <ol>
                            <li>Wrap the content in a Bootstrap container and row.</li>
                            <li>Use responsive column classes for the card.</li>
                            <li>Add a card title, short description, and button.</li>
                            <li>Use a gutter class so cards do not touch each other.</li>
                        </ol>
                        <details className={styles.answerDetails}>
                            <summary>Show a worked answer</summary>
                            <CodeBlock label="React JSX solution">{exerciseAnswer}</CodeBlock>
                            <p>
                                Try changing <code>col-xl-4</code> to <code>col-lg-4</code> and
                                resize the browser. The layout will switch at a different
                                breakpoint.
                            </p>
                        </details>
                    </article>
                    <aside className={styles.challengeCard}>
                        <span className={styles.challengeIcon}>
                            <FiZap aria-hidden="true" />
                        </span>
                        <p className={styles.exerciseNumber}>SMALL CHALLENGE</p>
                        <h3>Make it your own</h3>
                        <p>
                            Add a second card. Give one card a light background, add a badge, and
                            make both buttons align at the bottom using <code>h-100</code> and flex
                            utilities.
                        </p>
                        <p className={styles.challengeHint}>
                            Hint: try <code>card h-100</code>,{" "}
                            <code>card-body d-flex flex-column</code>, and <code>mt-auto</code> on
                            the button.
                        </p>
                    </aside>
                </div>
            </section>

            <section aria-labelledby="common-mistakes" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>06 / QUICK TROUBLESHOOTING</p>
                    <h2 id="common-mistakes">If the styles do not appear</h2>
                    <p>Check these beginner mistakes before rewriting your markup.</p>
                </div>
                <div className={styles.checkList}>
                    <div>
                        <FiCheck aria-hidden="true" />
                        <p>
                            <strong>Confirm the CSS loaded.</strong> Check the stylesheet import or
                            CDN link and inspect the browser console.
                        </p>
                    </div>
                    <div>
                        <FiCheck aria-hidden="true" />
                        <p>
                            <strong>Use the right attribute.</strong> HTML uses <code>class</code>;
                            JSX uses <code>className</code>.
                        </p>
                    </div>
                    <div>
                        <FiCheck aria-hidden="true" />
                        <p>
                            <strong>Check the spelling.</strong> Bootstrap class names use exact
                            names such as <code>text-bg-primary</code> and <code>mb-3</code>.
                        </p>
                    </div>
                    <div>
                        <FiCheck aria-hidden="true" />
                        <p>
                            <strong>Remember the viewport.</strong> Responsive classes with a
                            breakpoint apply at that width and larger.
                        </p>
                    </div>
                    <div>
                        <FiCheck aria-hidden="true" />
                        <p>
                            <strong>Do not expect CSS to run a plugin.</strong> A modal needs a
                            trigger and Bootstrap JavaScript behavior.
                        </p>
                    </div>
                </div>
            </section>

            <section
                aria-labelledby="next-lessons"
                className={`${styles.section} ${styles.nextSection}`}
            >
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>07 / CONTINUE LEARNING</p>
                    <h2 id="next-lessons">Getting started topics</h2>
                    <p>Open a focused lesson when you are ready to go deeper.</p>
                </div>
                <div className={styles.topicGrid}>
                    {section.items.map((topic, index) => (
                        <NavLink className={styles.topicLink} key={topic.to} to={topic.to}>
                            <span className={styles.topicNumber}>
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <span className={styles.topicText}>
                                <strong>{topic.label}</strong>
                                <span>{topics[topic.slug]}</span>
                            </span>
                            <FiArrowRight aria-hidden="true" />
                        </NavLink>
                    ))}
                </div>
            </section>

            <footer className={styles.references}>
                <div>
                    <p className={styles.sectionIndex}>OFFICIAL READING</p>
                    <h2>Continue with Bootstrap documentation</h2>
                    <p>
                        Examples on this page introduce common Bootstrap patterns. Check the
                        official documentation for complete options and version details.
                    </p>
                </div>
                <a
                    href="https://getbootstrap.com/docs/5.3/getting-started/"
                    rel="noreferrer"
                    target="_blank"
                >
                    Bootstrap 5.3 docs <FiExternalLink aria-hidden="true" />
                </a>
            </footer>
        </div>
    </article>
);

export default GettingStarted;
