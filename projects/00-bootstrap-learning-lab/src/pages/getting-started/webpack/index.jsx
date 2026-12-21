import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiFileText,
    FiPackage,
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

const installCommands = `npm init -y
npm install bootstrap @popperjs/core
npm install -D webpack webpack-cli webpack-dev-server html-webpack-plugin
npm install -D autoprefixer css-loader postcss postcss-loader sass sass-loader style-loader`;

const scripts = `{
  "scripts": {
    "start": "webpack serve --mode development",
    "build": "webpack --mode production"
  }
}`;

const webpackConfig = `const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const autoprefixer = require("autoprefixer");

module.exports = {
  mode: "development",
  entry: "./src/js/main.js",
  output: {
    filename: "main.js",
    path: path.resolve(__dirname, "dist"),
    clean: true,
  },
  devServer: {
    static: path.resolve(__dirname, "public"),
    port: 8080,
    hot: true,
    open: true,
  },
  plugins: [
    new HtmlWebpackPlugin({ template: "./src/index.html" }),
  ],
  module: {
    rules: [
      {
        test: /\\.s[ac]ss$/i,
        use: [
          "style-loader",
          "css-loader",
          {
            loader: "postcss-loader",
            options: {
              postcssOptions: { plugins: [autoprefixer()] },
            },
          },
          "sass-loader",
        ],
      },
    ],
  },
};`;

const htmlTemplate = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Bootstrap with Webpack</title>
  </head>
  <body>
    <main class="container py-5">
      <p class="text-uppercase fw-semibold text-primary">Webpack starter</p>
      <h1 class="display-5 fw-bold">Hello, Bootstrap and Webpack!</h1>
      <p class="lead">Sass and JavaScript are bundled from the application entry.</p>
      <button class="btn btn-primary" type="button">A Bootstrap button</button>
    </main>
  </body>
</html>`;

const sassFile = `// src/scss/styles.scss
@import "bootstrap/scss/bootstrap";

// Add app-specific Sass after Bootstrap.
.starter-note {
  border-inline-start: 0.25rem solid $primary;
  padding: 1rem;
}`;

const jsEntry = `// src/js/main.js
import "../scss/styles.scss";
import * as bootstrap from "bootstrap";

