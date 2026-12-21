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
    FiSliders,
    FiType,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const variants = [
    { name: "Info", className: "calloutInfo", label: "Helpful context", icon: FiInfo },
    { name: "Success", className: "calloutSuccess", label: "A completed action", icon: FiCheck },
    {
        name: "Warning",
        className: "calloutWarning",
        label: "Something needs attention",
        icon: FiSliders,
    },
];

const questions = [
    {
        question: "Should I edit Bootstrap files inside node_modules?",
        answer: "No. Keep vendor source intact. Add overrides to your own stylesheet or Sass entry file so dependency updates do not erase your work.",
    },
    {
        question: "When should I use a Sass variable override?",
        answer: "Use Sass when a value must change before Bootstrap is compiled, or when Sass maps and loops should generate coordinated component or utility variants.",
    },
    {
        question: "When is a CSS custom property a better fit?",
        answer: "Use a CSS custom property when a value should change at runtime, vary by theme scope, or be changed by application code without recompiling Sass.",
    },
    {
        question: "How does Bootstrap organize component variations?",
        answer: "It commonly uses a shared base class for common styles and modifier classes for differences, such as .btn with .btn-primary. Sass maps and loops can generate related modifier families.",
    },
    {
        question: "What is a good pattern for a custom callout?",
        answer: "Create a base class for shared layout and typography, then modifier classes such as .callout-info, .callout-warning, and .callout-danger for specific differences.",
    },
    {
        question: "Can CSS variables change every component behavior?",
        answer: "No. They change values exposed as custom properties. Structural changes, new states, or generated variants may require regular CSS, Sass, markup, or JavaScript.",
    },
];

