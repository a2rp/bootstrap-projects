import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiGrid,
    FiInfo,
    FiLayers,
    FiPlusCircle,
    FiSliders,
    FiSmartphone,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const tones = [
    { name: "Info", className: "noticeInfo", note: "A helpful detail", icon: FiInfo },
    { name: "Success", className: "noticeSuccess", note: "A positive result", icon: FiCheck },
    { name: "Warning", className: "noticeWarning", note: "Needs a second look", icon: FiSliders },
];

const utilityOptions = [
    { name: "Cursor", key: "cursor", property: "cursor", values: ["pointer", "grab", "wait"] },
    {
        name: "Text decoration",
        key: "text-decoration",
        property: "text-decoration",
        values: ["none", "underline", "line-through"],
    },
    {
        name: "User select",
        key: "user-select",
        property: "user-select",
        values: ["all", "auto", "none"],
    },
];

const questions = [
    {
        question: "What is the safest place for Bootstrap extensions?",
        answer: "Keep them in your own Sass and CSS source files. Bootstrap recommends avoiding changes to framework core files so upgrades do not overwrite your work.",
    },
    {
        question: "When should a custom component use a base and modifier classes?",
        answer: "Use a base class for shared structure and add modifiers when several variants change a meaningful set of values. A modifier is unnecessary when it only saves no duplication or creates a one-off override.",
    },
    {
        question: "What can the Sass Utilities API generate?",
        answer: "It can generate utility class families from a Sass map, including values, class names, responsive breakpoints, pseudo-class states, and CSS variable behavior.",
    },
    {
        question: "Does adding an entry to a Sass map instantly create a browser class?",
        answer: "No. The Sass map must be included before the Utilities API is imported, then the Sass needs to compile. Only after that will the generated CSS class exist.",
    },
    {
        question: "Should I create a new utility or a custom component?",
        answer: "Create a utility for a small reusable single-purpose property. Create a component when the pattern has structure, content, states, or behavior that belong together.",
    },
    {
        question: "Why use mobile-first responsive rules?",
        answer: "Start with the narrow layout, then add styles at larger breakpoints. This often needs fewer overrides and aligns with Bootstrap's responsive approach.",
    },
];

