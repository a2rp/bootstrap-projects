import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiGlobe,
    FiInfo,
    FiLayers,
    FiMoon,
    FiSun,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const modeCards = [
    {
        name: "Light",
        purpose: "Bright surfaces and dark text",
        attribute: 'data-bs-theme="light"',
        icon: FiSun,
    },
    {
        name: "Dark",
        purpose: "Dark surfaces and light text",
        attribute: 'data-bs-theme="dark"',
        icon: FiMoon,
    },
    {
        name: "Custom",
        purpose: "A project-defined theme such as blue",
        attribute: 'data-bs-theme="blue"',
        icon: FiLayers,
    },
];

const questions = [
    {
        question:
            "Does Bootstrap automatically switch to dark mode when a visitor's device is in dark mode?",
        answer: "No. In Bootstrap 5.3, dark mode support is opt-in through the data-bs-theme attribute. Your app decides whether to use a manual choice, follow the system preference, or offer both.",
    },
    {
        question: "Where can data-bs-theme be placed?",
        answer: "Place it on the html element to set a page-wide mode, or on an element or component to scope a mode to that subtree. A nested explicit mode can provide a light component inside a dark page.",
    },
    {
        question: "What does $enable-dark-mode do?",
        answer: "It controls whether Bootstrap's built-in dark color mode support is enabled in its Sass build. It does not create a theme picker, save a user's preference, or automatically set data-bs-theme.",
    },
    {
        question: "What happens when color-mode-type uses media-query?",
        answer: "Bootstrap's color-mode Sass mixin can output rules inside prefers-color-scheme media queries. This follows the operating system preference, while an explicit data attribute approach supports a user-controlled per-page or per-component choice.",
    },
    {
        question: "Why should a theme toggle use a real button and an accessible name?",
        answer: "A button supports keyboard activation and exposes its role to assistive technology. A clear name and pressed or selected state help people understand which mode is active.",
    },
    {
        question: "Which parts of a page should I check in both modes?",
        answer: "Check body and component surfaces, text hierarchy, links, borders, form controls, validation, icons, charts, focus indicators, and custom images. Also confirm that meaning is not conveyed by color alone.",
    },
];

