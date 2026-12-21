import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiDownload,
    FiExternalLink,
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

const cdnCss = `<link
  href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css"
  rel="stylesheet"
  integrity="sha384-yEPZ7jP9S0QKiUQ0m3jjsO4ProIW7wvR9gXkI7JOGa2XVsw53Yke2bsdkBbjmmiX"
  crossorigin="anonymous"
>`;

const cdnJs = `<script
  src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/js/bootstrap.bundle.min.js"
  integrity="sha384-WyOxWvTyr1QaMPfiPJSv76iReVthorl5uWlFtZPyK0IE0hB0Gzo9y5Bp9mYanr8Bu"
  crossorigin="anonymous"
></script>`;

const installCommand = `npm install bootstrap`;

const reactSetup = `// src/main.jsx
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import App from "./App.jsx";

// Render your React app below as usual.`;

const downloadChecklist = [
    "Choose one setup method for the project: CDN or a package manager.",
    "Load Bootstrap CSS before your own styles so your styles can customize it.",
    "Add Bootstrap JavaScript only if you use interactive Bootstrap plugins.",
    "Keep CSS and JavaScript on the same Bootstrap version.",
    "Test the page at narrow and wide screen sizes after adding the files.",
];

const Download = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/getting-started">Getting started</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Download</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiDownload aria-hidden="true" /> GETTING STARTED / 02
                    </p>
                    <h1>Add Bootstrap to your project.</h1>
                    <p className={styles.heroText}>
                        Bootstrap can arrive through a CDN or through your project’s package
                        manager. Pick the method that fits how you work, then include only the files
                        and features your page needs.
                    </p>
                    <div className={styles.heroActions}>
                        <a className={styles.primaryButton} href="#choose-method">
                            Choose a method <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            className={styles.textLink}
                            href="https://getbootstrap.com/docs/5.3/getting-started/download/"
                            rel="noreferrer"
                            target="_blank"
                        >
                            Official download guide <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div aria-label="Bootstrap setup choices" className={styles.heroVisual}>
                    <div className={styles.visualTopline}>
                        <span>BOOTSTRAP 5.3</span>
                        <FiShield aria-hidden="true" />
                    </div>
                    <div className={styles.visualMark}>B</div>
                    <div className={styles.visualChoices}>
                        <span>
                            <FiZap aria-hidden="true" /> CDN
                        </span>
                        <span>
                            <FiPackage aria-hidden="true" /> npm
                        </span>
                    </div>
                    <p>One toolkit. Choose the setup that suits your workflow.</p>
                </div>
            </header>

            <div className={styles.quickFacts}>
                <div>
                    <FiZap aria-hidden="true" />
                    <span>
                        <strong>Quick preview</strong> Use a CDN to try it fast
                    </span>
                </div>
                <div>
                    <FiPackage aria-hidden="true" />
                    <span>
                        <strong>Project workflow</strong> Install with npm for Vite
                    </span>
                </div>
                <div>
                    <FiShield aria-hidden="true" />
                    <span>
                        <strong>Safer delivery</strong> Keep versions and integrity aligned
                    </span>
                </div>
            </div>

            <section aria-labelledby="choose-method" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>01 / PICK A SETUP</p>
                    <h2 id="choose-method">Two common ways to include Bootstrap</h2>
                    <p>
                        Both approaches provide Bootstrap’s compiled CSS and JavaScript. A CDN is
                        convenient for a quick static page. A package manager is usually easier to
                        maintain in a Vite or React application because dependencies are recorded
                        with the project.
                    </p>
                </div>
                <div className={styles.methodGrid}>
                    <article className={styles.methodCard}>
                        <span className={styles.cardIcon}>
                            <FiZap aria-hidden="true" />
                        </span>
                        <p className={styles.cardKicker}>OPTION A / CDN</p>
                        <h3>Try it directly in HTML</h3>
                        <p>
                            Reference the hosted CSS in your document’s <code>&lt;head&gt;</code>.
                            Add the JavaScript bundle just before the closing{" "}
                            <code>&lt;/body&gt;</code>
                            only when you need Bootstrap’s interactive plugins.
                        </p>
                        <ul>
                            <li>
                                <FiCheck aria-hidden="true" /> No install command
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Handy for a quick demo
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Requires a network connection
                            </li>
                        </ul>
                    </article>
                    <article className={`${styles.methodCard} ${styles.featuredCard}`}>
                        <span className={styles.cardIcon}>
                            <FiPackage aria-hidden="true" />
                        </span>
                        <p className={styles.cardKicker}>OPTION B / PACKAGE</p>
                        <h3>Install it in your app</h3>
                        <p>
                            Add Bootstrap as a project dependency, then import its CSS from your
                            application entry file. This is a practical default for Vite and React
                            projects that already use npm.
                        </p>
                        <ul>
                            <li>
                                <FiCheck aria-hidden="true" /> Version recorded in package files
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Works with your local build
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Easy to update with npm
                            </li>
                        </ul>
                    </article>
                </div>
            </section>

            <section aria-labelledby="cdn-setup" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>02 / CDN</p>
                    <h2 id="cdn-setup">Use Bootstrap from a CDN</h2>
                    <p>
                        Copy the matching Bootstrap CSS and JavaScript bundle tags from the official
                        guide. Subresource Integrity (SRI) lets the browser check that a downloaded
                        file matches the expected content. Keep each integrity value paired with its
                        exact file version.
                    </p>
                </div>
                <div className={styles.codeGrid}>
                    <CodeBlock label="Inside <head> / Bootstrap CSS">{cdnCss}</CodeBlock>
                    <CodeBlock label="Before </body> / Optional JavaScript">{cdnJs}</CodeBlock>
                </div>
                <aside className={styles.noteCard}>
                    <span className={styles.noteIcon}>
                        <FiShield aria-hidden="true" />
                    </span>
                    <div>
                        <h3>Why is there a long integrity value?</h3>
                        <p>
                            It is an SRI hash. If you change the CDN version, copy the integrity
                            value for that same version from Bootstrap’s official documentation. A
                            mismatched hash can make the browser refuse the file.
                        </p>
                    </div>
                </aside>
            </section>

            <section aria-labelledby="npm-setup" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>03 / NPM + VITE</p>
                    <h2 id="npm-setup">Install Bootstrap in a React project</h2>
                    <p>
                        Run the install command from the folder that contains your app’s
                        <code> package.json</code>. Vite then bundles the imported stylesheet with
                        the rest of the application.
                    </p>
                </div>
                <div className={styles.installLayout}>
                    <div className={styles.installSteps}>
                        <div>
                            <span>01</span>
                            <p>Open a terminal in your project folder.</p>
                        </div>
                        <div>
                            <span>02</span>
                            <p>Install Bootstrap with npm.</p>
                        </div>
                        <div>
                            <span>03</span>
                            <p>Import Bootstrap CSS once in your entry file.</p>
                        </div>
                        <div>
                            <span>04</span>
                            <p>Add the JavaScript bundle only for plugins you use.</p>
                        </div>
                    </div>
                    <div className={styles.installCode}>
                        <CodeBlock label="Terminal">{installCommand}</CodeBlock>
                        <CodeBlock label="src/main.jsx">{reactSetup}</CodeBlock>
                    </div>
                </div>
                <aside className={styles.warningCard}>
                    <strong>Keep one setup method per app.</strong>
                    <p>
                        Avoid importing the package and loading another Bootstrap CDN copy at the
                        same time. Duplicate CSS or JavaScript can make behavior difficult to
                        understand and debug.
                    </p>
                </aside>
            </section>

            <section aria-labelledby="what-to-include" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>04 / CSS OR JAVASCRIPT?</p>
                    <h2 id="what-to-include">Load only what your interface needs</h2>
                    <p>
                        Bootstrap’s visual classes come from CSS. Interactive components such as
                        dropdowns, modals, tooltips, and offcanvas panels also need Bootstrap’s
                        JavaScript plugins.
                    </p>
                </div>
                <div className={styles.decisionGrid}>
                    <article className={styles.decisionCard}>
                        <p className={styles.decisionLabel}>CSS ONLY</p>
                        <h3>Static styling and layout</h3>
                        <p>
                            Use CSS for the grid, spacing utilities, typography, buttons, and cards.
                        </p>
                        <code>import "bootstrap/dist/css/bootstrap.min.css";</code>
                    </article>
                    <article className={styles.decisionCard}>
                        <p className={styles.decisionLabel}>CSS + JS</p>
                        <h3>Interactive Bootstrap plugins</h3>
                        <p>
                            Add the bundle when using Bootstrap’s own JavaScript-driven behavior.
                            The bundle includes Popper for plugins that need it.
                        </p>
                        <code>import "bootstrap/dist/js/bootstrap.bundle.min.js";</code>
                    </article>
                </div>
            </section>

            <section aria-labelledby="check-before-building" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>05 / QUICK CHECK</p>
                    <h2 id="check-before-building">Before you start building</h2>
                    <p>Use this small checklist to catch common setup mistakes early.</p>
                </div>
                <ol className={styles.checklist}>
                    {downloadChecklist.map((item, index) => (
                        <li key={item}>
                            <span>{String(index + 1).padStart(2, "0")}</span>
                            {item}
                        </li>
                    ))}
                </ol>
            </section>

            <section aria-labelledby="practice-download" className={styles.exerciseSection}>
                <div className={styles.exerciseHeader}>
                    <p className={styles.sectionIndex}>06 / PRACTICE</p>
                    <h2 id="practice-download">Choose the right setup</h2>
                    <p>
                        Try each question first, then open the answer notes to check your reasoning.
                    </p>
                </div>
                <div className={styles.exerciseGrid}>
                    <article className={styles.exerciseCard}>
                        <span className={styles.exerciseNumber}>01</span>
                        <h3>
                            You are making a one-file HTML experiment. Which method is quickest?
                        </h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                A CDN is a quick choice because you can reference the hosted CSS
                                directly without installing a package. Add its JavaScript bundle
                                only if the experiment uses interactive Bootstrap plugins.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span className={styles.exerciseNumber}>02</span>
                        <h3>
                            Your Vite app already has package.json. Where should Bootstrap be
                            installed?
                        </h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                Run <code>npm install bootstrap</code> from that app’s folder, then
                                import its CSS once from the app entry file, such as
                                <code> src/main.jsx</code>.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span className={styles.exerciseNumber}>03</span>
                        <h3>
                            A page uses only the grid and cards. Does it need Bootstrap JavaScript?
                        </h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                No. Those visual styles work with Bootstrap CSS. Include JavaScript
                                when you need behavior from a Bootstrap plugin such as a modal or
                                dropdown.
                            </p>
                        </details>
                    </article>
                </div>
            </section>

            <nav aria-label="Getting started lessons" className={styles.lessonFooter}>
                <NavLink className={styles.previousLink} to="/getting-started/introduction">
                    <FiArrowLeft aria-hidden="true" />
                    <span>
                        <small>PREVIOUS LESSON</small>Introduction
                    </span>
                </NavLink>
                <NavLink className={styles.nextLink} to="/getting-started/contents">
                    <span>
                        <small>NEXT LESSON</small>Contents
                    </span>
                    <FiArrowRight aria-hidden="true" />
                </NavLink>
            </nav>
        </div>
    </article>
);

export default Download;