const Page = () => {
    const [toneIndex, setToneIndex] = useState(0);
    const [utilityIndex, setUtilityIndex] = useState(0);
    const [responsive, setResponsive] = useState(false);
    const [hoverState, setHoverState] = useState(false);
    const tone = tones[toneIndex];
    const utility = utilityOptions[utilityIndex];
    const ToneIcon = tone.icon;
    const generatedClass = utility.key + "-" + utility.values[0];

    const utilityCode = [
        "$utilities: map-merge($utilities, (",
        '  "' + utility.key + '": (',
        "    property: " + utility.property + ",",
        "    class: " + utility.key + ",",
        "    values: (",
        utility.values.map((value) => '      "' + value + '": ' + value).join(",\n"),
        "    ),",
        responsive ? "    responsive: true," : "",
        hoverState ? "    state: hover," : "",
        "  )",
        "));",
        "",
        "// Import utilities/api after this map.",
    ]
        .filter((line) => line !== "")
        .join("\n");

    return (
        <main className={styles.page}>
            <div className={styles.shell}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/customize-and-extend">Customize and extend</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Extending Bootstrap</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.kicker}>
                            <FiPlusCircle aria-hidden="true" /> EXTEND / PROJECT-OWNED PATTERNS
                        </p>
                        <h1>Add to Bootstrap without fighting the framework.</h1>
                        <p className={styles.heroText}>
                            Build on Bootstrap's classes, Sass maps, and utilities API while keeping
                            your custom styles in your own source. Learn when to create a component,
                            when to add a utility, and how to make each extension reusable.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#extension-playground">
                                Try the utility planner <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                className={styles.secondaryAction}
                                href="https://getbootstrap.com/docs/5.3/extend/approach/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official extension approach <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="A project extension adding custom components and utilities around Bootstrap"
                    >
                        <div className={styles.visualTop}>
                            <span>
                                <i /> EXTENSION MAP
                            </span>
                            <b>KEEP CORE INTACT</b>
                        </div>
                        <div className={styles.extensionDiagram}>
                            <div className={styles.bootstrapCore}>
                                <FiGrid aria-hidden="true" />
                                <span>
                                    <b>Bootstrap core</b>
                                    <small>grid / components / utilities</small>
                                </span>
                                <em>VENDOR</em>
                            </div>
                            <div className={styles.extensionLink}></div>
                            <div className={styles.projectExtensions}>
                                <div>
                                    <FiLayers aria-hidden="true" />
                                    <span>
                                        <b>Project components</b>
                                        <small>base and modifiers</small>
                                    </span>
                                </div>
                                <div>
                                    <FiCode aria-hidden="true" />
                                    <span>
                                        <b>Generated utilities</b>
                                        <small>Sass Utilities API</small>
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <FiPlusCircle aria-hidden="true" />
                            <span>COMPOSE / EXTEND / MAINTAIN</span>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.sectionLabel}>THE PRINCIPLE</p>
                        <h2>Extend at the boundary, not inside vendor source.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            Bootstrap gives you a foundation of responsive classes and component
                            patterns. Your project can add its own pieces alongside that foundation,
                            using a separate stylesheet or Sass entry that imports Bootstrap.
                        </p>
                        <p>
                            Prefer existing utilities when they already express the design. When a
                            repeated pattern needs its own identity, add a project component. When a
                            CSS property is useful as a small reusable class, consider extending the
                            Sass Utilities API.
                        </p>
                        <div className={styles.infoCallout}>
                            <FiInfo aria-hidden="true" />
                            <span>
                                Keep framework source files untouched. Project-owned extensions are
                                easier to find, test, and preserve through dependency updates.
                            </span>
                        </div>
                    </div>
                </section>

                <section className={styles.pathsSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>01 / CHOOSE AN EXTENSION PATH</p>
                            <h2>Use the kind of extension that fits the job.</h2>
                        </div>
                        <p>
                            Reuse Bootstrap's responsive and state conventions. Add only the
                            structure or behavior your product actually needs.
                        </p>
                    </div>
                    <div className={styles.pathGrid}>
                        <article>
                            <span>01 / CONTENT PATTERN</span>
                            <FiLayers aria-hidden="true" />
                            <h3>Build a component</h3>
                            <p>
                                Bundle a repeatable structure, content hierarchy, and a few
                                meaningful variants.
                            </p>
                            <code>.notice + .notice-success</code>
                            <small>Examples: callouts, profile panels, product tiles</small>
                        </article>
                        <article>
                            <span>02 / SINGLE CSS JOB</span>
                            <FiGrid aria-hidden="true" />
                            <h3>Add a utility</h3>
                            <p>
                                Generate a focused class family for one CSS property and its useful
                                values.
                            </p>
                            <code>.cursor-pointer</code>
                            <small>Examples: cursor, text-decoration, object-fit</small>
                        </article>
                        <article>
                            <span>03 / THEME SYSTEM</span>
                            <FiSliders aria-hidden="true" />
                            <h3>Extend a Sass map</h3>
                            <p>
                                Add a theme value or utility entry before Bootstrap generates its
                                output.
                            </p>
                            <code>$theme-colors / $utilities</code>
                            <small>Examples: brand tone, custom value scale</small>
                        </article>
                        <article>
                            <span>04 / INTERACTION</span>
                            <FiCode aria-hidden="true" />
                            <h3>Add focused behavior</h3>
                            <p>
                                Use JavaScript only when the pattern needs behavior that HTML and
                                CSS cannot provide.
                            </p>
                            <code>small module / clear state</code>
                            <small>Examples: a project-specific interaction</small>
                        </article>
                    </div>
                </section>

                <section className={styles.componentSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>02 / CREATE A COMPONENT FAMILY</p>
                            <h2>Keep the base stable and make variants purposeful.</h2>
                        </div>
                        <p>
                            Bootstrap uses base classes for shared properties and modifiers for
                            differences. Apply the same idea to project-specific patterns.
                        </p>
                    </div>
                    <div className={styles.componentBuilder}>
                        <aside className={styles.componentControls}>
                            <p className={styles.miniLabel}>NOTICE VARIANT</p>
                            <div className={styles.toneChoices}>
                                {tones.map((item, index) => {
                                    const Icon = item.icon;
                                    return (
                                        <button
                                            aria-pressed={toneIndex === index}
                                            className={toneIndex === index ? styles.toneActive : ""}
                                            key={item.name}
                                            onClick={() => setToneIndex(index)}
                                            type="button"
                                        >
                                            <Icon aria-hidden="true" />
                                            <span>
                                                <b>{item.name}</b>
                                                <small>{item.note}</small>
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                            <div className={styles.controlTip}>
                                <FiInfo aria-hidden="true" />
                                <span>
                                    The content, spacing, and layout stay in the base. Each modifier
                                    changes the message accent.
                                </span>
                            </div>
                        </aside>
                        <div className={styles.componentPreview}>
                            <div className={styles.previewHeader}>
                                <span>PROJECT COMPONENT</span>
                                <span>BASE + MODIFIER</span>
                            </div>
                            <div className={styles.previewBody}>
                                <span className={styles.previewEyebrow}>PREFERENCES / BACKUP</span>
                                <h3>Sync is ready.</h3>
                                <p>
                                    Your workspace backup completed and is available across your
                                    devices.
                                </p>
                                <article className={styles.notice + " " + styles[tone.className]}>
                                    <ToneIcon aria-hidden="true" />
                                    <span>
                                        <b>{tone.note}</b>
                                        <small>
                                            The same base component now uses the{" "}
                                            {tone.name.toLowerCase()} modifier.
                                        </small>
                                    </span>
                                </article>
                                <div className={styles.previewActionRow}>
                                    <button type="button">
                                        Open backup details <FiArrowRight aria-hidden="true" />
                                    </button>
                                    <code>notice notice-{tone.name.toLowerCase()}</code>
                                </div>
                            </div>
                            <div className={styles.previewFooter}>
                                <span>SHARED: spacing / type / layout</span>
                                <span>VARIANT: {tone.name.toUpperCase()}</span>
                            </div>
                        </div>
                    </div>
                    <div className={styles.baseRules}>
                        <article>
                            <span>BASE</span>
                            <b>Shared structure</b>
                            <p>Layout, spacing, alignment, and common typography.</p>
                        </article>
                        <article>
                            <span>MODIFIER</span>
                            <b>Meaningful variation</b>
                            <p>Accent, state, size, or another coordinated difference.</p>
                        </article>
                        <article>
                            <span>MARKUP</span>
                            <b>Semantic content</b>
                            <p>Clear text and accessible HTML communicate the purpose.</p>
                        </article>
                    </div>
                </section>

                <section className={styles.utilitySection} id="extension-playground">
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>03 / EXPLORE THE UTILITIES API</p>
                            <h2>Generate a small class family from a Sass map.</h2>
                        </div>
                        <p>
                            Choose a property and toggle responsive or hover variants. The sample
                            output demonstrates how map options affect generated class names.
                        </p>
                    </div>
                    <div className={styles.utilityBuilder}>
                        <aside className={styles.utilityControls}>
                            <p className={styles.miniLabel}>UTILITY PROPERTY</p>
                            <div className={styles.utilityChoices}>
                                {utilityOptions.map((item, index) => (
                                    <button
                                        aria-pressed={utilityIndex === index}
                                        className={
                                            utilityIndex === index ? styles.utilityActive : ""
                                        }
                                        key={item.key}
                                        onClick={() => setUtilityIndex(index)}
                                        type="button"
                                    >
                                        <span>
                                            <b>{item.name}</b>
                                            <small>{item.property}</small>
                                        </span>
                                        <FiArrowRight aria-hidden="true" />
                                    </button>
                                ))}
                            </div>
                            <label className={styles.optionToggle}>
                                <input
                                    checked={responsive}
                                    onChange={(event) => setResponsive(event.target.checked)}
                                    type="checkbox"
                                />
                                <span>
                                    <b>Generate responsive classes</b>
                                    <small>For example, add breakpoint suffixes</small>
                                </span>
                            </label>
                            <label className={styles.optionToggle}>
                                <input
                                    checked={hoverState}
                                    onChange={(event) => setHoverState(event.target.checked)}
                                    type="checkbox"
                                />
                                <span>
                                    <b>Generate hover state</b>
                                    <small>For example, .hover variant classes</small>
                                </span>
                            </label>
                            <div className={styles.controlTip}>
                                <FiInfo aria-hidden="true" />
                                <span>
                                    Generated class families only exist after Sass compiles the
                                    utility map and API.
                                </span>
                            </div>
                        </aside>
                        <div className={styles.utilityOutput}>
                            <div className={styles.outputTop}>
                                <div>
                                    <span className={styles.outputDot}></span>
                                    <b>UTILITY MAP</b>
                                </div>
                                <span>SASS CONFIGURATION</span>
                            </div>
                            <pre>
                                <code>{utilityCode}</code>
                            </pre>
                            <div className={styles.generatedPreview}>
                                <div>
                                    <span>CLASS EXAMPLE</span>
                                    <code>{generatedClass}</code>
                                </div>
                                <div className={styles.generatedClassList}>
                                    <span>FAMILY PREVIEW</span>
                                    <div>
                                        {utility.values.map((value) => (
                                            <code key={value}>
                                                {utility.key}-{value}
                                            </code>
                                        ))}
                                    </div>
                                    {responsive && (
                                        <small>
                                            <FiSmartphone aria-hidden="true" /> Responsive suffixes
                                            are generated at configured breakpoints.
                                        </small>
                                    )}
                                    {hoverState && (
                                        <small>
                                            <FiSliders aria-hidden="true" /> State variants are
                                            generated for the configured values.
                                        </small>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.themeSection}>
                    <div className={styles.themeIntro}>
                        <p className={styles.sectionLabel}>04 / EXTEND A THEME MAP</p>
                        <h2>Add a semantic color, then use it consistently.</h2>
                        <p>
                            Bootstrap uses Sass maps to generate related component and utility
                            variants. Merge a project color into the theme map before the framework
                            creates those variants.
                        </p>
                        <NavLink to="/customize-and-extend/color-system">
                            Review Bootstrap's color system <FiArrowRight aria-hidden="true" />
                        </NavLink>
                    </div>
                    <div className={styles.themeCode}>
                        <div className={styles.codeHeader}>
                            <span>
                                <i />
                                <i />
                                <i />
                            </span>
                            <b>custom.scss</b>
                            <small>MAP EXTENSION</small>
                        </div>
                        <pre>
                            <code>
                                {[
                                    "$custom-colors: (",
                                    '  "brand": #386d54,',
                                    ");",
                                    "",
                                    "$theme-colors: map-merge(",
                                    "  $theme-colors,",
                                    "  $custom-colors",
                                    ");",
                                    "",
                                    "// Add this before component imports.",
                                ].join("\n")}
                            </code>
                        </pre>
                        <div className={styles.themeSwatches}>
                            <span>
                                <i></i> primary
                            </span>
                            <span>
                                <i></i> success
                            </span>
                            <span>
                                <i></i> brand
                            </span>
                            <small>Use semantic roles consistently across components.</small>
                        </div>
                    </div>
                </section>

                <section className={styles.responsiveSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>05 / EXTEND RESPONSIVELY</p>
                            <h2>Start small, then add only what larger screens need.</h2>
                        </div>
                        <p>
                            Bootstrap's responsive approach uses styles that begin at a breakpoint
                            and continue upward. This can keep extensions simpler than repeated
                            desktop overrides.
                        </p>
                    </div>
                    <div className={styles.responsiveGrid}>
                        <div className={styles.codeCard}>
                            <div className={styles.codeHeader}>
                                <span>
                                    <i />
                                    <i />
                                    <i />
                                </span>
                                <b>project.css</b>
                                <small>MOBILE-FIRST</small>
                            </div>
                            <pre>
                                <code>
                                    {[
                                        ".project-toolbar {",
                                        "  display: grid;",
                                        "  gap: 0.75rem;",
                                        "}",
                                        "",
                                        "@media (min-width: 768px) {",
                                        "  .project-toolbar {",
                                        "    grid-template-columns: 1fr auto;",
                                        "    align-items: center;",
                                        "  }",
                                        "}",
                                    ].join("\n")}
                                </code>
                            </pre>
                        </div>
                        <div className={styles.breakpointDemo}>
                            <div>
                                <span className={styles.phoneFrame}>
                                    <i />
                                    <b>Toolbar</b>
                                    <small>Search</small>
                                    <small>Filters</small>
                                </span>
                                <span className={styles.deviceLabel}>SMALL SCREEN</span>
                            </div>
                            <div>
                                <span className={styles.desktopFrame}>
                                    <i />
                                    <b>Toolbar</b>
                                    <small>Search</small>
                                    <small>Filters</small>
                                </span>
                                <span className={styles.deviceLabel}>WIDER SCREEN</span>
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.guidelinesSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>06 / EXTENSION CHECKLIST</p>
                            <h2>Keep additions small and easy to maintain.</h2>
                        </div>
                        <p>
                            Before adding a new abstraction, check whether Bootstrap already has a
                            class or component that solves the problem.
                        </p>
                    </div>
                    <div className={styles.guidelineGrid}>
                        <article>
                            <FiCheck aria-hidden="true" />
                            <b>Use existing utilities first</b>
                            <p>
                                Combine provided classes when that keeps the markup understandable.
                            </p>
                        </article>
                        <article>
                            <FiCheck aria-hidden="true" />
                            <b>Keep selectors easy to override</b>
                            <p>
                                Prefer clear classes over overly specific parent and tag selectors.
                            </p>
                        </article>
                        <article>
                            <FiCheck aria-hidden="true" />
                            <b>Write JavaScript only for behavior</b>
                            <p>
                                Use HTML and CSS when they can express the same interaction
                                reliably.
                            </p>
                        </article>
                        <article>
                            <FiCheck aria-hidden="true" />
                            <b>Test responsive and focus states</b>
                            <p>
                                Verify variants at breakpoints, with keyboard focus, and in each
                                theme.
                            </p>
                        </article>
                    </div>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>07 / PRACTICE</p>
                            <h2>Questions with worked answers.</h2>
                        </div>
                        <p>Choose the extension path before opening each explanation.</p>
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
                        <h2>Extend a project with two small additions.</h2>
                        <p>
                            A dashboard needs a repeatable status message with three tones and one
                            reusable cursor utility for clickable custom controls. Keep both
                            additions in project source.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <span>WORKED PLAN</span>
                        <ol>
                            <li>
                                Create one .notice base class for shared layout and spacing, plus
                                meaningful tone modifiers.
                            </li>
                            <li>
                                Use descriptive text and icons so each notice is understandable
                                without color alone.
                            </li>
                            <li>
                                Add a custom cursor entry to the Utilities API map before importing
                                utilities/api.
                            </li>
                            <li>
                                Use the utility only where the element is genuinely interactive and
                                has accessible keyboard behavior.
                            </li>
                            <li>
                                Compile Sass and test responsive layouts, focus states, all tones,
                                and utility output.
                            </li>
                        </ol>
                    </div>
                </section>

                <nav
                    className={styles.topicNavigation}
                    aria-label="Extending Bootstrap lesson navigation"
                >
                    <NavLink to="/customize-and-extend/optimize">
                        <FiArrowLeft aria-hidden="true" />
                        <span>
                            <small>PREVIOUS LESSON</small>
                            <b>Optimize</b>
                        </span>
                    </NavLink>
                    <NavLink to="/customize-and-extend">
                        <span>
                            <small>BACK TO TOPIC</small>
                            <b>Customize and extend</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </main>
    );
};

export default Page;