const Page = () => {
    const [mode, setMode] = useState("light");
    const [scopedLight, setScopedLight] = useState(true);
    const isDark = mode === "dark";

    return (
        <main className={styles.page}>
            <div className={styles.shell}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/customize-and-extend">Customize and extend</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Color modes</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.kicker}>
                            <FiMoon aria-hidden="true" /> CUSTOMIZE / LIGHT AND DARK
                        </p>
                        <h1>One interface, more than one color mode.</h1>
                        <p className={styles.heroText}>
                            Bootstrap 5.3 color modes adapt component colors through the
                            data-bs-theme attribute. Choose a page-wide theme, scope a different
                            theme to one component, or use Sass to create a system-driven mode.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#mode-playground">
                                Try the mode switcher <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                className={styles.secondaryAction}
                                href="https://getbootstrap.com/docs/5.3/customize/color-modes/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official color modes guide <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Three ways to apply a color mode"
                    >
                        <div className={styles.visualTop}>
                            <span>
                                <i /> COLOR MODE CONTROL
                            </span>
                            <b>BOOTSTRAP 5.3</b>
                        </div>
                        <div className={styles.modeDiagram}>
                            {modeCards.map(({ name, purpose, attribute, icon: Icon }, index) => (
                                <div className={styles.modeDiagramRow} key={name}>
                                    <span className={styles.diagramNumber}>0{index + 1}</span>
                                    <Icon aria-hidden="true" />
                                    <span>
                                        <b>{name}</b>
                                        <small>{purpose}</small>
                                    </span>
                                    <code>{attribute}</code>
                                </div>
                            ))}
                        </div>
                        <div className={styles.visualFoot}>
                            <FiGlobe aria-hidden="true" />
                            <span>GLOBAL OR SCOPED TO A SUBTREE</span>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.sectionLabel}>THE IDEA</p>
                        <h2>A color mode is a set of theme values, not a separate page.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            Bootstrap 5.3 includes light mode as the default and supports dark mode
                            through CSS custom properties and component styles. Add a data-bs-theme
                            attribute to tell Bootstrap which set of values should apply.
                        </p>
                        <p>
                            Bootstrap provides the styling hooks, but your application owns the mode
                            choice. You decide whether the site always uses one mode, follows the
                            visitor's system preference, or offers a switch that remembers their
                            preference.
                        </p>
                        <div className={styles.infoCallout}>
                            <FiInfo aria-hidden="true" />
                            <span>
                                Enabling dark mode in Sass does not add a visible toggle. It makes
                                the theme styles available so your app can select a mode.
                            </span>
                        </div>
                    </div>
                </section>

                <section className={styles.attributeSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>01 / THE DATA ATTRIBUTE</p>
                            <h2>Set one attribute to choose the scope.</h2>
                        </div>
                        <p>
                            The same mode attribute can affect the whole page or a smaller region.
                            Bootstrap's color variables and components respond within the selected
                            scope.
                        </p>
                    </div>
                    <div className={styles.attributeCards}>
                        <article>
                            <span className={styles.attributeBadge}>PAGE-WIDE</span>
                            <h3>Set the mode on html</h3>
                            <p>
                                Every element inherits the page mode unless a nested element applies
                                a different one.
                            </p>
                            <code>&lt;html data-bs-theme="dark"&gt;</code>
                        </article>
                        <article>
                            <span className={styles.attributeBadge}>SCOPED</span>
                            <h3>Set a mode on one component</h3>
                            <p>
                                Keep a component light or dark even when the surrounding page uses
                                another mode.
                            </p>
                            <code>&lt;section data-bs-theme="light"&gt;</code>
                        </article>
                        <article>
                            <span className={styles.attributeBadge}>CUSTOM</span>
                            <h3>Define a project theme</h3>
                            <p>
                                Add your own matching variables under a custom data attribute value.
                            </p>
                            <code>&lt;div data-bs-theme="blue"&gt;</code>
                        </article>
                    </div>
                </section>

                <section className={styles.playgroundSection} id="mode-playground">
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>02 / INTERACTIVE MODE PLAYGROUND</p>
                            <h2>Switch the page, then scope one panel.</h2>
                        </div>
                        <p>
                            Use the buttons to preview page-level light and dark modes. Then try a
                            nested light panel. This demo is local state, not Bootstrap's installed
                            CSS.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.playgroundControls}>
                            <p className={styles.miniLabel}>PAGE MODE</p>
                            <div className={styles.modeButtons}>
                                <button
                                    aria-pressed={mode === "light"}
                                    onClick={() => setMode("light")}
                                    type="button"
                                >
                                    <FiSun aria-hidden="true" /> Light
                                </button>
                                <button
                                    aria-pressed={mode === "dark"}
                                    onClick={() => setMode("dark")}
                                    type="button"
                                >
                                    <FiMoon aria-hidden="true" /> Dark
                                </button>
                            </div>
                            <label className={styles.scopeControl}>
                                <input
                                    checked={scopedLight}
                                    onChange={(event) => setScopedLight(event.target.checked)}
                                    type="checkbox"
                                />
                                <span>
                                    <b>Keep the info card light</b>
                                    <small>Simulates a nested data-bs-theme="light" scope</small>
                                </span>
                            </label>
                            <div className={styles.playgroundNote}>
                                <FiInfo aria-hidden="true" />
                                <span>
                                    In a real Bootstrap page, the app sets data-bs-theme on html. A
                                    nested attribute can override that mode for its children.
                                </span>
                            </div>
                        </div>
                        <div
                            className={`${styles.modePreview} ${isDark ? styles.modePreviewDark : ""}`}
                        >
                            <div className={styles.previewBar}>
                                <span>SETTINGS PAGE</span>
                                <span>{isDark ? "DARK MODE" : "LIGHT MODE"}</span>
                            </div>
                            <div className={styles.previewContent}>
                                <span className={styles.previewEyebrow}>ACCOUNT / DISPLAY</span>
                                <h3>Choose how the page looks.</h3>
                                <p>
                                    Color modes can make an interface easier to use in different
                                    lighting and viewing preferences.
                                </p>
                                <div
                                    className={`${styles.infoCard} ${scopedLight ? styles.infoCardLight : ""}`}
                                >
                                    <FiCheck aria-hidden="true" />
                                    <span>
                                        <b>Theme preference saved</b>
                                        <small>Your display choice applies across the page.</small>
                                    </span>
                                </div>
                                <div className={styles.sampleActions}>
                                    <button type="button">Save preferences</button>
                                    <span>
                                        <FiInfo aria-hidden="true" /> Preview sample only
                                    </span>
                                </div>
                            </div>
                            <div className={styles.previewFooter}>
                                <span>ROOT: data-bs-theme="{mode}"</span>
                                <span>NESTED LIGHT: {scopedLight ? "ON" : "OFF"}</span>
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.implementationSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>03 / APP TOGGLE</p>
                            <h2>A theme picker is application behavior.</h2>
                        </div>
                        <p>
                            Provide a button that updates the root attribute. For a real product,
                            also decide how the initial choice is selected and remembered.
                        </p>
                    </div>
                    <div className={styles.implementationGrid}>
                        <div className={styles.codeCard}>
                            <div className={styles.codeHeader}>
                                <span>
                                    <i />
                                    <i />
                                    <i />
                                </span>
                                <b>HTML ROOT</b>
                                <small>GLOBAL MODE</small>
                            </div>
                            <pre>
                                <code>{`<!-- Light mode -->
<html data-bs-theme="light">

<!-- Or dark mode -->
<html data-bs-theme="dark">

<!-- A nested light section -->
<section data-bs-theme="light">
  ...
</section>`}</code>
                            </pre>
                        </div>
                        <div className={styles.toggleSteps}>
                            <span className={styles.miniLabel}>A SIMPLE TOGGLE FLOW</span>
                            <article>
                                <span>01</span>
                                <div>
                                    <b>Read a preference</b>
                                    <p>
                                        Use a saved choice when available. If not, decide whether to
                                        begin in light mode or follow the system preference.
                                    </p>
                                </div>
                            </article>
                            <article>
                                <span>02</span>
                                <div>
                                    <b>Set the root attribute</b>
                                    <p>
                                        Update document.documentElement with data-bs-theme set to
                                        light or dark.
                                    </p>
                                </div>
                            </article>
                            <article>
                                <span>03</span>
                                <div>
                                    <b>Keep the control in sync</b>
                                    <p>
                                        Give the switch an accessible name and expose its current
                                        state with an appropriate pressed or selected state.
                                    </p>
                                </div>
                            </article>
                            <article>
                                <span>04</span>
                                <div>
                                    <b>Remember and respond</b>
                                    <p>
                                        Store a deliberate user choice if needed. When using system
                                        mode, respond to preference changes until the user selects a
                                        fixed mode.
                                    </p>
                                </div>
                            </article>
                        </div>
                    </div>
                    <div className={styles.behaviorNote}>
                        <FiInfo aria-hidden="true" />
                        <span>
                            If you set the initial mode only after the page renders, users may
                            briefly see the wrong colors. Apply the initial theme early in the page
                            startup when avoiding a flash matters.
                        </span>
                    </div>
                </section>

                <section className={styles.sassSection}>
                    <div className={styles.sassIntro}>
                        <p className={styles.sectionLabel}>04 / SASS AND SYSTEM MODE</p>
                        <h2>Choose manual control or system-driven CSS.</h2>
                        <p>
                            Bootstrap's color-mode mixin can generate rules for data attributes or
                            media queries. Attribute mode is flexible because you can change it
                            while the app runs and scope a mode to a component.
                        </p>
                        <NavLink to="/customize-and-extend/sass">
                            Review Sass import order <FiArrowRight aria-hidden="true" />
                        </NavLink>
                    </div>
                    <div className={styles.sassCode}>
                        <div className={styles.codeHeader}>
                            <span>
                                <i />
                                <i />
                                <i />
                            </span>
                            <b>custom.scss</b>
                            <small>MEDIA QUERY MODE</small>
                        </div>
                        <pre>
                            <code>{`// Set this before importing Bootstrap Sass.
$color-mode-type: media-query;

// The mixin writes styles inside
// prefers-color-scheme: dark.
@include color-mode(dark) {
  .custom-panel {
    color: var(--bs-body-color);
    background-color: var(--bs-body-bg);
  }
}`}</code>
                        </pre>
                        <p>
                            <FiInfo aria-hidden="true" /> Media-query mode follows the system
                            preference and removes the same per-component manual flexibility.
                        </p>
                    </div>
                </section>

                <section className={styles.testingSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>05 / TEST THE WHOLE THEME</p>
                            <h2>Dark mode changes more than the page background.</h2>
                        </div>
                        <p>
                            Check each component that supplies its own colors or assets. Do not
                            assume every custom style responds automatically.
                        </p>
                    </div>
                    <div className={styles.testGrid}>
                        <article>
                            <FiLayers aria-hidden="true" />
                            <h3>Surface and text</h3>
                            <p>
                                Check body, cards, tables, muted text, headings, links, and borders.
                            </p>
                        </article>
                        <article>
                            <FiCode aria-hidden="true" />
                            <h3>Forms and states</h3>
                            <p>
                                Check inputs, select controls, validation messages, disabled states,
                                and focus rings.
                            </p>
                        </article>
                        <article>
                            <FiSun aria-hidden="true" />
                            <h3>Images and icons</h3>
                            <p>
                                Check logos, illustrations, charts, embedded SVGs, and any image
                                that disappears on dark surfaces.
                            </p>
                        </article>
                        <article>
                            <FiCheck aria-hidden="true" />
                            <h3>Meaning and contrast</h3>
                            <p>
                                Keep labels and messages clear. Make sure status is not communicated
                                by color alone.
                            </p>
                        </article>
                    </div>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>06 / PRACTICE</p>
                            <h2>Exercises with worked answers.</h2>
                        </div>
                        <p>Try to explain the behavior before opening each answer.</p>
                    </div>
                    <div className={styles.questionList}>
                        {questions.map((item, index) => (
                            <details key={item.question}>
                                <summary>
                                    <span>{String(index + 1).padStart(2, "0")}</span>
                                    <b>{item.question}</b>
                                    <FiArrowDown aria-hidden="true" />
                                </summary>
                                <p>
                                    <strong>Answer:</strong> {item.answer}
                                </p>
                            </details>
                        ))}
                    </div>
                </section>

                <section className={styles.challengeSection}>
                    <div>
                        <p className={styles.sectionLabel}>MINI CHALLENGE</p>
                        <h2>Plan light, dark, and a forced-light invoice.</h2>
                        <p>
                            An app should follow the system preference at first, remember a
                            visitor's manual choice, and keep invoices readable in light mode even
                            when the surrounding page is dark.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <span>WORKED PLAN</span>
                        <ol>
                            <li>
                                Read a saved theme choice before falling back to the browser's
                                prefers-color-scheme value.
                            </li>
                            <li>
                                Apply the resolved light or dark value to the html element's
                                data-bs-theme attribute.
                            </li>
                            <li>
                                Store a manual selection and update the root attribute when the
                                visitor changes modes.
                            </li>
                            <li>
                                Set data-bs-theme="light" on the invoice container to scope a light
                                theme inside the dark page.
                            </li>
                            <li>
                                Test the invoice, controls, focus state, and generated color tokens
                                in both page modes.
                            </li>
                        </ol>
                    </div>
                </section>

                <nav className={styles.topicNavigation} aria-label="Color modes lesson navigation">
                    <NavLink to="/customize-and-extend/color-system">
                        <FiArrowLeft aria-hidden="true" />
                        <span>
                            <small>PREVIOUS LESSON</small>
                            <b>Color system</b>
                        </span>
                    </NavLink>
                    <NavLink to="/customize-and-extend/component-customization">
                        <span>
                            <small>NEXT LESSON</small>
                            <b>Component customization</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </main>
    );
};

export default Page;
