import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiInfo,
    FiLayers,
    FiMonitor,
    FiSliders,
    FiZap,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const themes = [
    { name: "Ocean", accent: "#2368a8", deep: "#16436d", pale: "#e5f1fb", edge: "#b5d3ec" },
    { name: "Orchid", accent: "#7953a8", deep: "#4c346e", pale: "#f0e8f8", edge: "#d3bde9" },
    { name: "Cedar", accent: "#38806a", deep: "#245344", pale: "#e4f2eb", edge: "#b5d8c7" },
];

const variables = [
    { group: "Root", token: "--bs-body-color", role: "Default text color", value: "#212529" },
    { group: "Root", token: "--bs-body-bg", role: "Default page surface", value: "#ffffff" },
    { group: "Theme", token: "--bs-primary", role: "Primary actions and links", value: "#0d6efd" },
    {
        group: "Component",
        token: "--bs-btn-bg",
        role: "Button background",
        value: "component value",
    },
    {
        group: "Component",
        token: "--bs-card-border-color",
        role: "Card outline",
        value: "component value",
    },
];

const questions = [
    {
        question: "What does a CSS custom property let Bootstrap do?",
        answer: "It exposes selected compiled CSS values so they can be read or overridden in the browser without recompiling Sass. Bootstrap variables use the --bs- prefix.",
    },
    {
        question: "Where should a page-wide override live?",
        answer: "Put it in a selector that matches the intended scope, often :root or a theme attribute selector such as [data-bs-theme=dark]. A scoped selector can override the value for its descendants.",
    },
    {
        question: "How do component variables differ from root variables?",
        answer: "Root variables provide values broadly across the page. Component variables are consumed by a particular component and usually affect only that component instance or class.",
    },
    {
        question: "Can I change a CSS variable from JavaScript?",
        answer: "Yes. Set a custom property on an element's style or on document.documentElement. Use this for runtime choices, while keeping values and state understandable and accessible.",
    },
    {
        question: "Are Sass variables and CSS custom properties interchangeable?",
        answer: "No. Sass variables are resolved while compiling the stylesheet. CSS custom properties remain in the browser cascade and can be changed at runtime.",
    },
    {
        question: "What does var(--bs-primary, blue) mean?",
        answer: "The browser uses --bs-primary when it is defined in the current scope. If it is missing or invalid, blue is used as a fallback.",
    },
];

