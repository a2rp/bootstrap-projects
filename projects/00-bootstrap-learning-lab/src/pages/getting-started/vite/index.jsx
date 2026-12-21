import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiFileText,
    FiPackage,
    FiPlay,
    FiSettings,
    FiZap,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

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

const installCommands = `npm create vite@latest my-bootstrap-app -- --template vanilla
cd my-bootstrap-app
npm install
npm install bootstrap @popperjs/core
npm install -D sass`;

const packageScripts = `{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}`;

const viteConfig = `import { defineConfig } from "vite";

export default defineConfig({
  server: {
    port: 5173,
    open: true,
  },
  build: {
    outDir: "dist",
    sourcemap: false,
  },
});`;

const htmlEntry = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bootstrap with Vite</title>
  </head>
  <body>
    <main class="container py-5">
      <p class="text-uppercase fw-semibold text-primary">Vite starter</p>
      <h1 class="display-5 fw-bold">Hello, Bootstrap and Vite!</h1>
      <p class="lead">Vite serves this HTML entry and follows its module imports.</p>
      <button class="btn btn-primary" type="button">A Bootstrap button</button>
    </main>
    <script type="module" src="/src/js/main.js"></script>
  </body>
</html>`;

const sassEntry = `// src/scss/styles.scss
@import "bootstrap/scss/bootstrap";

// Add app-specific Sass after Bootstrap.
.starter-note {
  border-inline-start: 0.25rem solid $primary;
  padding: 1rem;
}`;

const jsEntry = `// src/js/main.js
import "../scss/styles.scss";
import * as bootstrap from "bootstrap";