// Initialize tooltips because they need JavaScript and Popper.
document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((element) => {
  bootstrap.Tooltip.getOrCreateInstance(element);
});`;

const loaderStages = [
    ["sass-loader", "Compile Sass into CSS"],
    ["postcss-loader", "Run PostCSS plugins such as Autoprefixer"],
    ["css-loader", "Resolve CSS imports and url() references"],
    ["style-loader", "Inject the processed CSS into the page during development"],
];

const Webpack = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/getting-started">Getting started</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Webpack</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiPackage aria-hidden="true" /> GETTING STARTED / 07
                    </p>
                    <h1>Bundle Bootstrap with Webpack.</h1>
                    <p className={styles.heroText}>
                        Webpack follows your JavaScript imports and combines your application files
                        into browser-ready assets. Pair it with Sass and loaders to bring Bootstrap
                        styles and plugins into your project.
                    </p>
                    <div className={styles.heroActions}>
                        <a className={styles.primaryButton} href="#setup">
                            Set up the project <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            className={styles.textLink}
                            href="https://getbootstrap.com/docs/5.3/getting-started/webpack/"
                            rel="noreferrer"
                            target="_blank"
                        >
                            Official Webpack guide <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div
                    aria-label="Webpack processing Sass and JavaScript into a bundle"
                    className={styles.heroVisual}
                >
                    <div className={styles.visualTopline}>
                        <span>YOUR SOURCE</span>
                        <span>WEBPACK OUTPUT</span>
                    </div>
                    <div className={styles.bundleFlow}>
                        <div className={styles.sourceFiles}>
                            <span>
                                <FiFileText aria-hidden="true" /> main.js
                            </span>
                            <span>
                                <FiCode aria-hidden="true" /> styles.scss
                            </span>
                            <span>
                                <FiSettings aria-hidden="true" /> loaders
                            </span>
                        </div>
                        <div className={styles.flowArrow}>
                            <i />
                            <FiArrowRight aria-hidden="true" />
                        </div>
                        <div className={styles.bundleFile}>
                            <FiPackage aria-hidden="true" />
                            <strong>bundle</strong>
                            <small>browser-ready</small>
                        </div>
                    </div>
                    <div className={styles.visualFooter}>
                        <FiZap aria-hidden="true" /> import, process, bundle
                    </div>
                </div>
            </header>

            <div className={styles.quickFacts}>
                <div>
                    <FiCode aria-hidden="true" />
                    <span>
                        <strong>Module bundler</strong> Follows imports and dependencies
                    </span>
                </div>
                <div>
                    <FiSettings aria-hidden="true" />
                    <span>
                        <strong>Loader pipeline</strong> Processes Sass and CSS
                    </span>
                </div>
                <div>
                    <FiZap aria-hidden="true" />
                    <span>
                        <strong>Two modes</strong> Develop locally and build for production
                    </span>
                </div>
            </div>

            <section aria-labelledby="webpack-role" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>01 / WHAT WEBPACK DOES</p>
                    <h2 id="webpack-role">Webpack starts from an entry file</h2>
                    <p>
                        Your entry file imports application code, styles, and packages. Webpack
                        follows those imports, asks loaders to process file types it does not
                        understand directly, and writes output files into a build folder. A plugin
                        can handle tasks that operate on the overall build, such as creating an HTML
                        page that includes the generated JavaScript.
                    </p>
                </div>
                <div className={styles.conceptGrid}>
                    <article>
                        <span>
                            <FiCode aria-hidden="true" />
                        </span>
                        <h3>Entry</h3>
                        <p>The JavaScript file where Webpack begins tracing dependencies.</p>
                    </article>
                    <article>
                        <span>
                            <FiSettings aria-hidden="true" />
                        </span>
                        <h3>Loaders</h3>
                        <p>Transform Sass, CSS, images, and other imported file types.</p>
                    </article>
                    <article>
                        <span>
                            <FiPackage aria-hidden="true" />
                        </span>
                        <h3>Plugins</h3>
                        <p>Extend the build, for example by generating the output HTML file.</p>
                    </article>
                </div>
            </section>

            <section aria-labelledby="setup" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>02 / INSTALL DEPENDENCIES</p>
                    <h2 id="setup">Install Webpack, Bootstrap, and the processing tools</h2>
                    <p>
                        Start in a new project folder with Node.js available. Webpack and its
                        loaders are development tools. Bootstrap and Popper are application
                        dependencies; Popper is needed for Bootstrap plugins that position menus,
                        tooltips, or popovers.
                    </p>
                </div>
                <div className={styles.installLayout}>
                    <div className={styles.installNotes}>
                        <div>
                            <span>APP</span>
                            <p>Bootstrap and Popper are required by the app’s code.</p>
                        </div>
                        <div>
                            <span>DEV</span>
                            <p>
                                Webpack, loaders, Sass, and plugins create the development and
                                production builds.
                            </p>
                        </div>
                        <div>
                            <span>LOCKFILE</span>
                            <p>
                                Commit package-lock.json so teammates install the same dependency
                                tree.
                            </p>
                        </div>
                    </div>
                    <CodeBlock label="Terminal / run from the project folder">
                        {installCommands}
                    </CodeBlock>
                </div>
            </section>

            <section aria-labelledby="project-files" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>03 / PROJECT FILES</p>
                    <h2 id="project-files">Keep source files separate from generated output</h2>
                    <p>
                        Store editable code under <code>src/</code>. Webpack writes generated files
                        into <code>dist/</code>. The dist folder can be rebuilt, so do not edit its
                        generated files by hand.
                    </p>
                </div>
                <div className={styles.treePanel}>
                    <div className={styles.treeHeader}>
                        <span>PROJECT STRUCTURE</span>
                        <FiFileText aria-hidden="true" />
                    </div>
                    <pre>
                        <code>{`my-bootstrap-app/