const Page = () => {
    const [themeIndex, setThemeIndex] = useState(0);
    const [dark, setDark] = useState(false);
    const [largeType, setLargeType] = useState(false);
    const theme = themes[themeIndex];

    return (
        <main className={styles.page}>
            <div className={styles.shell}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/customize-and-extend">Customize and extend</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">CSS variables</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.kicker}>
                            <FiSliders aria-hidden="true" /> CUSTOMIZE / RUNTIME TOKENS
                        </p>
                        <h1>Change the value. Keep the stylesheet.</h1>
                        <p className={styles.heroText}>
                            Bootstrap's CSS custom properties expose useful design values directly
                            in the browser. Learn how root and component variables work, how scope
                            changes their effect, and how to update a theme at runtime.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#variable-playground">
                                Explore the live tokens <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                className={styles.secondaryAction}
                                href="https://getbootstrap.com/docs/5.3/customize/css-variables/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official CSS variables guide <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="CSS variable scope flowing from root to components"
                    >
                        <div className={styles.visualTop}>
                            <span>
                                <i /> VARIABLE CASCADE
                            </span>
                            <b>RUNTIME VALUES</b>
                        </div>
                        <div className={styles.scopeDiagram}>
                            <div className={styles.scopeRoot}>
                                <FiMonitor aria-hidden="true" />
                                <span>
                                    <b>:root</b>
                                    <small>--bs-body-color / --bs-primary</small>
                                </span>
                                <em>GLOBAL</em>
                            </div>
                            <div className={styles.scopeConnector}></div>
                            <div className={styles.scopeChildren}>
                                <div>
                                    <FiLayers aria-hidden="true" />
                                    <span>
                                        <b>.card</b>
                                        <small>--bs-card-bg</small>
                                    </span>
                                </div>
                                <div>
                                    <FiZap aria-hidden="true" />
                                    <span>
                                        <b>.btn</b>
                                        <small>--bs-btn-bg</small>
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <FiCode aria-hidden="true" />
                            <span>INHERIT / OVERRIDE / REUSE</span>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.sectionLabel}>THE IDEA</p>
                        <h2>CSS variables are live values in the cascade.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            Bootstrap compiles many of its Sass values into CSS custom properties.
                            The browser can read these values and resolve them where styles are
                            used, so a scoped override can update an element and its descendants
                            without rebuilding the CSS.
                        </p>
                        <p>
                            Bootstrap names its public custom properties with the --bs- prefix. You
                            will find root-level values for body colors, typography, borders, and
                            theme colors, plus component-level values for parts such as buttons,
                            cards, and forms.
                        </p>
                        <div className={styles.infoCallout}>
                            <FiInfo aria-hidden="true" />
                            <span>
                                A variable only affects a property when Bootstrap or your own CSS
                                actually uses it. Setting an unused custom property does not change
                                the page.
                            </span>
                        </div>
                    </div>
                </section>

                <section className={styles.scopeSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>01 / THE SCOPE LADDER</p>
                            <h2>Place a value where its meaning belongs.</h2>
                        </div>
                        <p>
                            Custom properties follow normal CSS inheritance and cascade rules. The
                            nearest matching declaration wins for an element and its descendants.
                        </p>
                    </div>
                    <div className={styles.scopeCards}>
                        <article>
                            <span>01 / GLOBAL</span>
                            <FiMonitor aria-hidden="true" />
                            <h3>Root values</h3>
                            <p>
                                Set a shared site value on :root or on a theme selector to make it
                                available throughout that scope.
                            </p>
                            <code>{':root { --bs-primary: "..."; }'}</code>
                        </article>
                        <article>
                            <span>02 / COMPONENT</span>
                            <FiLayers aria-hidden="true" />
                            <h3>Component values</h3>
                            <p>
                                Override a component token on one card, button, form, or local class
                                to change that instance.
                            </p>
                            <code>{'.promo-card { --bs-card-bg: "..."; }'}</code>
                        </article>
                        <article>
                            <span>03 / ELEMENT</span>
                            <FiSliders aria-hidden="true" />
                            <h3>Inline runtime values</h3>
                            <p>
                                Set a custom property on an element when a user choice or data value
                                should drive a style.
                            </p>
                            <code>{"style={{ '--accent': color }}"}</code>
                        </article>
                    </div>
                </section>

                <section className={styles.playgroundSection} id="variable-playground">
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>02 / INTERACTIVE TOKEN PLAYGROUND</p>
                            <h2>Adjust a theme without a rebuild.</h2>
                        </div>
                        <p>
                            Change the sample accent, color mode, and text size. The preview
                            receives runtime values through inline CSS custom properties.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <aside className={styles.controls}>
                            <p className={styles.miniLabel}>ACCENT COLOR</p>
                            <div className={styles.themeChoices}>
                                {themes.map((item, index) => (
                                    <button
                                        aria-pressed={themeIndex === index}
                                        className={themeIndex === index ? styles.themeActive : ""}
                                        key={item.name}
                                        onClick={() => setThemeIndex(index)}
                                        type="button"
                                    >
                                        <i style={{ backgroundColor: item.accent }}></i>
                                        <span>{item.name}</span>
                                        {themeIndex === index && <FiCheck aria-hidden="true" />}
                                    </button>
                                ))}
                            </div>
                            <p className={styles.miniLabel}>PREVIEW OPTIONS</p>
                            <label className={styles.optionControl}>
                                <input
                                    checked={dark}
                                    onChange={(event) => setDark(event.target.checked)}
                                    type="checkbox"
                                />
                                <span>
                                    <b>Dark surface</b>
                                    <small>Change the local preview scope</small>
                                </span>
                            </label>
                            <label className={styles.optionControl}>
                                <input
                                    checked={largeType}
                                    onChange={(event) => setLargeType(event.target.checked)}
                                    type="checkbox"
                                />
                                <span>
                                    <b>Larger text</b>
                                    <small>Override a scoped type token</small>
                                </span>
                            </label>
                            <div className={styles.controlNote}>
                                <FiInfo aria-hidden="true" />
                                <span>
                                    These controls update the demo's style values in React.
                                    Bootstrap's own CSS is not installed on this lesson page.
                                </span>
                            </div>
                        </aside>
                        <div
                            className={
                                dark
                                    ? styles.previewStage + " " + styles.previewDark
                                    : styles.previewStage
                            }
                            style={{
                                "--demo-accent": theme.accent,
                                "--demo-deep": theme.deep,
                                "--demo-pale": dark ? "#25394a" : theme.pale,
                                "--demo-edge": dark ? "#41617d" : theme.edge,
                                "--demo-type": largeType ? "1.08rem" : "0.95rem",
                            }}
                        >
                            <div className={styles.previewHeader}>
                                <span>WORKSPACE / OVERVIEW</span>
                                <span>
                                    {theme.name.toUpperCase()} / {dark ? "DARK" : "LIGHT"}
                                </span>
                            </div>
                            <div className={styles.previewContent}>
                                <div className={styles.previewTitle}>
                                    <span className={styles.previewIcon}>
                                        <FiLayers aria-hidden="true" />
                                    </span>
                                    <div>
                                        <small>PROJECT STATUS</small>
                                        <h3>Release workspace</h3>
                                    </div>
                                    <span className={styles.statusChip}>
                                        <i></i> On track
                                    </span>
                                </div>
                                <p className={styles.previewDescription}>
                                    Use a scoped set of tokens to coordinate the button, panel,
                                    borders, and supporting text in this card.
                                </p>
                                <div className={styles.progressTrack}>
                                    <span style={{ width: "68%" }}></span>
                                </div>
                                <div className={styles.progressMeta}>
                                    <span>Release readiness</span>
                                    <b>68%</b>
                                </div>
                                <div className={styles.previewBottom}>
                                    <span>Updated a few minutes ago</span>
                                    <button type="button">
                                        View report <FiArrowRight aria-hidden="true" />
                                    </button>
                                </div>
                            </div>
                            <div className={styles.previewFooter}>
                                <code>--demo-accent: {theme.accent}</code>
                                <span>{largeType ? "LARGE TYPE" : "DEFAULT TYPE"}</span>
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.catalogSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>03 / VARIABLES YOU WILL MEET</p>
                            <h2>Start with the value's job, then find its token.</h2>
                        </div>
                        <p>
                            These examples show common Bootstrap variable families. Inspect the
                            current compiled CSS and documentation for the exact token used by a
                            component.
                        </p>
                    </div>
                    <div className={styles.variableTable}>
                        <div className={styles.tableHead}>
                            <span>SCOPE</span>
                            <span>EXAMPLE TOKEN</span>
                            <span>ROLE</span>
                            <span>VALUE TYPE</span>
                        </div>
                        {variables.map((item) => (
                            <div className={styles.tableRow} key={item.token}>
                                <span className={styles.scopeTag}>{item.group}</span>
                                <code>{item.token}</code>
                                <span>{item.role}</span>
                                <small>{item.value}</small>
                            </div>
                        ))}
                    </div>
                    <div className={styles.tokenCallout}>
                        <FiInfo aria-hidden="true" />
                        <span>
                            Bootstrap's variables use the --bs- prefix to reduce naming conflicts
                            with other libraries. Component variables may reference root variables,
                            which lets a theme change flow through many components.
                        </span>
                    </div>
                </section>

                <section className={styles.syntaxSection}>
                    <div className={styles.syntaxIntro}>
                        <p className={styles.sectionLabel}>04 / READ AND WRITE VARIABLES</p>
                        <h2>Declare, consume, and provide a fallback.</h2>
                        <p>
                            A custom property declaration stores a token. The var() function reads
                            that token at the point where a normal CSS property needs a value.
                        </p>
                        <NavLink to="/customize-and-extend/component-customization">
                            Compare Sass, CSS tokens, and component overrides{" "}
                            <FiArrowRight aria-hidden="true" />
                        </NavLink>
                    </div>
                    <div className={styles.codeStack}>
                        <div className={styles.codeCard}>
                            <div className={styles.codeHeader}>
                                <span>
                                    <i />
                                    <i />
                                    <i />
                                </span>
                                <b>theme.css</b>
                                <small>SCOPED DESIGN TOKENS</small>
                            </div>
                            <pre>
                                <code>
                                    {[
                                        ":root {",
                                        "  --bs-primary: #2368a8;",
                                        "  --panel-radius: 1rem;",
                                        "}",
                                        "",
                                        ".project-panel {",
                                        "  --panel-accent: var(--bs-primary);",
                                        "  border-color: var(--panel-accent);",
                                        "  border-radius: var(--panel-radius, 0.5rem);",
                                        "}",
                                    ].join("\n")}
                                </code>
                            </pre>
                        </div>
                        <div className={styles.syntaxNotes}>
                            <article>
                                <span>01</span>
                                <div>
                                    <b>Declaration</b>
                                    <p>
                                        Custom property names begin with two hyphens and are
                                        case-sensitive.
                                    </p>
                                </div>
                            </article>
                            <article>
                                <span>02</span>
                                <div>
                                    <b>Consumption</b>
                                    <p>Use var(--token-name) where a normal CSS value belongs.</p>
                                </div>
                            </article>
                            <article>
                                <span>03</span>
                                <div>
                                    <b>Fallback</b>
                                    <p>
                                        The optional second argument is used when the variable is
                                        missing or invalid.
                                    </p>
                                </div>
                            </article>
                        </div>
                    </div>
                </section>

                <section className={styles.scopingSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>05 / OVERRIDE A LOCAL SCOPE</p>
                            <h2>Let one panel use a different token set.</h2>
                        </div>
                        <p>
                            A selector can declare local values without changing the rest of the
                            page. Descendants inherit those values unless a closer selector changes
                            them again.
                        </p>
                    </div>
                    <div className={styles.scopingGrid}>
                        <div className={styles.codeCard}>
                            <div className={styles.codeHeader}>
                                <span>
                                    <i />
                                    <i />
                                    <i />
                                </span>
                                <b>SCOPED THEME</b>
                                <small>ONE SUBTREE</small>
                            </div>
                            <pre>
                                <code>
                                    {[
                                        ".campaign-card {",
                                        "  --bs-primary: #7953a8;",
                                        "  --bs-primary-rgb: 121, 83, 168;",
                                        "}",
                                        "",
                                        ".campaign-card .btn-primary {",
                                        "  --bs-btn-bg: var(--bs-primary);",
                                        "  --bs-btn-border-color: var(--bs-primary);",
                                        "}",
                                    ].join("\n")}
                                </code>
                            </pre>
                        </div>
                        <div className={styles.scopeDemo}>
                            <div className={styles.demoOuter}>
                                <span>PAGE DEFAULT</span>
                                <b>Blue links and actions</b>
                                <small>--bs-primary: #0d6efd</small>
                            </div>
                            <div className={styles.demoInner}>
                                <span>LOCAL OVERRIDE</span>
                                <b>Orchid campaign card</b>
                                <small>Its descendants inherit the scoped token.</small>
                                <button type="button">Primary action</button>
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.runtimeSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>
                                06 / CHANGE A VALUE WITH JAVASCRIPT
                            </p>
                            <h2>Runtime choice can update a CSS token.</h2>
                        </div>
                        <p>
                            Application state can set custom properties on a particular element or
                            on document.documentElement. Keep the state in React and the style
                            values in the cascade.
                        </p>
                    </div>
                    <div className={styles.runtimeGrid}>
                        <div className={styles.codeCard}>
                            <div className={styles.codeHeader}>
                                <span>
                                    <i />
                                    <i />
                                    <i />
                                </span>
                                <b>REACT STYLE VALUE</b>
                                <small>ELEMENT SCOPE</small>
                            </div>
                            <pre>
                                <code>
                                    {[
                                        "const panelStyle = {",
                                        "  '--panel-accent': selectedColor,",
                                        "};",
                                        "",
                                        "<section style={panelStyle}>",
                                        "  <button className='btn btn-primary'>",
                                        "    Continue",
                                        "  </button>",
                                        "</section>",
                                    ].join("\n")}
                                </code>
                            </pre>
                        </div>
                        <div className={styles.runtimeNotes}>
                            <FiZap aria-hidden="true" />
                            <h3>Keep the boundary clear.</h3>
                            <p>
                                React state chooses a value. CSS decides how that value affects the
                                element and its descendants. For a global theme, update the root
                                element; for one preview or widget, set the value locally.
                            </p>
                            <p>
                                For React's style prop, custom property names stay as strings with
                                their leading hyphens. Avoid creating many unrelated global values
                                that are hard to trace.
                            </p>
                        </div>
                    </div>
                </section>

                <section className={styles.sassCompareSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>
                                07 / CSS CUSTOM PROPERTIES OR SASS?
                            </p>
                            <h2>
                                Runtime changes and build-time changes solve different problems.
                            </h2>
                        </div>
                        <p>
                            Choose based on when the value needs to exist and whether it must vary
                            by scope or user choice.
                        </p>
                    </div>
                    <div className={styles.compareGrid}>
                        <article>
                            <span className={styles.compareBadge}>BROWSER / RUNTIME</span>
                            <h3>CSS custom properties</h3>
                            <ul>
                                <li>Remain in the compiled CSS.</li>
                                <li>Can inherit and be overridden by scope.</li>
                                <li>Can update without recompiling Sass.</li>
                                <li>Good for theme switches and dynamic data.</li>
                            </ul>
                            <code>--bs-primary: #2368a8;</code>
                        </article>
                        <article>
                            <span className={styles.compareBadge}>BUILD / COMPILE</span>
                            <h3>Sass variables</h3>
                            <ul>
                                <li>Resolve when Sass is compiled.</li>
                                <li>Can feed functions, maps, and loops.</li>
                                <li>Can generate component and utility families.</li>
                                <li>Good for changing framework defaults.</li>
                            </ul>
                            <code>$primary: #2368a8;</code>
                        </article>
                    </div>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>08 / PRACTICE</p>
                            <h2>Questions with worked answers.</h2>
                        </div>
                        <p>Try to explain the scope before opening each answer.</p>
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
                        <h2>Theme one dashboard card at runtime.</h2>
                        <p>
                            Let a visitor choose an accent color for one dashboard card. The rest of
                            the app must keep its current Bootstrap theme, and a primary button
                            inside the card should use the chosen accent.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <span>WORKED PLAN</span>
                        <ol>
                            <li>Keep the selected color in application state.</li>
                            <li>Set a project-owned custom property on the card element only.</li>
                            <li>
                                Use that property for the card accent and the button tokens or
                                project button styles.
                            </li>
                            <li>
                                Keep a readable foreground and visible focus state for every
                                available accent.
                            </li>
                            <li>Test that neighboring cards and global links remain unchanged.</li>
                        </ol>
                    </div>
                </section>

                <nav
                    className={styles.topicNavigation}
                    aria-label="CSS variables lesson navigation"
                >
                    <NavLink to="/customize-and-extend/component-customization">
                        <FiArrowLeft aria-hidden="true" />
                        <span>
                            <small>PREVIOUS LESSON</small>
                            <b>Component customization</b>
                        </span>
                    </NavLink>
                    <NavLink to="/customize-and-extend/optimize">
                        <span>
                            <small>NEXT LESSON</small>
                            <b>Optimize</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </main>
    );
};

export default Page;
