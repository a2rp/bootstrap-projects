import {
    FiArchive,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiCompass,
    FiExternalLink,
    FiFileText,
    FiLayers,
    FiPackage,
    FiShield,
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

const compiledTree = `bootstrap/
├── css/
│   ├── bootstrap.css             full CSS, readable
│   ├── bootstrap.min.css         full CSS, compact
│   ├── bootstrap.rtl.min.css     full CSS, right-to-left
│   ├── bootstrap-grid.min.css    grid and flex utilities
│   ├── bootstrap-reboot.min.css  base element styles
│   └── bootstrap-utilities.min.css utility classes
└── js/
    ├── bootstrap.bundle.min.js   plugins plus Popper
    ├── bootstrap.min.js          plugins without Popper
    └── bootstrap.esm.min.js      ES module build`;

const packageUse = `// Full compiled stylesheet
import "bootstrap/dist/css/bootstrap.min.css";

// Optional: include when you need Bootstrap's JavaScript plugins.
import "bootstrap/dist/js/bootstrap.bundle.min.js";`;

const partialUse = `// Choose a smaller CSS build only when its limited scope is enough.
import "bootstrap/dist/css/bootstrap-grid.min.css";

// This provides the grid and flex utilities, not Bootstrap's full set
// of typography, components, and utility classes.`;

const assetCards = [
    {
        icon: FiLayers,
        title: "Full CSS",
        file: "bootstrap.min.css",
        text: "The normal choice for a complete Bootstrap design system: layout, content styles, components, and utilities.",
        tag: "CSS",
    },
    {
        icon: FiCompass,
        title: "Grid build",
        file: "bootstrap-grid.min.css",
        text: "A narrower stylesheet with the grid system and flex utilities. It does not include every component or utility.",
        tag: "CSS / PARTIAL",
    },
    {
        icon: FiFileText,
        title: "Reboot build",
        file: "bootstrap-reboot.min.css",
        text: "Bootstrap’s base element styles. It is useful when you need the Reboot foundation without the full framework.",
        tag: "CSS / PARTIAL",
    },
    {
        icon: FiZap,
        title: "JavaScript bundle",
        file: "bootstrap.bundle.min.js",
        text: "Bootstrap’s compiled plugins with Popper included for features such as dropdowns and tooltips.",
        tag: "JAVASCRIPT",
    },
];

const sourceFolders = [
    ["scss/", "Source Sass files used to customize and compile Bootstrap CSS."],
    ["js/", "Source JavaScript modules for Bootstrap plugins."],
    ["dist/", "Ready-to-use compiled CSS and JavaScript files."],
    ["site/content/docs/", "Documentation source, guides, and example pages."],
];

const CodeContents = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/getting-started">Getting started</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Contents</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiArchive aria-hidden="true" /> GETTING STARTED / 03
                    </p>
                    <h1>Know what is inside Bootstrap.</h1>
                    <p className={styles.heroText}>
                        Bootstrap ships ready-to-use CSS and JavaScript builds, smaller focused CSS
                        files, and source files for customization. Learn what each file does before
                        choosing what to include.
                    </p>
                    <div className={styles.heroActions}>
                        <a className={styles.primaryButton} href="#compiled-files">
                            Explore the files <FiArrowRight aria-hidden="true" />
                        </a>
                        <a
                            className={styles.textLink}
                            href="https://getbootstrap.com/docs/5.3/getting-started/contents/"
                            rel="noreferrer"
                            target="_blank"
                        >
                            Official contents guide <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div aria-label="Bootstrap files overview" className={styles.heroVisual}>
                    <div className={styles.visualHeader}>
                        <span>BOOTSTRAP PACKAGE</span>
                        <FiPackage aria-hidden="true" />
                    </div>
                    <div className={styles.fileStack}>
                        <div>
                            <FiLayers aria-hidden="true" />
                            <span>CSS</span>
                            <small>styles and utilities</small>
                        </div>
                        <div>
                            <FiZap aria-hidden="true" />
                            <span>JS</span>
                            <small>interactive plugins</small>
                        </div>
                        <div>
                            <FiCode aria-hidden="true" />
                            <span>SOURCE</span>
                            <small>Sass and JavaScript</small>
                        </div>
                    </div>
                    <p>Pick the smallest build that covers your actual needs.</p>
                </div>
            </header>

            <div className={styles.quickFacts}>
                <div>
                    <FiLayers aria-hidden="true" />
                    <span>
                        <strong>Compiled files</strong> Ready to include
                    </span>
                </div>
                <div>
                    <FiCode aria-hidden="true" />
                    <span>
                        <strong>Source files</strong> For customization
                    </span>
                </div>
                <div>
                    <FiShield aria-hidden="true" />
                    <span>
                        <strong>Source maps</strong> Helpful while debugging
                    </span>
                </div>
            </div>

            <section aria-labelledby="compiled-files" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>01 / THE DISTRIBUTION</p>
                    <h2 id="compiled-files">Compiled files are ready to use</h2>
                    <p>
                        The compiled distribution is the easiest starting point. It contains
                        browser-ready CSS and JavaScript, so you can include it with a CDN or use
                        files from the npm package. Minified files have shorter names and smaller
                        transfer sizes; the regular files are easier to inspect while learning.
                    </p>
                </div>
                <div className={styles.treePanel}>
                    <div className={styles.treeHeader}>
                        <span>COMPILED DISTRIBUTION</span>
                        <FiArchive aria-hidden="true" />
                    </div>
                    <pre>
                        <code>{compiledTree}</code>
                    </pre>
                </div>
                <div className={styles.assetGrid}>
                    {assetCards.map(({ icon: Icon, title, file, text, tag }) => (
                        <article className={styles.assetCard} key={file}>
                            <div className={styles.assetTopline}>
                                <span className={styles.assetIcon}>
                                    <Icon aria-hidden="true" />
                                </span>
                                <span className={styles.assetTag}>{tag}</span>
                            </div>
                            <h3>{title}</h3>
                            <code className={styles.fileName}>{file}</code>
                            <p>{text}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section aria-labelledby="css-flavors" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>02 / CSS CHOICES</p>
                    <h2 id="css-flavors">Choose a CSS build with care</h2>
                    <p>
                        The full stylesheet includes Bootstrap’s layout, content styles, components,
                        and utilities. Focused builds can reduce what you load, but they do not
                        provide the entire framework. RTL builds adapt Bootstrap styles for
                        right-to-left language layouts.
                    </p>
                </div>
                <div className={styles.cssComparison}>
                    <article className={styles.compareCard}>
                        <span className={styles.compareNumber}>01</span>
                        <h3>Full build</h3>
                        <p>
                            <code>bootstrap.min.css</code>
                        </p>
                        <ul>
                            <li>
                                <FiCheck aria-hidden="true" /> Layout and grid
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Content and components
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Utility classes
                            </li>
                        </ul>
                        <strong>Best default for learning and regular app pages.</strong>
                    </article>
                    <article className={styles.compareCard}>
                        <span className={styles.compareNumber}>02</span>
                        <h3>Focused build</h3>
                        <p>
                            <code>bootstrap-grid.min.css</code>
                        </p>
                        <ul>
                            <li>
                                <FiCheck aria-hidden="true" /> Grid layout classes
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Flex utilities
                            </li>
                            <li className={styles.mutedItem}>No complete component styles</li>
                        </ul>
                        <strong>Use when you deliberately need only that subset.</strong>
                    </article>
                </div>
                <CodeBlock label="Import the full build or a focused CSS file">
                    {partialUse}
                </CodeBlock>
            </section>

            <section aria-labelledby="javascript-builds" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>03 / JAVASCRIPT BUILDS</p>
                    <h2 id="javascript-builds">Bundle or no bundle?</h2>
                    <p>
                        The bundle includes Popper, a positioning library used by some plugins. The
                        non-bundled build does not include Popper, so you must provide Popper
                        separately if a plugin you use depends on it. If you do not use any
                        JavaScript-powered Bootstrap plugins, you can omit Bootstrap JavaScript.
                    </p>
                </div>
                <div className={styles.jsOptions}>
                    <article>
                        <span className={styles.jsIcon}>
                            <FiZap aria-hidden="true" />
                        </span>
                        <div>
                            <h3>Bundle</h3>
                            <code>bootstrap.bundle.min.js</code>
                            <p>
                                Includes Bootstrap plugins and Popper. Convenient for a CDN script
                                or a simple static page.
                            </p>
                        </div>
                        <span className={styles.included}>POPPER INCLUDED</span>
                    </article>
                    <article>
                        <span className={styles.jsIcon}>
                            <FiCode aria-hidden="true" />
                        </span>
                        <div>
                            <h3>Separate build</h3>
                            <code>bootstrap.min.js</code>
                            <p>
                                Includes plugins without Popper. Add Popper yourself when a plugin
                                needs it.
                            </p>
                        </div>
                        <span className={styles.notIncluded}>POPPER SEPARATE</span>
                    </article>
                    <article>
                        <span className={styles.jsIcon}>
                            <FiPackage aria-hidden="true" />
                        </span>
                        <div>
                            <h3>ES module build</h3>
                            <code>bootstrap.esm.min.js</code>
                            <p>
                                Provided as an ES module. Follow Bootstrap’s JavaScript guide for
                                module usage and dependencies.
                            </p>
                        </div>
                        <span className={styles.included}>MODULE FORMAT</span>
                    </article>
                </div>
                <aside className={styles.cautionCard}>
                    <FiShield aria-hidden="true" />
                    <p>
                        <strong>Using React?</strong> Bootstrap CSS works well with React.
                        Bootstrap’s JavaScript plugins directly manipulate the DOM and can conflict
                        with React’s DOM rendering. Prefer React state or a React-compatible
                        component library for interactive UI unless you have a specific reason to
                        integrate the plugins.
                    </p>
                </aside>
            </section>

            <section aria-labelledby="source-files" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>04 / SOURCE PACKAGE</p>
                    <h2 id="source-files">Source files are for building Bootstrap</h2>
                    <p>
                        A source download contains more than the compiled distribution. Sass and
                        JavaScript source files let developers customize Bootstrap and compile a
                        tailored build. This workflow needs build tools; ordinary app projects
                        usually start with the compiled package instead.
                    </p>
                </div>
                <div className={styles.sourceList}>
                    {sourceFolders.map(([folder, description], index) => (
                        <div className={styles.sourceRow} key={folder}>
                            <span>{String(index + 1).padStart(2, "0")}</span>
                            <code>{folder}</code>
                            <p>{description}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section aria-labelledby="npm-package" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>05 / USING THE PACKAGE</p>
                    <h2 id="npm-package">Import files from npm</h2>
                    <p>
                        After installing Bootstrap, import the compiled CSS from your application
                        entry point. Add the JavaScript bundle only if the app uses Bootstrap
                        plugins, and remember the React compatibility note above.
                    </p>
                </div>
                <CodeBlock label="src/main.jsx">{packageUse}</CodeBlock>
                <div className={styles.tipCard}>
                    <FiPackage aria-hidden="true" />
                    <p>
                        <strong>Keep imports centralized.</strong> Import global Bootstrap CSS once
                        near your app entry point. Avoid importing it in every page or component.
                    </p>
                </div>
            </section>

            <section aria-labelledby="practice-contents" className={styles.practiceSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>06 / PRACTICE WITH ANSWERS</p>
                    <h2 id="practice-contents">Pick the file that fits</h2>
                    <p>
                        Answer each question, then expand the explanation to check what you learned.
                    </p>
                </div>
                <div className={styles.exerciseGrid}>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 01</span>
                        <h3>
                            You need the complete Bootstrap component and utility set. Which
                            stylesheet should you choose?
                        </h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                Choose the full build, such as <code>bootstrap.min.css</code>. The
                                grid-only file does not include all Bootstrap components and
                                utilities.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 02</span>
                        <h3>
                            Your dropdown needs Popper for positioning. Which JavaScript file
                            already includes it?
                        </h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                Use <code>bootstrap.bundle.min.js</code>. The bundle contains
                                Bootstrap’s plugins and Popper.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 03</span>
                        <h3>
                            You only need Bootstrap’s grid and flex utilities. Which focused build
                            could you investigate?
                        </h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                <code>bootstrap-grid.min.css</code> provides the grid and flex
                                utilities. Check its documented scope because it is not the full
                                framework.
                            </p>
                        </details>
                    </article>
                </div>
            </section>

            <nav aria-label="Getting started lessons" className={styles.lessonFooter}>
                <NavLink className={styles.previousLink} to="/getting-started/download">
                    <FiArrowLeft aria-hidden="true" />
                    <span>
                        <small>PREVIOUS LESSON</small>Download
                    </span>
                </NavLink>
                <NavLink className={styles.nextLink} to="/getting-started/browsers-and-devices">
                    <span>
                        <small>NEXT LESSON</small>Browsers &amp; devices
                    </span>
                    <FiArrowRight aria-hidden="true" />
                </NavLink>
            </nav>
        </div>
    </article>
);

export default CodeContents;
