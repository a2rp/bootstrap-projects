import {
    FiAlertCircle,
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiLayers,
    FiMousePointer,
    FiPackage,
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

const collapseExample = `<button
  class="btn btn-primary"
  type="button"
  data-bs-toggle="collapse"
  data-bs-target="#lessonDetails"
  aria-expanded="false"
  aria-controls="lessonDetails"
>
  Show lesson details
</button>

<div class="collapse mt-3" id="lessonDetails">
  <div class="card card-body">
    This panel opens and closes with Bootstrap's Collapse plugin.
  </div>
</div>`;

const modalExample = `<button
  class="btn btn-outline-primary"
  type="button"
  data-bs-toggle="modal"
  data-bs-target="#welcomeModal"
>
  Open welcome dialog
</button>

<div class="modal fade" id="welcomeModal" tabindex="-1" aria-labelledby="welcomeTitle" aria-hidden="true">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="modal-title fs-5" id="welcomeTitle">Welcome</h2>
        <button class="btn-close" type="button" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body">This dialog is controlled by Bootstrap JavaScript.</div>
    </div>
  </div>
</div>`;

const viteImport = `// src/main.jsx
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// Keep the JavaScript import only if you use Bootstrap plugins.`;

const programmaticExample = `import { Modal } from "bootstrap";

const modalElement = document.querySelector("#welcomeModal");
const modal = Modal.getOrCreateInstance(modalElement);

document.querySelector("#openModalButton").addEventListener("click", () => {
  modal.show();
});

modalElement.addEventListener("shown.bs.modal", () => {
  console.log("The modal has finished opening.");
});`;

const pluginCards = [
    ["Collapse", "Expand or hide a region of content."],
    ["Dropdown", "Show a menu anchored to a button. Uses Popper for positioning."],
    ["Modal", "Display a dialog with backdrop, focus, and keyboard behavior."],
    ["Tooltip", "Reveal a short label on hover or focus. Requires Popper."],
    ["Carousel", "Move through a sequence of slides with controls."],
    ["Offcanvas", "Show a panel that slides in from an edge of the screen."],
];

const JavaScript = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/getting-started">Getting started</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">JavaScript</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiZap aria-hidden="true" /> GETTING STARTED / 05
                    </p>
                    <h1>Give Bootstrap components behavior.</h1>
                    <p className={styles.heroText}>
                        Bootstrap’s JavaScript plugins add interactions such as collapses, menus,
                        modals, and tooltips. Learn when JavaScript is needed, how data attributes
                        control plugins, and when to use the programmatic API.
                    </p>
                    <div className={styles.heroActions}>
                        <a className={styles.primaryButton} href="#data-api">
                            Start with data attributes <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            className={styles.textLink}
                            href="https://getbootstrap.com/docs/5.3/getting-started/javascript/"
                            rel="noreferrer"
                            target="_blank"
                        >
                            Official JavaScript guide <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div aria-label="Bootstrap interaction flow" className={styles.heroVisual}>
                    <div className={styles.visualLabel}>
                        <span>USER ACTION</span>
                        <span>PLUGIN RESPONSE</span>
                    </div>
                    <div className={styles.flowStage}>
                        <div className={styles.flowNode}>
                            <FiMousePointer aria-hidden="true" />
                            <strong>Click</strong>
                            <small>a trigger</small>
                        </div>
                        <div className={styles.flowArrow}>
                            <i />
                            <FiArrowRight aria-hidden="true" />
                        </div>
                        <div className={styles.flowNode}>
                            <FiLayers aria-hidden="true" />
                            <strong>Toggle</strong>
                            <small>a component</small>
                        </div>
                    </div>
                    <div className={styles.visualFooter}>
                        <span>
                            <FiCode aria-hidden="true" /> HTML attributes
                        </span>
                        <span>
                            <FiZap aria-hidden="true" /> Plugin behavior
                        </span>
                    </div>
                </div>
            </header>

            <div className={styles.quickFacts}>
                <div>
                    <FiPackage aria-hidden="true" />
                    <span>
                        <strong>Optional</strong> CSS does not need the plugins
                    </span>
                </div>
                <div>
                    <FiMousePointer aria-hidden="true" />
                    <span>
                        <strong>Data API</strong> Start with markup attributes
                    </span>
                </div>
                <div>
                    <FiCode aria-hidden="true" />
                    <span>
                        <strong>Programmatic</strong> Use JavaScript when needed
                    </span>
                </div>
            </div>

            <section aria-labelledby="what-javascript-does" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>01 / THE ROLE OF JAVASCRIPT</p>
                    <h2 id="what-javascript-does">CSS styles it; plugins make it interactive</h2>
                    <p>
                        Most Bootstrap layout classes, utilities, and static components are styled
                        by CSS alone. Add Bootstrap JavaScript when a component needs behavior such
                        as opening, closing, toggling, sliding, or positioning. You do not need the
                        plugins for every Bootstrap page.
                    </p>
                </div>
                <div className={styles.roleGrid}>
                    <article>
                        <span className={styles.roleIcon}>
                            <FiLayers aria-hidden="true" />
                        </span>
                        <p className={styles.roleLabel}>CSS ONLY</p>
                        <h3>Visual building blocks</h3>
                        <p>
                            Grid, typography, spacing utilities, buttons, cards, and many form
                            styles work with Bootstrap CSS.
                        </p>
                    </article>
                    <article className={styles.roleInteractive}>
                        <span className={styles.roleIcon}>
                            <FiZap aria-hidden="true" />
                        </span>
                        <p className={styles.roleLabel}>CSS + JAVASCRIPT</p>
                        <h3>Interactive plugins</h3>
                        <p>
                            Collapse, dropdown, modal, carousel, offcanvas, and other interactive
                            behaviors need a plugin.
                        </p>
                    </article>
                </div>
            </section>

            <section aria-labelledby="add-javascript" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>02 / ADD THE PLUGINS</p>
                    <h2 id="add-javascript">Include Bootstrap JavaScript once</h2>
                    <p>
                        In a Vite project, install Bootstrap and import its bundle from the app
                        entry file. The bundle includes Popper, which is required by positioning
                        plugins such as dropdowns and tooltips. Avoid loading the bundle a second
                        time from the HTML page.
                    </p>
                </div>
                <div className={styles.setupLayout}>
                    <div className={styles.setupSteps}>
                        <div>
                            <span>01</span>
                            <p>Install Bootstrap in the app folder.</p>
                        </div>
                        <div>
                            <span>02</span>
                            <p>Import the CSS once in the application entry.</p>
                        </div>
                        <div>
                            <span>03</span>
                            <p>Import the JavaScript bundle only if needed.</p>
                        </div>
                        <div>
                            <span>04</span>
                            <p>Use the matching Bootstrap markup and plugin attributes.</p>
                        </div>
                    </div>
                    <CodeBlock label="src/main.jsx">{viteImport}</CodeBlock>
                </div>
                <aside className={styles.noteCard}>
                    <FiAlertCircle aria-hidden="true" />
                    <p>
                        <strong>Do not include both compiled builds.</strong> Choose one Bootstrap
                        JavaScript bundle, or choose individual plugins. Loading both can initialize
                        behavior more than once.
                    </p>
                </aside>
            </section>

            <section aria-labelledby="data-api" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>03 / DATA API</p>
                    <h2 id="data-api">Let attributes connect triggers and targets</h2>
                    <p>
                        The data API is a beginner-friendly way to activate many plugins directly
                        from HTML. A trigger uses a <code>data-bs-toggle</code> attribute and points
                        to its target. Keep the target ID unique, and make the trigger’s accessible
                        state clear.
                    </p>
                </div>
                <div className={styles.exampleIntro}>
                    <div>
                        <span className={styles.exampleBadge}>EXAMPLE 01</span>
                        <h3>Collapse a details panel</h3>
                        <p>
                            The button identifies the Collapse plugin and targets the element with
                            the matching ID.
                        </p>
                    </div>
                    <CodeBlock label="HTML / Collapse plugin">{collapseExample}</CodeBlock>
                </div>
                <div className={styles.attributeMap}>
                    <div>
                        <code>data-bs-toggle="collapse"</code>
                        <span>Chooses the plugin</span>
                    </div>
                    <div>
                        <code>data-bs-target="#lessonDetails"</code>
                        <span>Finds the target element</span>
                    </div>
                    <div>
                        <code>aria-controls="lessonDetails"</code>
                        <span>Describes the controlled region</span>
                    </div>
                    <div>
                        <code>aria-expanded="false"</code>
                        <span>Reports the initial state</span>
                    </div>
                </div>
            </section>

            <section aria-labelledby="common-plugins" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>04 / COMMON PLUGINS</p>
                    <h2 id="common-plugins">Know which interface behavior needs a plugin</h2>
                    <p>
                        These plugins provide interactive behavior. Their CSS classes define
                        appearance; JavaScript manages state and transitions.
                    </p>
                </div>
                <div className={styles.pluginGrid}>
                    {pluginCards.map(([name, description], index) => (
                        <article className={styles.pluginCard} key={name}>
                            <span>{String(index + 1).padStart(2, "0")}</span>
                            <h3>{name}</h3>
                            <p>{description}</p>
                        </article>
                    ))}
                </div>
                <div className={styles.dependencyNote}>
                    <FiPackage aria-hidden="true" />
                    <p>
                        <strong>Popper dependency:</strong> Dropdowns, tooltips, and popovers use
                        Popper for positioning. The Bootstrap bundle already includes it. If you use
                        individual plugins or the non-bundled JavaScript, install and load Popper
                        where required.
                    </p>
                </div>
            </section>

            <section aria-labelledby="modal-example" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>05 / A COMPLETE COMPONENT</p>
                    <h2 id="modal-example">Build a modal with data attributes</h2>
                    <p>
                        A modal needs a trigger, a target with a unique ID, and accessible labeling.
                        The close button uses a dismiss attribute so Bootstrap can close the right
                        modal without custom event code.
                    </p>
                </div>
                <CodeBlock label="HTML / Modal trigger and dialog">{modalExample}</CodeBlock>
                <div className={styles.modalChecklist}>
                    <span>
                        <FiCheck aria-hidden="true" /> Unique ID
                    </span>
                    <span>
                        <FiCheck aria-hidden="true" /> Accessible title
                    </span>
                    <span>
                        <FiCheck aria-hidden="true" /> Close control
                    </span>
                    <span>
                        <FiCheck aria-hidden="true" /> Matching trigger target
                    </span>
                </div>
            </section>

            <section aria-labelledby="programmatic-api" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>06 / PROGRAMMATIC API</p>
                    <h2 id="programmatic-api">Use JavaScript for custom control</h2>
                    <p>
                        When behavior must respond to application logic, import a plugin class and
                        call its public methods. <code>getOrCreateInstance</code> reuses the
                        existing instance or creates one. Plugin methods can begin an animation and
                        return before that transition finishes, so listen for the corresponding
                        event if later code depends on the completed state.
                    </p>
                </div>
                <CodeBlock label="JavaScript / Control a modal and listen for completion">
                    {programmaticExample}
                </CodeBlock>
                <aside className={styles.reactWarning}>
                    <FiAlertCircle aria-hidden="true" />
                    <p>
                        <strong>Important in React:</strong> Bootstrap’s JavaScript plugins directly
                        change DOM elements, while React also manages the DOM. Their state can get
                        out of sync. Prefer React state and React-controlled components for
                        interactive features in this app; use Bootstrap CSS classes freely.
                    </p>
                </aside>
            </section>

            <section aria-labelledby="practice-js" className={styles.practiceSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>07 / PRACTICE WITH ANSWERS</p>
                    <h2 id="practice-js">Choose the right Bootstrap behavior</h2>
                    <p>Try these short challenges, then open the answers to review your choices.</p>
                </div>
                <div className={styles.exerciseGrid}>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 01</span>
                        <h3>
                            A card is only displaying text and an image. Does it need Bootstrap
                            JavaScript?
                        </h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                No. A static card uses Bootstrap CSS only. Add JavaScript only when
                                you need an interactive plugin behavior.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 02</span>
                        <h3>
                            You want a button to reveal a hidden panel without writing custom event
                            code. What can you use?
                        </h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                Use the Collapse plugin’s data API. Add{" "}
                                <code>data-bs-toggle="collapse"</code> and point{" "}
                                <code>data-bs-target</code> at the panel ID.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 03</span>
                        <h3>
                            A dropdown does not position correctly with a plugin-only import. What
                            dependency should you check?
                        </h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                Check that Popper is installed and loaded. The Bootstrap bundle
                                includes Popper; the non-bundled build does not.
                            </p>
                        </details>
                    </article>
                </div>
            </section>

            <nav aria-label="Getting started lessons" className={styles.lessonFooter}>
                <NavLink className={styles.previousLink} to="/getting-started/browsers-and-devices">
                    <FiArrowLeft aria-hidden="true" />
                    <span>
                        <small>PREVIOUS LESSON</small>Browsers and devices
                    </span>
                </NavLink>
                <NavLink className={styles.nextLink} to="/getting-started/build-tools">
                    <span>
                        <small>NEXT LESSON</small>Build tools
                    </span>
                    <FiArrowRight aria-hidden="true" />
                </NavLink>
            </nav>
        </div>
    </article>
);

export default JavaScript;
