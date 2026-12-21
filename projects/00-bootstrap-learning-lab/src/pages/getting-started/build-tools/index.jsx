import {
    FiAlertCircle,
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiCpu,
    FiExternalLink,
    FiPackage,
    FiRefreshCw,
    FiSettings,
    FiTool,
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

const installCommands = `npm create vite@latest my-bootstrap-app -- --template react
cd my-bootstrap-app
npm install
npm install bootstrap
npm install -D sass`;

const scriptsExample = `{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}`;

const sassEntry = `// src/scss/main.scss
@import "bootstrap/scss/bootstrap";

// Add your project styles after Bootstrap.
.lesson-banner {
  border-radius: 1rem;
}`;

const appEntry = `// src/main.jsx
import "./scss/main.scss";
import App from "./App.jsx";

// Render your React app as usual.`;

const postcssConfig = `// postcss.config.js
import autoprefixer from "autoprefixer";

export default {
  plugins: [autoprefixer()],
};`;

const pipeline = [
    ["01", "Source", "Your Sass, JavaScript, and app files"],
    ["02", "Compile", "Sass becomes browser-readable CSS"],
    ["03", "Transform", "Autoprefixer applies browser-targeted prefixes"],
    ["04", "Bundle", "Vite or another bundler resolves imports and assets"],
    ["05", "Build", "Optimized production files are written to dist/"],
];

const toolCards = [
    [
        FiPackage,
        "Node and npm",
        "Install project dependencies and run the commands defined in package.json.",
    ],
    [
        FiSettings,
        "Sass",
        "Compile Sass source and optionally customize Bootstrap before generating CSS.",
    ],
    [FiCpu, "A bundler", "Vite, Webpack, or Parcel connects your modules, styles, and assets."],
    [
        FiRefreshCw,
        "Autoprefixer",
        "Add CSS vendor prefixes based on the browser targets configured for the project.",
    ],
];

const BuildTools = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/getting-started">Getting started</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Build tools</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiTool aria-hidden="true" /> GETTING STARTED / 06
                    </p>
                    <h1>Turn source files into a working app.</h1>
                    <p className={styles.heroText}>
                        Build tools help install Bootstrap, compile Sass, bundle your application,
                        and create production files. Learn the role of each tool and start with a
                        practical Vite workflow.
                    </p>
                    <div className={styles.heroActions}>
                        <a className={styles.primaryButton} href="#build-pipeline">
                            Follow the build pipeline <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            className={styles.textLink}
                            href="https://getbootstrap.com/docs/5.3/getting-started/build-tools/"
                            rel="noreferrer"
                            target="_blank"
                        >
                            Official build tools guide <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div
                    aria-label="Source files becoming a production build"
                    className={styles.heroVisual}
                >
                    <div className={styles.visualTopline}>
                        <span>FROM SOURCE</span>
                        <span>TO WEBSITE</span>
                    </div>
                    <div className={styles.buildFlow}>
                        <div className={styles.sourceStack}>
                            <i />
                            <i />
                            <i />
                            <span>SCSS + JS</span>
                        </div>
                        <div className={styles.flowLine}>
                            <FiZap aria-hidden="true" />
                        </div>
                        <div className={styles.outputBox}>
                            <FiPackage aria-hidden="true" />
                            <strong>dist/</strong>
                            <small>optimized files</small>
                        </div>
                    </div>
                    <div className={styles.visualFooter}>
                        <FiSettings aria-hidden="true" /> repeatable commands, predictable builds
                    </div>
                </div>
            </header>

            <div className={styles.quickFacts}>
                <div>
                    <FiSettings aria-hidden="true" />
                    <span>
                        <strong>Automate</strong> Run repeatable project tasks
                    </span>
                </div>
                <div>
                    <FiCode aria-hidden="true" />
                    <span>
                        <strong>Customize</strong> Compile Sass when needed
                    </span>
                </div>
                <div>
                    <FiZap aria-hidden="true" />
                    <span>
                        <strong>Prepare</strong> Create production assets
                    </span>
                </div>
            </div>

            <section aria-labelledby="what-build-tools-do" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>01 / WHY BUILD TOOLS?</p>
                    <h2 id="what-build-tools-do">
                        Tools automate the work between code and browser
                    </h2>
                    <p>
                        A simple HTML page can use Bootstrap’s compiled files directly. A modern app
                        often uses a build process to compile Sass, resolve JavaScript imports,
                        process assets, and create smaller files for deployment. Choose tools based
                        on your project needs; you do not need Bootstrap’s own internal build setup
                        just to use Bootstrap in an app.
                    </p>
                </div>
                <div className={styles.toolGrid}>
                    {toolCards.map(([Icon, title, description]) => (
                        <article className={styles.toolCard} key={title}>
                            <span>
                                <Icon aria-hidden="true" />
                            </span>
                            <h3>{title}</h3>
                            <p>{description}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section aria-labelledby="build-pipeline" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>02 / THE PIPELINE</p>
                    <h2 id="build-pipeline">A build pipeline, one step at a time</h2>
                    <p>
                        Each tool has one job. Together, they turn editable source code into files
                        the browser can load.
                    </p>
                </div>
                <ol className={styles.pipeline}>
                    {pipeline.map(([number, title, description]) => (
                        <li key={number}>
                            <span className={styles.pipelineNumber}>{number}</span>
                            <span className={styles.pipelineIcon}>
                                {number === "05" ? (
                                    <FiPackage aria-hidden="true" />
                                ) : (
                                    <FiCheck aria-hidden="true" />
                                )}
                            </span>
                            <div>
                                <h3>{title}</h3>
                                <p>{description}</p>
                            </div>
                            {number !== "05" && <FiArrowRight aria-hidden="true" />}
                        </li>
                    ))}
                </ol>
            </section>

            <section aria-labelledby="starter-workflow" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>03 / VITE STARTER</p>
                    <h2 id="starter-workflow">Set up a small Bootstrap and React project</h2>
                    <p>
                        Vite provides a development server and a production build. Bootstrap’s
                        compiled CSS works without Sass, but Sass is useful when you want to compile
                        Bootstrap’s source styles or customize its Sass variables.
                    </p>
                </div>
                <div className={styles.setupGrid}>
                    <CodeBlock label="Terminal / create and install">{installCommands}</CodeBlock>
                    <CodeBlock label="package.json / common scripts">{scriptsExample}</CodeBlock>
                </div>
                <div className={styles.commandCards}>
                    <article>
                        <code>npm run dev</code>
                        <span>Start the local development server.</span>
                    </article>
                    <article>
                        <code>npm run build</code>
                        <span>Compile and optimize the production app.</span>
                    </article>
                    <article>
                        <code>npm run preview</code>
                        <span>Inspect the production build locally.</span>
                    </article>
                </div>
            </section>

            <section aria-labelledby="sass-and-autoprefixer" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>04 / SASS + POSTCSS</p>
                    <h2 id="sass-and-autoprefixer">Compile Sass and process CSS</h2>
                    <p>
                        Install the Sass compiler if you import <code>.scss</code> files. Vite
                        detects Sass imports and compiles them during development and production
                        builds. Autoprefixer can be added as a PostCSS plugin to add prefixes for
                        the project’s browser targets. Bootstrap’s own precompiled CSS already
                        includes its official processing.
                    </p>
                </div>
                <div className={styles.sassGrid}>
                    <CodeBlock label="src/scss/main.scss">{sassEntry}</CodeBlock>
                    <CodeBlock label="src/main.jsx / import once">{appEntry}</CodeBlock>
                </div>
                <details className={styles.optionalDetails}>
                    <summary>Optional: configure Autoprefixer with PostCSS</summary>
                    <p>
                        Install Autoprefixer as a development dependency. Vite can load the PostCSS
                        configuration from the project root.
                    </p>
                    <CodeBlock label="postcss.config.js">{postcssConfig}</CodeBlock>
                </details>
                <aside className={styles.noteCard}>
                    <FiAlertCircle aria-hidden="true" />
                    <p>
                        <strong>When to skip Sass:</strong> If Bootstrap’s default compiled CSS is
                        enough, import <code>bootstrap/dist/css/bootstrap.min.css</code> and leave
                        Sass out of the setup. Add a compiler only when your project needs it.
                    </p>
                </aside>
            </section>

            <section aria-labelledby="bootstrap-project-tools" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>05 / APP TOOLS VS FRAMEWORK TOOLS</p>
                    <h2 id="bootstrap-project-tools">
                        Do not confuse using Bootstrap with building Bootstrap
                    </h2>
                    <p>
                        Bootstrap’s repository has scripts for compiling the framework, running its
                        tests, and building its documentation. Those scripts serve Bootstrap
                        contributors. An application developer normally installs the Bootstrap
                        package and uses their own app’s bundler and scripts.
                    </p>
                </div>
                <div className={styles.compareGrid}>
                    <article>
                        <span className={styles.compareTag}>YOUR APP</span>
                        <h3>Consume Bootstrap</h3>
                        <ul>
                            <li>
                                <FiCheck aria-hidden="true" /> Install the Bootstrap package
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Use Vite, Webpack, or Parcel for your
                                app
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Import compiled CSS or customize with
                                Sass
                            </li>
                        </ul>
                    </article>
                    <article className={styles.frameworkCard}>
                        <span className={styles.compareTag}>BOOTSTRAP SOURCE REPO</span>
                        <h3>Develop Bootstrap itself</h3>
                        <ul>
                            <li>
                                <FiTool aria-hidden="true" /> Compile framework source and docs
                            </li>
                            <li>
                                <FiTool aria-hidden="true" /> Run framework tests and repository
                                scripts
                            </li>
                            <li>
                                <FiTool aria-hidden="true" /> Intended for framework contributors
                            </li>
                        </ul>
                    </article>
                </div>
            </section>

            <section aria-labelledby="build-recap" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>06 / BUILD CHECKLIST</p>
                    <h2 id="build-recap">Check your app before deployment</h2>
                    <p>
                        A successful local development server is useful, but production builds can
                        reveal different issues.
                    </p>
                </div>
                <div className={styles.checkGrid}>
                    <div>
                        <span>01</span>
                        <p>
                            Dependencies are listed in package.json and installed from the project
                            root.
                        </p>
                    </div>
                    <div>
                        <span>02</span>
                        <p>
                            Bootstrap CSS is imported once; JavaScript is included only when needed.
                        </p>
                    </div>
                    <div>
                        <span>03</span>
                        <p>
                            Sass compiler and PostCSS plugins are installed only when the project
                            uses them.
                        </p>
                    </div>
                    <div>
                        <span>04</span>
                        <p>The production build completes without errors.</p>
                    </div>
                    <div>
                        <span>05</span>
                        <p>Preview the built app and check layout, routes, and assets.</p>
                    </div>
                </div>
            </section>

            <section aria-labelledby="practice-build-tools" className={styles.practiceSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>07 / PRACTICE WITH ANSWERS</p>
                    <h2 id="practice-build-tools">Choose the right tool for the job</h2>
                    <p>Try each question, then expand the answer to review your understanding.</p>
                </div>
                <div className={styles.exerciseGrid}>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 01</span>
                        <h3>
                            You only use Bootstrap’s ready-made CSS in a simple app. Must you add
                            Sass?
                        </h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                No. Import the compiled CSS from the Bootstrap package. Add Sass
                                only if you need to compile source styles or customize Sass
                                variables.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 02</span>
                        <h3>Which tool compiles a .scss file into CSS?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                A Sass compiler, such as Dart Sass. A bundler can invoke it as part
                                of the app’s build pipeline.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 03</span>
                        <h3>
                            Do you need Bootstrap’s own repository scripts to build your Vite app?
                        </h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                No. Those scripts build and test Bootstrap itself. Use your
                                application’s Vite scripts and install Bootstrap as a dependency.
                            </p>
                        </details>
                    </article>
                </div>
            </section>

            <nav aria-label="Getting started lessons" className={styles.lessonFooter}>
                <NavLink className={styles.previousLink} to="/getting-started/javascript">
                    <FiArrowLeft aria-hidden="true" />
                    <span>
                        <small>PREVIOUS LESSON</small>JavaScript
                    </span>
                </NavLink>
                <NavLink className={styles.nextLink} to="/getting-started/webpack">
                    <span>
                        <small>NEXT LESSON</small>Webpack
                    </span>
                    <FiArrowRight aria-hidden="true" />
                </NavLink>
            </nav>
        </div>
    </article>
);

export default BuildTools;