├── public/                 static files served during development
├── src/
│   ├── index.html          HTML template
│   ├── js/
│   │   └── main.js         Webpack entry
│   └── scss/
│       └── styles.scss    Bootstrap and app styles
├── dist/                   generated production output
├── package.json
└── webpack.config.js`}</code>
                    </pre>
                </div>
            </section>

            <section aria-labelledby="config-webpack" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>04 / CONFIGURE WEBPACK</p>
                    <h2 id="config-webpack">Connect the entry, loaders, and HTML template</h2>
                    <p>
                        This configuration uses CommonJS because a fresh <code>npm init -y</code>
                        project defaults to that module style. Loaders are listed from the first one
                        Webpack applies to the last; loader functions process the file from right to
                        left.
                    </p>
                </div>
                <CodeBlock label="webpack.config.js">{webpackConfig}</CodeBlock>
                <div className={styles.loaderGrid}>
                    <div className={styles.loaderDirection}>
                        <FiArrowRight aria-hidden="true" />
                        <span>Webpack reads the loader list</span>
                    </div>
                    <div className={styles.loaderCards}>
                        {loaderStages.map(([name, description], index) => (
                            <article key={name}>
                                <span>{String(index + 1).padStart(2, "0")}</span>
                                <code>{name}</code>
                                <p>{description}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section aria-labelledby="html-and-scripts" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>05 / HTML + COMMANDS</p>
                    <h2 id="html-and-scripts">Add a page template and npm scripts</h2>
                    <p>
                        HtmlWebpackPlugin reads the template and emits an output HTML file with
                        Webpack’s generated script included. The dev-server command serves the app
                        with hot reload; the build command creates a production bundle.
                    </p>
                </div>
                <div className={styles.codeGrid}>
                    <CodeBlock label="src/index.html">{htmlTemplate}</CodeBlock>
                    <CodeBlock label="package.json / scripts">{scripts}</CodeBlock>
                </div>
                <div className={styles.commandRow}>
                    <span>
                        <code>npm start</code> Open the local development server on port 8080.
                    </span>
                    <span>
                        <code>npm run build</code> Create optimized production files in dist/.
                    </span>
                </div>
            </section>

            <section aria-labelledby="import-bootstrap" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>06 / IMPORT BOOTSTRAP</p>
                    <h2 id="import-bootstrap">Import Bootstrap Sass and JavaScript</h2>
                    <p>
                        Import the Sass entry from your app’s JavaScript entry so Webpack sees it as
                        part of the module graph. The example imports all Bootstrap Sass and
                        JavaScript for clarity; production projects can import only the components
                        they actually need.
                    </p>
                </div>
                <div className={styles.codeGrid}>
                    <CodeBlock label="src/scss/styles.scss">{sassFile}</CodeBlock>
                    <CodeBlock label="src/js/main.js">{jsEntry}</CodeBlock>
                </div>
                <aside className={styles.noteCard}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        <strong>Loader order matters.</strong> Webpack runs the Sass compiler first,
                        then PostCSS, then CSS processing, and finally injects styles into the page.
                        If one loader is missing, Sass imports may fail or the browser may receive
                        unprocessed source.
                    </p>
                </aside>
            </section>

            <section aria-labelledby="production-css" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>07 / PRODUCTION NOTES</p>
                    <h2 id="production-css">Development CSS injection and production extraction</h2>
                    <p>
                        The example uses <code>style-loader</code> to inject CSS into a style tag,
                        which is convenient during development. For a production site, you may
                        extract CSS into a separate file with a CSS extraction plugin. This can be
                        useful for caching and for strict Content Security Policies.
                    </p>
                </div>
                <div className={styles.productionGrid}>
                    <article>
                        <span className={styles.devBadge}>DEVELOPMENT</span>
                        <h3>style-loader</h3>
                        <p>
                            Quick feedback while developing; CSS is inserted into the document at
                            runtime.
                        </p>
                    </article>
                    <article>
                        <span className={styles.prodBadge}>OPTIONAL PRODUCTION</span>
                        <h3>CSS extraction plugin</h3>
                        <p>
                            Writes CSS to a standalone file so the generated HTML can load it as a
                            stylesheet.
                        </p>
                    </article>
                </div>
                <div className={styles.workflowBanner}>
                    <FiZap aria-hidden="true" />
                    <p>
                        Build command → inspect dist/ → deploy the generated files with a static
                        host.
                    </p>
                </div>
            </section>

            <section aria-labelledby="practice-webpack" className={styles.practiceSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>08 / PRACTICE WITH ANSWERS</p>
                    <h2 id="practice-webpack">Check the Webpack pipeline</h2>
                    <p>Try each question first, then open the answer explanation.</p>
                </div>
                <div className={styles.exerciseGrid}>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 01</span>
                        <h3>Which loader compiles a Sass file into CSS?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                <code>sass-loader</code> sends Sass through a Sass compiler. In this
                                setup, later loaders process the resulting CSS.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 02</span>
                        <h3>Why is style-loader placed before css-loader in the array?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                Webpack applies loaders right to left. The CSS is resolved by
                                css-loader first, then style-loader injects the processed result
                                into the page.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 03</span>
                        <h3>Where do generated production files go in this configuration?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                The output path points to <code>dist/</code>. Deploy that generated
                                output, not the editable source folder.
                            </p>
                        </details>
                    </article>
                </div>
            </section>

            <nav aria-label="Getting started lessons" className={styles.lessonFooter}>
                <NavLink className={styles.previousLink} to="/getting-started/build-tools">
                    <FiArrowLeft aria-hidden="true" />
                    <span>
                        <small>PREVIOUS LESSON</small>Build tools
                    </span>
                </NavLink>
                <NavLink className={styles.nextLink} to="/getting-started/parcel">
                    <span>
                        <small>NEXT LESSON</small>Parcel
                    </span>
                    <FiArrowRight aria-hidden="true" />
                </NavLink>
            </nav>
        </div>
    </article>
);

export default Webpack;
