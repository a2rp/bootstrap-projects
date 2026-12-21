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

const installCommands = `mkdir my-bootstrap-app
cd my-bootstrap-app
npm init -y
npm install -D parcel
npm install bootstrap @popperjs/core`;

const packageScripts = `{
  "scripts": {
    "start": "parcel serve src/index.html --public-url / --dist-dir dist",
    "build": "parcel build src/index.html --public-url / --dist-dir dist"
  }
}`;

const htmlTemplate = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Bootstrap with Parcel</title>
    <link rel="stylesheet" href="scss/styles.scss">
    <script type="module" src="js/main.js"></script>
  </head>
  <body>
    <main class="container py-5">
      <p class="text-uppercase fw-semibold text-primary">Parcel starter</p>
      <h1 class="display-5 fw-bold">Hello, Bootstrap and Parcel!</h1>
      <p class="lead">This page is styled and bundled from source files.</p>
      <button class="btn btn-primary" type="button">A Bootstrap button</button>
    </main>
  </body>
</html>`;

const sassEntry = `// src/scss/styles.scss
@import "bootstrap/scss/bootstrap";

// Add project-specific Sass after Bootstrap.
.starter-note {
  border-inline-start: 0.25rem solid $primary;
  padding: 1rem;
}`;

const jsEntry = `// src/js/main.js
import "../scss/styles.scss";
import * as bootstrap from "bootstrap";