// Initialize a tooltip because tooltips are opt-in.
document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((element) => {
  bootstrap.Tooltip.getOrCreateInstance(element);
});`;

const projectTree = `my-bootstrap-app/
├── index.html              Vite HTML entry at the project root
├── src/
│   ├── js/
│   │   └── main.js         JavaScript entry and Bootstrap plugins
│   └── scss/
│       └── styles.scss     Bootstrap Sass and app styles
├── public/                 Static files copied without bundling
├── dist/                   generated production output
├── package-lock.json
├── package.json
└── vite.config.js          optional project configuration`;

const Vite = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/getting-started">Getting started</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Vite</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiZap aria-hidden="true" /> GETTING STARTED / 09
                    </p>
                    <h1>Build Bootstrap with Vite.</h1>
                    <p className={styles.heroText}>
                        Vite gives you a fast local development server and a production build
                        command. Connect Bootstrap's Sass and JavaScript through normal imports,
                        then learn how the HTML entry, module graph, and build output fit together.
                    </p>
                    <div className={styles.heroActions}>
                        <a className={styles.primaryButton} href="#setup">
                            Start the setup <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            className={styles.textLink}
                            href="https://getbootstrap.com/docs/5.3/getting-started/vite/"
                            rel="noreferrer"
                            target="_blank"
                        >
                            Official Bootstrap guide <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div
                    aria-label="Vite serves imported source modules and builds optimized production assets"
                    className={styles.heroVisual}
                >
                    <div className={styles.visualTopline}>
                        <span>DEVELOPMENT</span>
                        <span>PRODUCTION</span>
                    </div>
                    <div className={styles.viteFlow}>
                        <div className={styles.sourceStack}>
                            <span>
                                <FiFileText aria-hidden="true" /> index.html
                            </span>
                            <span>
                                <FiCode aria-hidden="true" /> main.js
                            </span>
                            <span>
                                <FiSettings aria-hidden="true" /> styles.scss
                            </span>
                        </div>
                        <div className={styles.flowMark}>
                            <i />
                            <FiArrowRight aria-hidden="true" />
                            <i />
                        </div>
                        <div className={styles.buildCard}>
                            <FiPackage aria-hidden="true" />
                            <strong>dist/</strong>
                            <small>optimized assets</small>
                        </div>
                    </div>
                    <div className={styles.visualFooter}>
                        <FiZap aria-hidden="true" /> fast feedback, ready-to-ship output
                    </div>
                </div>
            </header>

            <div className={styles.quickFacts}>
                <div>
                    <FiPlay aria-hidden="true" />
                    <span>
                        <strong>Dev server</strong> Serve modules while you work
                    </span>
                </div>
                <div>
                    <FiCode aria-hidden="true" />
                    <span>
                        <strong>HTML is the entry</strong> Start at the project root
                    </span>
                </div>
                <div>
                    <FiPackage aria-hidden="true" />
                    <span>
                        <strong>Production build</strong> Create static assets for hosting
                    </span>
                </div>
            </div>

            <section aria-labelledby="vite-basics" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>01 / HOW VITE WORKS</p>
                    <h2 id="vite-basics">Vite keeps development and production workflows clear</h2>
                    <p>
                        During development, Vite serves your source files as browser modules and
                        updates changed modules quickly. For a release, its build command bundles
                        and optimizes the application into static files. In a basic Vite project,
                        <code> index.html </code> sits at the project root and acts as the entry
                        point: its module script leads to your JavaScript, which can import Sass,
                        Bootstrap, and other packages.
                    </p>
                </div>
                <div className={styles.conceptGrid}>
                    <article>
                        <span>
                            <FiPlay aria-hidden="true" />
                        </span>
                        <h3>Development server</h3>
                        <p>
                            Run the app locally with fast feedback and hot module replacement while
                            editing source files.
                        </p>
                    </article>
                    <article>
                        <span>
                            <FiFileText aria-hidden="true" />
                        </span>
                        <h3>HTML entry</h3>
                        <p>
                            Vite reads the root HTML file and follows its module script into your
                            application code.
                        </p>
                    </article>
                    <article>
                        <span>
                            <FiPackage aria-hidden="true" />
                        </span>
                        <h3>Production build</h3>
                        <p>
                            Build an optimized set of static files that a web host can serve to
                            visitors.
                        </p>
                    </article>
                </div>
                <aside className={styles.noteCard}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        <strong>Vite is the build tool, Bootstrap is the UI toolkit.</strong> Vite
                        runs and bundles the project. Bootstrap supplies CSS classes, Sass
                        variables, and optional JavaScript components.
                    </p>
                </aside>
            </section>

            <section aria-labelledby="setup" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>02 / CREATE THE APP</p>
                    <h2 id="setup">Scaffold a vanilla Vite project and install Bootstrap</h2>
                    <p>
                        Install a supported Node.js release first. The create-vite command asks for
                        a project template; this walkthrough uses vanilla JavaScript so the build
                        flow stays visible. Bootstrap and Popper are runtime dependencies. Vite and
                        Sass are development tools used to serve and compile the project.
                    </p>
                </div>
                <div className={styles.installLayout}>
                    <CodeBlock label="Terminal / project setup">{installCommands}</CodeBlock>
                    <div className={styles.installNotes}>
                        <div>
                            <span>VITE</span>
                            <p>Serves source files locally and creates production output.</p>
                        </div>
                        <div>
                            <span>SASS</span>
                            <p>Compiles Bootstrap's source Sass into browser-ready CSS.</p>
                        </div>
                        <div>
                            <span>BOOTSTRAP + POPPER</span>
                            <p>Bootstrap styles and plugins; Popper positions selected overlays.</p>
                        </div>
                    </div>
                </div>
                <aside className={styles.tipCard}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        <strong>Already have a Vite app?</strong> Skip the scaffolding command and
                        install only the packages that are missing. Keep the existing framework
                        template if your app uses React, Vue, or another supported framework.
                    </p>
                </aside>
            </section>

            <section aria-labelledby="project-files" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>03 / PROJECT FILES</p>
                    <h2 id="project-files">Keep the HTML entry at the project root</h2>
                    <p>
                        Vite treats root <code>index.html</code> as source code. Its script points
                        into
                        <code> src/</code>; that JavaScript imports the Sass file and Bootstrap
                        package. The <code>public/</code> folder is for static files that should be
                        copied as-is. The <code>dist/</code> folder is generated output and should
                        not be edited by hand.
                    </p>
                </div>
                <div className={styles.treePanel}>
                    <div className={styles.treeHeader}>
                        <span>PROJECT STRUCTURE</span>
                        <FiFileText aria-hidden="true" />
                    </div>
                    <pre>
                        <code>{projectTree}</code>
                    </pre>
                </div>
            </section>

            <section aria-labelledby="configure-vite" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>04 / CONFIGURE VITE</p>
                    <h2 id="configure-vite">Start with defaults, then add only useful settings</h2>
                    <p>
                        A basic Vite app can run without a config file. Add one when your project
                        needs a deliberate setting such as a fixed local port, an automatic browser
                        launch, or an explicit build output directory. This example uses Vite's
                        <code> defineConfig </code> helper and ES module syntax.
                    </p>
                </div>
                <CodeBlock label="vite.config.js">{viteConfig}</CodeBlock>
                <div className={styles.exampleGrid}>
                    <article>
                        <span>SERVER</span>
                        <h3>Local port</h3>
                        <p>
                            <code>server.port</code> requests port 5173. If the port is busy, Vite
                            may select another unless strict port behavior is configured.
                        </p>
                    </article>
                    <article>
                        <span>BUILD</span>
                        <h3>Output directory</h3>
                        <p>
                            <code>build.outDir</code> names the generated folder. Vite's common
                            default is already <code>dist</code>.
                        </p>
                    </article>
                    <article>
                        <span>SOURCEMAPS</span>
                        <h3>Release output</h3>
                        <p>
                            <code>sourcemap: false</code> keeps separate source map files out of
                            this example's production output.
                        </p>
                    </article>
                </div>
                <aside className={styles.noteCard}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        <strong>Configuration is optional.</strong> Keep the config small. Add a
                        setting only when you understand the behavior it changes, and check the
                        official config reference when a project has special deployment needs.
                    </p>
                </aside>
            </section>

            <section aria-labelledby="html-entry" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>05 / CONNECT HTML TO JAVASCRIPT</p>
                    <h2 id="html-entry">Use a module script to start the application</h2>
                    <p>
                        The root HTML file provides metadata and visible page content. Its module
                        script points to the JavaScript source. The leading slash in this example
                        means a path from the Vite project root. From there, JavaScript imports the
                        Sass file and Bootstrap package.
                    </p>
                </div>
                <CodeBlock label="index.html">{htmlEntry}</CodeBlock>
                <div className={styles.pathExamples}>
                    <div>
                        <span>ENTRY</span>
                        <code>/src/js/main.js</code>
                        <p>Loads the application module from the project root.</p>
                    </div>
                    <div>
                        <span>LOCAL IMPORT</span>
                        <code>../scss/styles.scss</code>
                        <p>From src/js/main.js, move up one folder and enter scss/.</p>
                    </div>
                    <div>
                        <span>PACKAGE IMPORT</span>
                        <code>bootstrap</code>
                        <p>Resolve Bootstrap from the installed npm dependencies.</p>
                    </div>
                </div>
            </section>

            <section aria-labelledby="scripts" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>06 / DAILY COMMANDS</p>
                    <h2 id="scripts">Run, build, and preview with npm scripts</h2>
                    <p>
                        Keep Vite commands in the <code>scripts</code> section of{" "}
                        <code>package.json</code>. The development server is for editing and
                        testing. The build command creates deployable output. Preview serves the
                        built files locally, helping you catch issues before you publish them.
                    </p>
                </div>
                <div className={styles.codeGrid}>
                    <CodeBlock label="package.json / scripts">{packageScripts}</CodeBlock>
                    <div className={styles.commandPanel}>
                        <h3>
                            <FiPlay aria-hidden="true" /> When to run each command
                        </h3>
                        <p>
                            <code>npm run dev</code>
                            <span>Start the local server while you edit source files.</span>
                        </p>
                        <p>
                            <code>npm run build</code>
                            <span>Generate optimized production assets inside dist/.</span>
                        </p>
                        <p>
                            <code>npm run preview</code>
                            <span>Preview the production build locally after building.</span>
                        </p>
                    </div>
                </div>
                <div className={styles.workflowBanner}>
                    <FiZap aria-hidden="true" />
                    <p>
                        edit source → npm run dev → npm run build → npm run preview → deploy dist/
                    </p>
                </div>
            </section>

            <section aria-labelledby="import-bootstrap" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>07 / IMPORT BOOTSTRAP</p>
                    <h2 id="import-bootstrap">
                        Bring Bootstrap Sass and JavaScript into the module graph
                    </h2>
                    <p>
                        The Sass import loads Bootstrap's source styles. Your own Sass can follow
                        it. Importing Bootstrap JavaScript makes its plugins available; Popper is
                        included through Bootstrap for plugins that require positioning. For a
                        smaller app, import individual plugins rather than every plugin.
                    </p>
                </div>
                <div className={styles.codeGrid}>
                    <CodeBlock label="src/scss/styles.scss">{sassEntry}</CodeBlock>
                    <CodeBlock label="src/js/main.js">{jsEntry}</CodeBlock>
                </div>
                <div className={styles.pluginGrid}>
                    <article>
                        <span>CSS ONLY</span>
                        <h3>Import Sass</h3>
                        <p>
                            Use Bootstrap classes and your custom styles without adding interactive
                            Bootstrap plugins.
                        </p>
                    </article>
                    <article>
                        <span>INTERACTION</span>
                        <h3>Import JavaScript</h3>
                        <p>
                            Add Bootstrap's JavaScript when the page uses interactive components
                            such as modals or dropdowns.
                        </p>
                    </article>
                    <article>
                        <span>SMALLER IMPORTS</span>
                        <h3>Select plugins</h3>
                        <p>
                            Import only the plugins you use when bundle size matters and you want
                            precise control.
                        </p>
                    </article>
                </div>
            </section>

            <section aria-labelledby="verify-vite" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>08 / VERIFY AND TROUBLESHOOT</p>
                    <h2 id="verify-vite">Check the app in development and production modes</h2>
                    <p>
                        A successful server start is only the first check. Confirm that Bootstrap's
                        styles are visible, interactive plugins behave correctly, and the production
                        build works when previewed. Use browser developer tools and terminal output
                        to narrow down missing imports and incorrect paths.
                    </p>
                </div>
                <div className={styles.verifyGrid}>
                    <article>
                        <span>01</span>
                        <h3>Start Vite</h3>
                        <p>
                            Run <code>npm run dev</code> and open the local address printed in the
                            terminal.
                        </p>
                    </article>
                    <article>
                        <span>02</span>
                        <h3>Check Bootstrap CSS</h3>
                        <p>
                            Look for the styled container, display heading, and primary button from
                            the example.
                        </p>
                    </article>
                    <article>
                        <span>03</span>
                        <h3>Build and preview</h3>
                        <p>
                            Run <code>npm run build</code>, then <code>npm run preview</code> and
                            retest the built page.
                        </p>
                    </article>
                    <article>
                        <span>04</span>
                        <h3>Review browser errors</h3>
                        <p>
                            Use the console and network panel to find missing imports, assets, or
                            runtime errors.
                        </p>
                    </article>
                </div>
                <div className={styles.troubleshooting}>
                    <h3>Quick troubleshooting</h3>
                    <details>
                        <summary>Vite cannot find the JavaScript entry</summary>
                        <p>
                            Compare the script's <code>src</code> path with the actual file
                            location. Root-relative paths start at the project root; relative paths
                            start from the HTML file.
                        </p>
                    </details>
                    <details>
                        <summary>Bootstrap Sass import fails</summary>
                        <p>
                            Confirm <code>sass</code> and <code>bootstrap</code> are installed, and
                            check the spelling of <code>@import "bootstrap/scss/bootstrap";</code>.
                            Restart the server after installing missing packages.
                        </p>
                    </details>
                    <details>
                        <summary>Styles work locally but break after deployment</summary>
                        <p>
                            Check the deployment base path and asset URLs. If the site is hosted
                            under a subfolder, configure Vite's <code>base</code> option to match,
                            rebuild, and preview the result.
                        </p>
                    </details>
                    <details>
                        <summary>A tooltip does not appear</summary>
                        <p>
                            Import Bootstrap JavaScript, include the correct tooltip attributes,
                            provide a title, and initialize the tooltip. Also ensure Popper is
                            installed.
                        </p>
                    </details>
                </div>
            </section>

            <section aria-labelledby="practice-vite" className={styles.practiceSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>09 / EXERCISES WITH ANSWERS</p>
                    <h2 id="practice-vite">Practice the Vite and Bootstrap workflow</h2>
                    <p>
                        Try each challenge before opening the answer. Then make the change in a
                        small demo and verify it in your browser.
                    </p>
                </div>
                <div className={styles.exerciseGrid}>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 01</span>
                        <h3>Which file is the entry point in a standard Vite app?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                The root <code>index.html</code> is the entry point. Its module
                                script leads to application JavaScript and its imports.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 02</span>
                        <h3>Why does Bootstrap Sass need the Sass package?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                Sass is the preprocessor that turns Bootstrap's SCSS source into CSS
                                the browser can use. Vite handles Sass when the Sass dependency is
                                installed.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 03</span>
                        <h3>Which command creates the production site?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                <code>npm run build</code> invokes Vite's production build command
                                and writes generated files into <code>dist/</code>.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 04</span>
                        <h3>What does npm run preview let you check?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                It serves the production build locally so you can inspect built
                                assets and behavior before deployment.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 05</span>
                        <h3>When do you need Popper with Bootstrap?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                Install Popper for Bootstrap components that need positioning,
                                including dropdowns, popovers, and tooltips. A CSS-only page can
                                leave it out.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 06</span>
                        <h3>Your deployment lives at /demo/. What should you inspect?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                Inspect Vite's <code>base</code> setting and ensure generated asset
                                paths include <code>/demo/</code>. Rebuild and preview after
                                changing it.
                            </p>
                        </details>
                    </article>
                </div>
                <div className={styles.miniProject}>
                    <div>
                        <p>MINI PROJECT</p>
                        <h3>Build a Bootstrap component sampler</h3>
                        <span>
                            Create a page with a responsive navbar, alert, card grid, and modal.
                            Style the page with your own Sass and check both dev and production
                            modes.
                        </span>
                    </div>
                    <details>
                        <summary>Show a solution outline</summary>
                        <p>
                            Keep component markup in the root <code>index.html</code>. Import
                            Bootstrap Sass and custom rules in <code>src/scss/styles.scss</code>.
                            Import Bootstrap JavaScript in <code>src/js/main.js</code>. Start Vite,
                            test the modal, build, then preview and confirm the same page still
                            works.
                        </p>
                    </details>
                </div>
            </section>

            <section aria-labelledby="references" className={styles.referenceSection}>
                <div>
                    <p className={styles.sectionIndex}>KEEP LEARNING</p>
                    <h2 id="references">Official references</h2>
                </div>
                <div className={styles.referenceLinks}>
                    <a
                        href="https://getbootstrap.com/docs/5.3/getting-started/vite/"
                        rel="noreferrer"
                        target="_blank"
                    >
                        Bootstrap: Vite guide <FiExternalLink aria-hidden="true" />
                    </a>
                    <a href="https://vite.dev/guide/" rel="noreferrer" target="_blank">
                        Vite getting started <FiExternalLink aria-hidden="true" />
                    </a>
                    <a href="https://vite.dev/guide/build" rel="noreferrer" target="_blank">
                        Vite production build <FiExternalLink aria-hidden="true" />
                    </a>
                </div>
            </section>

            <nav aria-label="Getting started lessons" className={styles.lessonFooter}>
                <NavLink className={styles.previousLink} to="/getting-started/parcel">
                    <FiArrowLeft aria-hidden="true" />
                    <span>
                        <small>PREVIOUS LESSON</small>Parcel
                    </span>
                </NavLink>
                <NavLink className={styles.nextLink} to="/getting-started/accessibility">
                    <span>
                        <small>NEXT LESSON</small>Accessibility
                    </span>
                    <FiArrowRight aria-hidden="true" />
                </NavLink>
            </nav>
        </div>
    </article>
);

export default Vite;