const Page = () => {
    const [activeVariant, setActiveVariant] = useState(variants[0]);
    const [compact, setCompact] = useState(false);
    const ActiveIcon = activeVariant.icon;

    return (
        <main className={styles.page}>
            <div className={styles.shell}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/customize-and-extend">Customize and extend</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Component customization</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.kicker}>
                            <FiSliders aria-hidden="true" /> CUSTOMIZE / COMPONENTS
                        </p>
                        <h1>Make Bootstrap components feel like yours.</h1>
                        <p className={styles.heroText}>
                            Learn where Bootstrap exposes component styles, how Sass and CSS
                            variables fit together, and how to build a reusable component family
                            with clear base and modifier classes.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#component-playground">
                                Try the callout builder <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                className={styles.secondaryAction}
                                href="https://getbootstrap.com/docs/5.3/customize/components/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official component guide <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="A base component extended with reusable modifiers"
                    >
                        <div className={styles.visualTop}>
                            <span>
                                <i /> COMPONENT SYSTEM
                            </span>
                            <b>BASE + MODIFIERS</b>
                        </div>
                        <div className={styles.componentBlueprint}>
                            <div className={styles.blueprintBase}>
                                <FiLayers aria-hidden="true" />
                                <span>
                                    <b>.callout</b>
                                    <small>shared layout and spacing</small>
                                </span>
                                <FiCheck aria-hidden="true" />
                            </div>
                            {variants.map((variant, index) => (
                                <div className={styles.blueprintModifier} key={variant.name}>
                                    <span>0{index + 1}</span>
                                    <code>.callout-{variant.name.toLowerCase()}</code>
                                    <small>{variant.name.toLowerCase()}</small>
                                </div>
                            ))}
                        </div>
                        <div className={styles.visualFoot}>
                            <FiCode aria-hidden="true" />
                            <span>ONE BASE / CLEAR VARIANTS</span>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.sectionLabel}>THE IDEA</p>
                        <h2>Customize through the layer that owns the change.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            Bootstrap components combine markup, class names, Sass, CSS custom
                            properties, and sometimes JavaScript behavior. Start by identifying the
                            change: a design token, a component value, a new visual variant, or an
                            interaction.
                        </p>
                        <p>
                            Keep your changes in your own files. Use Bootstrap's public
                            customization points where possible, then create a project-specific
                            component when your interface needs behavior or visuals beyond the
                            built-in API.
                        </p>
                        <div className={styles.infoCallout}>
                            <FiInfo aria-hidden="true" />
                            <span>
                                Bootstrap recommends a shared base class plus modifier classes for
                                reusable variants. The examples here follow that pattern.
                            </span>
                        </div>
                    </div>
                </section>

                <section className={styles.layersSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>01 / PICK THE RIGHT LAYER</p>
                            <h2>Four common ways to customize.</h2>
                        </div>
                        <p>
                            Choose the smallest tool that handles the requirement. Keep the vendor
                            framework predictable and your project changes easy to find.
                        </p>
                    </div>
                    <div className={styles.layerGrid}>
                        <article>
                            <span className={styles.layerNumber}>01</span>
                            <FiType aria-hidden="true" />
                            <h3>Markup and classes</h3>
                            <p>
                                Compose a built-in component with documented base, variant, and
                                utility classes.
                            </p>
                            <code>btn btn-primary</code>
                            <small>Best for: normal component usage</small>
                        </article>
                        <article>
                            <span className={styles.layerNumber}>02</span>
                            <FiSliders aria-hidden="true" />
                            <h3>Sass variables and maps</h3>
                            <p>
                                Set compile-time defaults or extend a map before Bootstrap compiles
                                component styles.
                            </p>
                            <code>$primary: #...</code>
                            <small>Best for: consistent theme-wide defaults</small>
                        </article>
                        <article>
                            <span className={styles.layerNumber}>03</span>
                            <FiCode aria-hidden="true" />
                            <h3>CSS custom properties</h3>
                            <p>
                                Override exposed runtime values on a component or scope them to a
                                theme container.
                            </p>
                            <code>--bs-btn-bg: ...</code>
                            <small>Best for: scoped or runtime values</small>
                        </article>
                        <article>
                            <span className={styles.layerNumber}>04</span>
                            <FiLayers aria-hidden="true" />
                            <h3>Your own component</h3>
                            <p>
                                Build a project-owned base class and modifiers for a distinct
                                interface pattern.
                            </p>
                            <code>callout callout-info</code>
                            <small>Best for: reusable project-specific UI</small>
                        </article>
                    </div>
                </section>

                <section className={styles.playgroundSection} id="component-playground">
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>
                                02 / INTERACTIVE COMPONENT BUILDER
                            </p>
                            <h2>Change the modifier, keep the base.</h2>
                        </div>
                        <p>
                            Select a message tone and spacing option. The base callout keeps its
                            layout while a modifier controls the semantic accent.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <aside className={styles.controls}>
                            <p className={styles.miniLabel}>CALLOUT MODIFIER</p>
                            <div className={styles.variantChoices}>
                                {variants.map((variant) => {
                                    const Icon = variant.icon;
                                    return (
                                        <button
                                            aria-pressed={activeVariant.name === variant.name}
                                            className={
                                                activeVariant.name === variant.name
                                                    ? styles.variantActive
                                                    : ""
                                            }
                                            key={variant.name}
                                            onClick={() => setActiveVariant(variant)}
                                            type="button"
                                        >
                                            <Icon aria-hidden="true" />
                                            <span>
                                                <b>{variant.name}</b>
                                                <small>{variant.label}</small>
                                            </span>
                                            <FiArrowRight aria-hidden="true" />
                                        </button>
                                    );
                                })}
                            </div>
                            <label className={styles.compactControl}>
                                <input
                                    checked={compact}
                                    onChange={(event) => setCompact(event.target.checked)}
                                    type="checkbox"
                                />
                                <span>
                                    <b>Compact spacing</b>
                                    <small>Changes the base component spacing</small>
                                </span>
                            </label>
                            <div className={styles.controlNote}>
                                <FiInfo aria-hidden="true" />
                                <span>
                                    This preview uses local component CSS. It does not change
                                    Bootstrap's installed styles.
                                </span>
                            </div>
                        </aside>
                        <div className={styles.previewStage}>
                            <div className={styles.previewHeader}>
                                <span>ACCOUNT SETTINGS</span>
                                <span>LIVE PREVIEW</span>
                            </div>
                            <div
                                className={
                                    compact
                                        ? styles.previewContent + " " + styles.previewCompact
                                        : styles.previewContent
                                }
                            >
                                <span className={styles.previewEyebrow}>PREFERENCES / SYNC</span>
                                <h3>Your changes are up to date.</h3>
                                <p>
                                    Account preferences were saved a moment ago. Your settings are
                                    available on your other devices.
                                </p>
                                <article
                                    className={
                                        styles.callout + " " + styles[activeVariant.className]
                                    }
                                >
                                    <ActiveIcon aria-hidden="true" />
                                    <span>
                                        <b>{activeVariant.label}</b>
                                        <small>
                                            This message shares one layout and takes its accent from
                                            the selected modifier.
                                        </small>
                                    </span>
                                    <button aria-label="Dismiss callout" type="button">
                                        ×
                                    </button>
                                </article>
                                <div className={styles.previewActions}>
                                    <button type="button">Manage preferences</button>
                                    <span>
                                        <FiCheck aria-hidden="true" /> Saved just now
                                    </span>
                                </div>
                            </div>
                            <div className={styles.previewFooter}>
                                <code>callout callout-{activeVariant.name.toLowerCase()}</code>
                                <span>{compact ? "COMPACT BASE" : "STANDARD BASE"}</span>
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.sassSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>03 / CHANGE BUILT-IN DEFAULTS</p>
                            <h2>Set Sass values before Bootstrap builds.</h2>
                        </div>
                        <p>
                            Use a project-owned Sass entry file. Import Bootstrap's functions first,
                            then set variables before importing the rest of the framework.
                        </p>
                    </div>
                    <div className={styles.codeGrid}>
                        <div className={styles.codeCard}>
                            <div className={styles.codeHeader}>
                                <span>
                                    <i />
                                    <i />
                                    <i />
                                </span>
                                <b>custom.scss</b>
                                <small>COMPILE-TIME THEME</small>
                            </div>
                            <pre>
                                <code>
                                    {[
                                        "// 1. Load functions first.",
                                        '@import "../node_modules/bootstrap/scss/functions";',
                                        "",
                                        "// 2. Override variables before Bootstrap defaults.",
                                        "$primary: #7046a8;",
                                        "$border-radius: 0.85rem;",
                                        "$btn-border-radius: 999px;",
                                        "",
                                        "// 3. Load Bootstrap after the overrides.",
                                        '@import "../node_modules/bootstrap/scss/bootstrap";',
                                        "",
                                        "// 4. Add project-owned rules after Bootstrap.",
                                        ".project-action { font-weight: 700; }",
                                    ].join("\n")}
                                </code>
                            </pre>
                        </div>
                        <div className={styles.sassNotes}>
                            <article>
                                <span>01</span>
                                <div>
                                    <b>Values resolve during compilation</b>
                                    <p>
                                        Changing a Sass variable means rebuilding the stylesheet
                                        before the browser receives the new value.
                                    </p>
                                </div>
                            </article>
                            <article>
                                <span>02</span>
                                <div>
                                    <b>Maps can generate whole families</b>
                                    <p>
                                        Bootstrap uses Sass maps and loops for variants such as
                                        contextual alerts and buttons.
                                    </p>
                                </div>
                            </article>
                            <article>
                                <span>03</span>
                                <div>
                                    <b>Keep the import order intact</b>
                                    <p>
                                        Functions must be available for calculations. Override
                                        defaults before component rules are imported.
                                    </p>
                                </div>
                            </article>
                            <NavLink to="/customize-and-extend/sass">
                                Review Sass and import order <FiArrowRight aria-hidden="true" />
                            </NavLink>
                        </div>
                    </div>
                </section>

                <section className={styles.runtimeSection}>
                    <div className={styles.runtimeIntro}>
                        <p className={styles.sectionLabel}>04 / OVERRIDE COMPONENT TOKENS</p>
                        <h2>Use runtime variables when the component exposes them.</h2>
                        <p>
                            Bootstrap components expose selected CSS custom properties. Set one on a
                            specific component to alter that instance without rebuilding the whole
                            Sass bundle.
                        </p>
                        <div className={styles.caution}>
                            <FiInfo aria-hidden="true" />
                            <span>
                                Only override variables the component actually consumes. A custom
                                property cannot create a missing layout or interaction.
                            </span>
                        </div>
                    </div>
                    <div className={styles.runtimeCard}>
                        <div className={styles.codeHeader}>
                            <span>
                                <i />
                                <i />
                                <i />
                            </span>
                            <b>BUTTON TOKENS</b>
                            <small>INSTANCE LEVEL</small>
                        </div>
                        <pre>
                            <code>
                                {[
                                    ".project-button {",
                                    "  --bs-btn-color: #fff;",
                                    "  --bs-btn-bg: #7046a8;",
                                    "  --bs-btn-border-color: #7046a8;",
                                    "  --bs-btn-hover-bg: #573582;",
                                    "  --bs-btn-hover-border-color: #573582;",
                                    "}",
                                ].join("\n")}
                            </code>
                        </pre>
                        <div className={styles.buttonSamples}>
                            <button type="button">Default button</button>
                            <button type="button">Project override</button>
                        </div>
                        <small className={styles.sampleCaption}>
                            Concept example. Check the current component docs for supported
                            variables.
                        </small>
                    </div>
                </section>

                <section className={styles.patternSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>05 / BUILD A PROJECT COMPONENT</p>
                            <h2>One base class, small purposeful modifiers.</h2>
                        </div>
                        <p>
                            This pattern keeps shared structure in one place. Add a modifier when it
                            represents a meaningful difference in the component's role or state.
                        </p>
                    </div>
                    <div className={styles.patternGrid}>
                        <div className={styles.codeCard}>
                            <div className={styles.codeHeader}>
                                <span>
                                    <i />
                                    <i />
                                    <i />
                                </span>
                                <b>CALLOUT MARKUP</b>
                                <small>BASE PLUS MODIFIER</small>
                            </div>
                            <pre>
                                <code>
                                    {[
                                        '<div class="callout callout-warning" role="status">',
                                        "  <strong>Review your details</strong>",
                                        "  <p>Some profile information is missing.</p>",
                                        "</div>",
                                    ].join("\n")}
                                </code>
                            </pre>
                        </div>
                        <div className={styles.calloutExamples}>
                            <article className={styles.callout + " " + styles.calloutInfo}>
                                <FiInfo aria-hidden="true" />
                                <span>
                                    <b>Info modifier</b>
                                    <small>Shared structure, calm blue accent.</small>
                                </span>
                            </article>
                            <article className={styles.callout + " " + styles.calloutSuccess}>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Success modifier</b>
                                    <small>Shared structure, positive green accent.</small>
                                </span>
                            </article>
                            <article className={styles.callout + " " + styles.calloutWarning}>
                                <FiSliders aria-hidden="true" />
                                <span>
                                    <b>Warning modifier</b>
                                    <small>Shared structure, attention amber accent.</small>
                                </span>
                            </article>
                        </div>
                    </div>
                    <div className={styles.designRules}>
                        <article>
                            <span>01</span>
                            <b>Base class owns shared rules</b>
                            <p>Spacing, layout, type size, and alignment belong in the base.</p>
                        </article>
                        <article>
                            <span>02</span>
                            <b>Modifiers own the difference</b>
                            <p>Change only accent color or other variant-specific values.</p>
                        </article>
                        <article>
                            <span>03</span>
                            <b>Keep state accessible</b>
                            <p>
                                Use semantic markup and text. Color should reinforce meaning, not
                                carry it alone.
                            </p>
                        </article>
                    </div>
                </section>

                <section className={styles.workflowSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>
                                06 / A SAFE CUSTOMIZATION WORKFLOW
                            </p>
                            <h2>Inspect, change, then verify the result.</h2>
                        </div>
                        <p>
                            Small, intentional overrides are easier to maintain as Bootstrap and
                            your design system evolve.
                        </p>
                    </div>
                    <div className={styles.workflow}>
                        <article>
                            <span>01</span>
                            <div>
                                <b>Find the component's public API</b>
                                <p>
                                    Check its docs for classes, CSS custom properties, Sass
                                    variables, and JavaScript requirements.
                                </p>
                            </div>
                        </article>
                        <article>
                            <span>02</span>
                            <div>
                                <b>Choose an ownership layer</b>
                                <p>
                                    Use markup, Sass, CSS variables, or a project-owned component
                                    according to the change.
                                </p>
                            </div>
                        </article>
                        <article>
                            <span>03</span>
                            <div>
                                <b>Keep overrides in your source</b>
                                <p>
                                    Put custom Sass and CSS in project files. Leave package source
                                    files unchanged.
                                </p>
                            </div>
                        </article>
                        <article>
                            <span>04</span>
                            <div>
                                <b>Check every state and size</b>
                                <p>
                                    Test hover, focus, disabled, validation, responsive widths, and
                                    color modes where relevant.
                                </p>
                            </div>
                        </article>
                    </div>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>07 / PRACTICE</p>
                            <h2>Questions with worked answers.</h2>
                        </div>
                        <p>Make a guess first, then open an answer to check the reasoning.</p>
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
                        <h2>Create a reusable status callout.</h2>
                        <p>
                            A profile page needs info, success, and warning messages with the same
                            spacing and icon alignment. It should also support compact spacing
                            inside narrow cards.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <span>WORKED PLAN</span>
                        <ol>
                            <li>
                                Create a .callout base class for display, gap, padding, border, and
                                typography.
                            </li>
                            <li>
                                Add .callout-info, .callout-success, and .callout-warning modifiers
                                for the accent differences.
                            </li>
                            <li>
                                Add a .callout-compact modifier only if compact spacing is reused
                                and has a clear meaning.
                            </li>
                            <li>
                                Pair each message with an icon and descriptive text so color is not
                                the only signal.
                            </li>
                            <li>
                                Test keyboard focus, narrow widths, both color modes, and every
                                modifier.
                            </li>
                        </ol>
                    </div>
                </section>

                <nav
                    className={styles.topicNavigation}
                    aria-label="Component customization lesson navigation"
                >
                    <NavLink to="/customize-and-extend/color-modes">
                        <FiArrowLeft aria-hidden="true" />
                        <span>
                            <small>PREVIOUS LESSON</small>
                            <b>Color modes</b>
                        </span>
                    </NavLink>
                    <NavLink to="/customize-and-extend/css-variables">
                        <span>
                            <small>NEXT LESSON</small>
                            <b>CSS variables</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </main>
    );
};

export default Page;