// Tooltips need JavaScript initialization.
document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((element) => {
  bootstrap.Tooltip.getOrCreateInstance(element);
});`;

const tree = `my-bootstrap-app/
├── src/
│   ├── index.html          Parcel HTML entry
│   ├── js/
│   │   └── main.js         JavaScript entry and Bootstrap plugins
│   └── scss/
│       └── styles.scss     Bootstrap Sass and app styles
├── dist/                   generated production output
├── package-lock.json
└── package.json`;

const Parcel = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/getting-started">Getting started</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Parcel</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiPackage aria-hidden="true" /> GETTING STARTED / 08
                    </p>
                    <h1>Build Bootstrap with Parcel.</h1>
                    <p className={styles.heroText}>
                        Parcel bundles your HTML, Sass, JavaScript, and imported packages with very
                        little setup. Follow the files from a clean project to a working Bootstrap
                        development server and production build.
                    </p>
                    <div className={styles.heroActions}>
                        <a className={styles.primaryButton} href="#setup">
                            Start the setup <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            className={styles.textLink}
                            href="https://getbootstrap.com/docs/5.3/getting-started/parcel/"
                            rel="noreferrer"
                            target="_blank"
                        >
                            Official Bootstrap guide <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div
                    aria-label="Parcel follows source imports and creates browser-ready assets"
                    className={styles.heroVisual}
                >
                    <div className={styles.visualTopline}>
                        <span>YOUR SOURCE</span>
                        <span>PARCEL OUTPUT</span>
                    </div>
                    <div className={styles.bundleFlow}>
                        <div className={styles.sourceFiles}>
                            <span>
                                <FiFileText aria-hidden="true" /> index.html
                            </span>
                            <span>
                                <FiCode aria-hidden="true" /> styles.scss
                            </span>
                            <span>
                                <FiSettings aria-hidden="true" /> main.js
                            </span>
                        </div>
                        <div className={styles.flowArrow}>
                            <i />
                            <FiArrowRight aria-hidden="true" />
                        </div>
                        <div className={styles.bundleFile}>
                            <FiPackage aria-hidden="true" />
                            <strong>dist/</strong>
                            <small>ready to deploy</small>
                        </div>
                    </div>
                    <div className={styles.visualFooter}>
                        <FiZap aria-hidden="true" /> detect, transform, bundle
                    </div>
                </div>
            </header>

            <div className={styles.quickFacts}>
                <div>
                    <FiZap aria-hidden="true" />
                    <span>
                        <strong>Low configuration</strong> Start with an HTML entry
                    </span>
                </div>
                <div>
                    <FiCode aria-hidden="true" />
                    <span>
                        <strong>Asset-aware</strong> Follow imports automatically
                    </span>
                </div>
                <div>
                    <FiPackage aria-hidden="true" />
                    <span>
                        <strong>One build tool</strong> Parcel handles common transforms
                    </span>
                </div>
            </div>

            <section aria-labelledby="parcel-basics" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>01 / THE IDEA</p>
                    <h2 id="parcel-basics">Parcel starts from your HTML page</h2>
                    <p>
                        A bundler follows the files an application depends on and prepares assets
                        for the browser. Parcel can begin at an HTML file, discover its stylesheet
                        and JavaScript entry, then follow the imports inside them. It also includes
                        sensible development defaults, so a small Bootstrap project does not need a
                        long hand-written configuration file.
                    </p>
                </div>
                <div className={styles.conceptGrid}>
                    <article>
                        <span>
                            <FiFileText aria-hidden="true" />
                        </span>
                        <h3>HTML entry</h3>
                        <p>
                            The starting document connects the browser page to your Sass and
                            JavaScript files.
                        </p>
                    </article>
                    <article>
                        <span>
                            <FiSettings aria-hidden="true" />
                        </span>
                        <h3>Automatic transforms</h3>
                        <p>
                            Parcel detects file types and adds the transformers needed for common
                            assets such as Sass.
                        </p>
                    </article>
                    <article>
                        <span>
                            <FiPackage aria-hidden="true" />
                        </span>
                        <h3>Bundled output</h3>
                        <p>
                            Parcel writes optimized files to a build directory that can be published
                            to a static host.
                        </p>
                    </article>
                </div>
                <aside className={styles.noteCard}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        <strong>Low configuration does not mean no structure.</strong> Keeping HTML,
                        JavaScript, and Sass in clear source folders makes it easier to understand
                        what Parcel is building.
                    </p>
                </aside>
            </section>

            <section aria-labelledby="setup" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>02 / INSTALL THE TOOLS</p>
                    <h2 id="setup">Create a project and install its dependencies</h2>
                    <p>
                        Install Node.js first, then run these commands in a terminal. The{" "}
                        <code>npm init -y</code>
                        command creates a package manifest without interactive prompts. Parcel is a
                        development dependency because it builds the app; Bootstrap is an app
                        dependency because the source imports it. Popper supports positioned
                        Bootstrap plugins such as dropdowns and tooltips.
                    </p>
                </div>
                <div className={styles.installLayout}>
                    <CodeBlock label="Terminal / project setup">{installCommands}</CodeBlock>
                    <div className={styles.installNotes}>
                        <div>
                            <span>PARCEL</span>
                            <p>Runs the local server and transforms source assets.</p>
                        </div>
                        <div>
                            <span>BOOTSTRAP</span>
                            <p>Provides Bootstrap Sass and JavaScript plugins.</p>
                        </div>
                        <div>
                            <span>POPPER</span>
                            <p>Positions dropdowns, popovers, and tooltips.</p>
                        </div>
                    </div>
                </div>
                <aside className={styles.tipCard}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        <strong>Need only CSS?</strong> If your page does not use Bootstrap
                        JavaScript plugins that require Popper, you can omit{" "}
                        <code>@popperjs/core</code>. Add it when you need those positioned
                        components.
                    </p>
                </aside>
            </section>

            <section aria-labelledby="project-files" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>03 / SOURCE STRUCTURE</p>
                    <h2 id="project-files">Give each source file one clear job</h2>
                    <p>
                        The HTML file is Parcel's entry point in this example. Its stylesheet link
                        points to Sass, and its module script points to JavaScript. Parcel follows
                        those connections. The <code>dist/</code> folder is generated output, so
                        change files in <code>src/</code> and rebuild instead of editing{" "}
                        <code>dist/</code> by hand.
                    </p>
                </div>
                <div className={styles.treePanel}>
                    <div className={styles.treeHeader}>
                        <span>PROJECT FILES</span>
                        <FiFileText aria-hidden="true" />
                    </div>
                    <pre>
                        <code>{tree}</code>
                    </pre>
                </div>
            </section>

            <section aria-labelledby="configure-parcel" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>04 / CONNECT THE ENTRY</p>
                    <h2 id="configure-parcel">Link the HTML file to Sass and JavaScript</h2>
                    <p>
                        Parcel can use the HTML document as its entry point and resolve local files
                        from their relative paths. A <code>type="module"</code> script enables
                        JavaScript imports. The stylesheet link points directly to Sass; Parcel
                        detects the Sass syntax and installs its Sass transformer when needed.
                    </p>
                </div>
                <CodeBlock label="src/index.html">{htmlTemplate}</CodeBlock>
                <div className={styles.exampleGrid}>
                    <article>
                        <span>PATH CHECK</span>
                        <h3>Where is the file?</h3>
                        <p>
                            From <code>src/index.html</code>, the path <code>scss/styles.scss</code>{" "}
                            means the Sass folder is beside the HTML file.
                        </p>
                    </article>
                    <article>
                        <span>MODULE CHECK</span>
                        <h3>Why use a module script?</h3>
                        <p>
                            JavaScript modules can import styles and npm packages. Parcel follows
                            those imports into the bundle.
                        </p>
                    </article>
                    <article>
                        <span>NO CONFIG FILE</span>
                        <h3>Do I need parcel.config?</h3>
                        <p>
                            No. This basic setup uses Parcel's defaults. Add configuration only when
                            a real project requirement calls for it.
                        </p>
                    </article>
                </div>
            </section>

            <section aria-labelledby="npm-scripts" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>05 / RUN PARCEL</p>
                    <h2 id="npm-scripts">Add repeatable development and build commands</h2>
                    <p>
                        Put the commands in the <code>scripts</code> object in{" "}
                        <code>package.json</code>. The start script serves the source page locally.
                        The build script creates a production version in <code>dist/</code>. The{" "}
                        <code>--public-url /</code> option sets the base URL used for generated
                        assets when the site is served from a domain root.
                    </p>
                </div>
                <div className={styles.codeGrid}>
                    <CodeBlock label="package.json / scripts">{packageScripts}</CodeBlock>
                    <div className={styles.commandPanel}>
                        <h3>
                            <FiPlay aria-hidden="true" /> Run the commands
                        </h3>
                        <p>
                            <code>npm start</code>
                            <span>
                                Open the local development server and check the Bootstrap button.
                            </span>
                        </p>
                        <p>
                            <code>npm run build</code>
                            <span>
                                Create production assets in <code>dist/</code>.
                            </span>
                        </p>
                        <p>
                            <code>npm run build -- --help</code>
                            <span>
                                Ask Parcel to show command options if you need to inspect available
                                flags.
                            </span>
                        </p>
                    </div>
                </div>
                <aside className={styles.noteCard}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        <strong>Deployment base path matters.</strong> If the app is hosted below a
                        subpath such as <code>/demo/</code>, configure the public URL to match that
                        location. A root slash is suitable when the site lives at the domain root.
                    </p>
                </aside>
            </section>

            <section aria-labelledby="import-bootstrap" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>06 / IMPORT BOOTSTRAP</p>
                    <h2 id="import-bootstrap">Load Bootstrap Sass and JavaScript</h2>
                    <p>
                        Import Bootstrap's source Sass in your stylesheet. Import the Bootstrap
                        JavaScript bundle from your application entry when you need interactive
                        components. Parcel follows both imports and includes the required files in
                        the output. The simple example includes the complete Bootstrap bundle; a
                        larger app can import only the plugins it needs.
                    </p>
                </div>
                <div className={styles.codeGrid}>
                    <CodeBlock label="src/scss/styles.scss">{sassEntry}</CodeBlock>
                    <CodeBlock label="src/js/main.js">{jsEntry}</CodeBlock>
                </div>
                <div className={styles.workflowBanner}>
                    <FiZap aria-hidden="true" />
                    <p>
                        HTML entry → Sass transform → CSS bundle; JavaScript entry → package imports
                        → browser bundle.
                    </p>
                </div>
            </section>

            <section aria-labelledby="verify-build" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>07 / VERIFY THE RESULT</p>
                    <h2 id="verify-build">Test the development page, then inspect the build</h2>
                    <p>
                        Start the server and verify that Bootstrap's container, typography, and
                        button styles appear. If you add an interactive component, test that it
                        behaves as expected too. Then run the production build and inspect the
                        generated output before deploying it.
                    </p>
                </div>
                <div className={styles.verifyGrid}>
                    <article>
                        <span>01</span>
                        <h3>Start local development</h3>
                        <p>
                            Run <code>npm start</code>, open the local URL shown in the terminal,
                            and check the page visually.
                        </p>
                    </article>
                    <article>
                        <span>02</span>
                        <h3>Check the console</h3>
                        <p>
                            Open browser developer tools and look for missing files, Sass errors, or
                            JavaScript exceptions.
                        </p>
                    </article>
                    <article>
                        <span>03</span>
                        <h3>Build production assets</h3>
                        <p>
                            Run <code>npm run build</code> and confirm the command completes
                            successfully.
                        </p>
                    </article>
                    <article>
                        <span>04</span>
                        <h3>Preview the output</h3>
                        <p>
                            Serve the generated <code>dist/</code> folder with a static server and
                            test the built page before publishing.
                        </p>
                    </article>
                </div>
                <div className={styles.troubleshooting}>
                    <h3>Quick troubleshooting</h3>
                    <details>
                        <summary>The browser says a Sass file cannot be loaded</summary>
                        <p>
                            Open the terminal output first. Confirm Parcel's Sass transformer was
                            installed, the HTML path is correct, and the stylesheet link points to a
                            file inside the source tree.
                        </p>
                    </details>
                    <details>
                        <summary>The page loads without Bootstrap styles</summary>
                        <p>
                            Check that <code>styles.scss</code> imports{" "}
                            <code>bootstrap/scss/bootstrap</code> and that the HTML page points to
                            that exact Sass file. Then restart the server if dependency installation
                            changed.
                        </p>
                    </details>
                    <details>
                        <summary>A dropdown or tooltip does not open</summary>
                        <p>
                            Check that Bootstrap JavaScript is imported and the required component
                            markup is present. Dropdowns, tooltips, and popovers need Popper;
                            tooltips also need explicit initialization.
                        </p>
                    </details>
                    <details>
                        <summary>Production assets load from the wrong URL</summary>
                        <p>
                            Review the public URL used by the build command. Match it to the
                            location where the app is hosted, then build again.
                        </p>
                    </details>
                </div>
            </section>

            <section aria-labelledby="practice-parcel" className={styles.practiceSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>08 / PRACTICE WITH ANSWERS</p>
                    <h2 id="practice-parcel">Check your Parcel and Bootstrap setup</h2>
                    <p>
                        Try to answer each challenge before opening its explanation. Then change one
                        thing in your project and test it yourself.
                    </p>
                </div>
                <div className={styles.exerciseGrid}>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 01</span>
                        <h3>Which file does Parcel use as the entry in these scripts?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                <code>src/index.html</code> is the entry. Parcel reads its
                                stylesheet and script tags and then follows the files they
                                reference.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 02</span>
                        <h3>Why is Parcel installed with the development dependency flag?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                Parcel is used to serve and build the project during development and
                                release preparation. The browser-facing app uses Bootstrap; it does
                                not need to run Parcel in the visitor's browser.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 03</span>
                        <h3>Where should you add your own Sass after importing Bootstrap?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                Add it in <code>src/scss/styles.scss</code> after the Bootstrap Sass
                                import, or import another project stylesheet from there.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 04</span>
                        <h3>Which dependency helps position dropdowns and tooltips?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                <code>@popperjs/core</code> provides positioning for Bootstrap
                                dropdowns, popovers, and tooltips. It is not needed when those
                                components are not used.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 05</span>
                        <h3>Should you edit generated files in dist/?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                No. Change source files under <code>src/</code>, then rebuild.
                                Parcel regenerates <code>dist/</code>, so manual edits there can be
                                overwritten.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 06</span>
                        <h3>What would you change if the site is hosted under /learning/?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                Set the Parcel public URL to <code>/learning/</code> for the
                                production build so generated asset URLs include the deployment
                                subpath. Test the deployed paths after building.
                            </p>
                        </details>
                    </article>
                </div>
                <div className={styles.miniProject}>
                    <div>
                        <p>MINI PROJECT</p>
                        <h3>Make a small Bootstrap welcome page</h3>
                        <span>
                            Add a responsive navbar, a two-column intro section, and a button that
                            opens a Bootstrap modal. Keep your HTML, Sass, and JavaScript in
                            separate source files.
                        </span>
                    </div>
                    <details>
                        <summary>Show a solution outline</summary>
                        <p>
                            Put the navbar and modal markup in <code>src/index.html</code>. Add
                            Bootstrap's Sass import and your page styles in <code>styles.scss</code>
                            . Import Bootstrap JavaScript in <code>main.js</code>, use the modal's{" "}
                            <code>data-bs-toggle</code> and <code>data-bs-target</code> attributes,
                            then run <code>npm start</code> and <code>npm run build</code> to verify
                            both modes.
                        </p>
                    </details>
                </div>
            </section>

            <section aria-labelledby="references" className={styles.referenceSection}>
                <div>
                    <p className={styles.sectionIndex}>KEEP LEARNING</p>
                    <h2 id="references">Useful official references</h2>
                </div>
                <div className={styles.referenceLinks}>
                    <a
                        href="https://getbootstrap.com/docs/5.3/getting-started/parcel/"
                        rel="noreferrer"
                        target="_blank"
                    >
                        Bootstrap: Parcel guide <FiExternalLink aria-hidden="true" />
                    </a>
                    <a href="https://parceljs.org/" rel="noreferrer" target="_blank">
                        Parcel documentation <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/getting-started/javascript/"
                        rel="noreferrer"
                        target="_blank"
                    >
                        Bootstrap JavaScript guide <FiExternalLink aria-hidden="true" />
                    </a>
                </div>
            </section>

            <nav aria-label="Getting started lessons" className={styles.lessonFooter}>
                <NavLink className={styles.previousLink} to="/getting-started/webpack">
                    <FiArrowLeft aria-hidden="true" />
                    <span>
                        <small>PREVIOUS LESSON</small>Webpack
                    </span>
                </NavLink>
                <NavLink className={styles.nextLink} to="/getting-started/vite">
                    <span>
                        <small>NEXT LESSON</small>Vite
                    </span>
                    <FiArrowRight aria-hidden="true" />
                </NavLink>
            </nav>
        </div>
    </article>
);

export default Parcel;
