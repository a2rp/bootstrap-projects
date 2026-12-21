import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiExternalLink,
    FiInfo,
    FiLayers,
    FiMoon,
    FiMove,
    FiSettings,
    FiShield,
    FiSun,
    FiToggleLeft,
    FiZap,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const optionGroups = [
    {
        title: "Appearance",
        icon: FiSun,
        description: "Turn shared visual treatments on or off across Bootstrap components.",
        options: [
            {
                variable: "$enable-rounded",
                defaultValue: "true",
                values: "true / false",
                effect: "Enables predefined rounded corners on supported components.",
                note: "Disabling it changes Bootstrap's default component shape. It does not prevent you from writing your own border radius.",
            },
            {
                variable: "$enable-shadows",
                defaultValue: "false",
                values: "true / false",
                effect: "Enables predefined decorative component shadows.",
                note: "Focus ring shadows are not controlled by this setting. Preserve a clear keyboard focus indicator.",
            },
            {
                variable: "$enable-gradients",
                defaultValue: "false",
                values: "true / false",
                effect: "Enables predefined gradient backgrounds on supported components.",
                note: "This does not create a gradient for every element. Use the matching component styles or add your own background-image.",
            },
            {
                variable: "$enable-transitions",
                defaultValue: "true",
                values: "true / false",
                effect: "Enables predefined transitions used by Bootstrap components.",
                note: "If disabled, some visual state changes happen immediately. Test the interaction and keep reduced-motion needs in mind.",
            },
            {
                variable: "$enable-caret",
                defaultValue: "true",
                values: "true / false",
                effect: "Shows the pseudo-element caret on dropdown toggles.",
                note: "Disable it when your own design supplies a replacement indicator.",
            },
            {
                variable: "$enable-button-pointers",
                defaultValue: "true",
                values: "true / false",
                effect: "Adds a pointer cursor to enabled button elements.",
                note: "This only affects the cursor treatment. It does not change button functionality or disabled states.",
            },
        ],
    },
    {
        title: "Layout and responsiveness",
        icon: FiMove,
        description: "Control generated layout systems and responsive sizing behavior.",
        options: [
            {
                variable: "$enable-grid-classes",
                defaultValue: "true",
                values: "true / false",
                effect: "Generates the familiar row and column grid classes.",
                note: "Turning it off removes classes such as .row and .col-md-6 from the compiled CSS.",
            },
            {
                variable: "$enable-cssgrid",
                defaultValue: "false",
                values: "true / false",
                effect: "Enables Bootstrap's optional CSS Grid classes.",
                note: "This is a separate opt-in grid system. It does not replace the default flexbox grid.",
            },
            {
                variable: "$enable-container-classes",
                defaultValue: "true",
                values: "true / false",
                effect: "Generates responsive .container classes.",
                note: "Disable only if your app does not use Bootstrap's container classes.",
            },
            {
                variable: "$enable-rfs",
                defaultValue: "true",
                values: "true / false",
                effect: "Enables Bootstrap's Responsive Font Sizes behavior.",
                note: "RFS can scale selected font sizes across viewport widths. It is not a general replacement for all responsive typography rules.",
            },
            {
                variable: "$spacer",
                defaultValue: "1rem",
                values: "any positive length",
                effect: "Sets the base spacing value used to generate spacer utilities.",
                note: "This is a Sass variable, not an enable flag. Changing it affects the spacing scale generated from that base.",
            },
        ],
    },
    {
        title: "Motion and color modes",
        icon: FiMoon,
        description: "Respect user preferences and decide which theme support Bootstrap generates.",
        options: [
            {
                variable: "$enable-dark-mode",
                defaultValue: "true",
                values: "true / false",
                effect: "Enables Bootstrap's built-in dark color mode support for components.",
                note: "It does not automatically add a theme switcher. Your app still chooses when to apply a color mode.",
            },
            {
                variable: "$enable-reduced-motion",
                defaultValue: "true",
                values: "true / false",
                effect: "Includes a prefers-reduced-motion media query for selected motion effects.",
                note: "Keep this enabled for users who ask their operating system to reduce motion.",
            },
            {
                variable: "$enable-smooth-scroll",
                defaultValue: "true",
                values: "true / false",
                effect: "Applies global smooth scrolling while honoring reduced-motion preferences.",
                note: "Disable when smooth movement conflicts with the navigation behavior or accessibility needs of your app.",
            },
        ],
    },
    {
        title: "Utilities and forms",
        icon: FiLayers,
        description: "Manage generated helper classes and selected form decorations.",
        options: [
            {
                variable: "$enable-negative-margins",
                defaultValue: "false",
                values: "true / false",
                effect: "Generates negative margin utility classes.",
                note: "Enable only when you need these classes. Negative spacing can cause content overlap or horizontal overflow.",
            },
            {
                variable: "$enable-important-utilities",
                defaultValue: "true",
                values: "true / false",
                effect: "Adds !important to utilities generated by the utility API.",
                note: "Utilities are designed to override component styles. Disabling !important changes their precedence, so test existing pages carefully.",
            },
            {
                variable: "$enable-validation-icons",
                defaultValue: "true",
                values: "true / false",
                effect: "Adds background icons to certain validation states in forms.",
                note: "Disable if your design uses different indicators. Keep validation understandable without relying on color alone.",
            },
            {
                variable: "$enable-deprecation-messages",
                defaultValue: "true",
                values: "true / false",
                effect: "Shows compiler notices when deprecated Sass APIs are used.",
                note: "Turning warnings off hides the message but does not update deprecated code. Fix the source when practical.",
            },
        ],
    },
];

const scenarios = [
    {
        situation: "Remove Bootstrap's default rounded corners across supported components.",
        choice: "Set $enable-rounded: false; before Bootstrap's Sass is imported, then compile.",
        caution:
            "Inspect buttons, cards, inputs, modals, and other components so the new shape is intentional.",
    },
    {
        situation: "A screen reader or keyboard user relies on visible focus styling.",
        choice: "Keep focus styles and test them directly. $enable-shadows does not remove focus ring shadows.",
        caution:
            "Do not disable a decorative shadow option assuming it also controls focus indicators.",
    },
    {
        situation: "The project never uses Bootstrap row and column classes.",
        choice: "You can consider $enable-grid-classes: false in a custom Sass build.",
        caution:
            "Search templates and dependencies first. Existing .row and .col markup will lose its layout styles.",
    },
    {
        situation: "Users with a reduced-motion preference should avoid animated movement.",
        choice: "Keep $enable-reduced-motion enabled and test with the OS preference turned on.",
        caution:
            "This option generates support; it does not replace checking motion in your custom components.",
    },
];

const questions = [
    {
        question: "When does changing a Sass option affect the page?",
        answer: "After the Sass source is recompiled and the browser loads the newly generated CSS. Editing a Sass file alone does not change the file already served to the browser.",
    },
    {
        question: "Does $enable-grid-classes: false remove Bootstrap's JavaScript grid behavior?",
        answer: "It controls generation of CSS classes for Bootstrap's grid system. Bootstrap's grid is CSS layout, not a JavaScript behavior. The HTML classes remain in markup, but the compiled CSS no longer supplies their grid rules.",
    },
    {
        question:
            "If $enable-dark-mode is true, will the page automatically switch to dark mode at night?",
        answer: "No. The setting enables Bootstrap's built-in color mode support. The application still needs to apply a mode, such as with a data-bs-theme attribute, and decide how users choose it.",
    },
    {
        question: "What does $enable-important-utilities control?",
        answer: "It controls whether utility classes generated through Bootstrap's utility API include !important. Disabling it can change how utilities compete with component styles and other CSS.",
    },
    {
        question: "Is $spacer an enable flag?",
        answer: "No. It is a base Sass spacing value used to generate the spacer utility scale. It still must be overridden before the related Bootstrap Sass files use it.",
    },
    {
        question: "Should I switch every option off to get a smaller CSS file?",
        answer: "No. First inspect what the app actually uses. Disable only features you can verify are unused, then build and test all pages. Selective Sass imports can give more direct control over included components.",
    },
];

const Page = () => {
    const [rounded, setRounded] = useState(true);
    const [shadow, setShadow] = useState(false);
    const [gradient, setGradient] = useState(false);

    return (
        <main className={styles.page}>
            <div className={styles.shell}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/customize-and-extend">Customize and extend</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Options</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.kicker}>
                            <FiSettings aria-hidden="true" /> CUSTOMIZE / GLOBAL DEFAULTS
                        </p>
                        <h1>Choose which Bootstrap features your build includes.</h1>
                        <p className={styles.heroText}>
                            Bootstrap Sass options are configuration switches for generated styles
                            and behaviors. Learn what each setting changes, where to override it,
                            and why every change needs a fresh compile and careful test.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#option-catalog">
                                Browse the option catalog <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                className={styles.secondaryAction}
                                href="https://getbootstrap.com/docs/5.3/customize/options/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official options guide <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Sass option values are compiled into a Bootstrap stylesheet"
                    >
                        <div className={styles.visualTop}>
                            <span>
                                <i /> CONFIGURE THE BUILD
                            </span>
                            <b>BOOTSTRAP 5.3</b>
                        </div>
                        <div className={styles.configBoard}>
                            <div className={styles.configRow}>
                                <span>$enable-rounded</span>
                                <b>true</b>
                                <small>component shapes</small>
                            </div>
                            <div className={styles.configRow}>
                                <span>$enable-shadows</span>
                                <b>false</b>
                                <small>decorative depth</small>
                            </div>
                            <div className={styles.configRow}>
                                <span>$enable-dark-mode</span>
                                <b>true</b>
                                <small>theme support</small>
                            </div>
                            <div className={styles.compileLine}>
                                <FiSettings aria-hidden="true" />
                                <span>compile Sass</span>
                                <FiArrowRight aria-hidden="true" />
                                <b>custom.css</b>
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <FiInfo aria-hidden="true" />
                            <span>A CONFIG CHANGE NEEDS A NEW BUILD</span>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.sectionLabel}>THE IDEA</p>
                        <h2>An option changes generated defaults, not just one element.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            Bootstrap's built-in Sass options live in its configuration variables.
                            You can override their values in your own Sass file before Bootstrap's
                            source is imported. The compiler then includes or omits the matching
                            styles in the output CSS.
                        </p>
                        <p>
                            These are build-time settings. Changing an option does not dynamically
                            alter an already-loaded page. Recompile, load the new output, and check
                            the components or utility classes affected by the setting.
                        </p>
                        <div className={styles.versionNote}>
                            <FiInfo aria-hidden="true" />
                            <span>
                                This page documents Bootstrap 5.3 options. Check the docs matching
                                your installed Bootstrap version before copying settings into a
                                different major version.
                            </span>
                        </div>
                    </div>
                </section>

                <section className={styles.liveSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>01 / VISUAL SANDBOX</p>
                            <h2>Preview what a few appearance options change.</h2>
                        </div>
                        <p>
                            This small browser demo simulates three appearance flags. The actual
                            Bootstrap flags still need to be changed in Sass and compiled.
                        </p>
                    </div>
                    <div className={styles.sandbox}>
                        <div className={styles.sandboxControls}>
                            <p className={styles.miniLabel}>SIMULATED FLAGS</p>
                            <label>
                                <input
                                    checked={rounded}
                                    onChange={(event) => setRounded(event.target.checked)}
                                    type="checkbox"
                                />
                                <span>
                                    <b>$enable-rounded</b>
                                    <small>Predefined rounded corners</small>
                                </span>
                                <FiToggleLeft aria-hidden="true" />
                            </label>
                            <label>
                                <input
                                    checked={shadow}
                                    onChange={(event) => setShadow(event.target.checked)}
                                    type="checkbox"
                                />
                                <span>
                                    <b>$enable-shadows</b>
                                    <small>Decorative component shadow</small>
                                </span>
                                <FiToggleLeft aria-hidden="true" />
                            </label>
                            <label>
                                <input
                                    checked={gradient}
                                    onChange={(event) => setGradient(event.target.checked)}
                                    type="checkbox"
                                />
                                <span>
                                    <b>$enable-gradients</b>
                                    <small>Predefined gradient backgrounds</small>
                                </span>
                                <FiToggleLeft aria-hidden="true" />
                            </label>
                            <div className={styles.sandboxWarning}>
                                <FiInfo aria-hidden="true" />
                                <span>
                                    Demo only. In a real project, update custom.scss and run the
                                    Sass build.
                                </span>
                            </div>
                        </div>
                        <div className={styles.previewStage}>
                            <div className={styles.previewLabel}>
                                <span>COMPONENT PREVIEW</span>
                                <span>SASS SOURCE → CSS OUTPUT</span>
                            </div>
                            <div
                                className={`${styles.previewCard} ${rounded ? styles.previewRounded : ""} ${shadow ? styles.previewShadow : ""} ${gradient ? styles.previewGradient : ""}`}
                            >
                                <span className={styles.previewBadge}>
                                    <FiCheck aria-hidden="true" /> READY TO SAVE
                                </span>
                                <h3>Account preferences</h3>
                                <p>Review the changes to your profile settings before saving.</p>
                                <button className={styles.previewButton} type="button">
                                    <FiCheck aria-hidden="true" /> Save preferences
                                </button>
                            </div>
                            <div className={styles.previewFoot}>
                                <span>Rounded: {rounded ? "on" : "off"}</span>
                                <span>Shadow: {shadow ? "on" : "off"}</span>
                                <span>Gradient: {gradient ? "on" : "off"}</span>
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.catalogSection} id="option-catalog">
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>02 / OPTION CATALOG</p>
                            <h2>Know the default before you change it.</h2>
                        </div>
                        <p>
                            The groups below summarize common Bootstrap 5.3 Sass settings and the
                            practical effect to test.
                        </p>
                    </div>
                    <div className={styles.catalogGroups}>
                        {optionGroups.map(({ title, icon: Icon, description, options }) => (
                            <section className={styles.optionGroup} key={title}>
                                <header>
                                    <span>
                                        <Icon aria-hidden="true" />
                                    </span>
                                    <div>
                                        <h3>{title}</h3>
                                        <p>{description}</p>
                                    </div>
                                </header>
                                <div className={styles.optionRows}>
                                    {options.map((option) => (
                                        <article className={styles.optionRow} key={option.variable}>
                                            <div className={styles.optionName}>
                                                <code>{option.variable}</code>
                                                <span>DEFAULT: {option.defaultValue}</span>
                                            </div>
                                            <div className={styles.optionEffect}>
                                                <b>{option.effect}</b>
                                                <p>{option.note}</p>
                                            </div>
                                            <small>{option.values}</small>
                                        </article>
                                    ))}
                                </div>
                            </section>
                        ))}
                    </div>
                    <div className={styles.optionFootnote}>
                        <FiInfo aria-hidden="true" />
                        <span>
                            Default values refer to Bootstrap 5.3. A setting's exact effect can
                            depend on which Bootstrap Sass modules your project imports.
                        </span>
                    </div>
                </section>

                <section className={styles.overrideSection}>
                    <div className={styles.overrideIntro}>
                        <p className={styles.sectionLabel}>03 / HOW TO OVERRIDE</p>
                        <h2>Set the option before importing Bootstrap.</h2>
                        <p>
                            Declare the Sass variable in your own entry file first. Bootstrap
                            variables use defaults, so an earlier value is retained when the
                            Bootstrap source is loaded.
                        </p>
                        <NavLink to="/customize-and-extend/sass">
                            Review the Sass setup and import order{" "}
                            <FiArrowRight aria-hidden="true" />
                        </NavLink>
                    </div>
                    <div className={styles.codeCard}>
                        <div className={styles.codeHeader}>
                            <span>
                                <i />
                                <i />
                                <i />
                            </span>
                            <b>src/scss/custom.scss</b>
                            <small>EDIT YOUR FILE</small>
                        </div>
                        <pre>
                            <code>{`// Change only the options your design needs.
$enable-rounded: false;
$enable-shadows: true;
$enable-gradients: true;
$enable-reduced-motion: true;

// Import after your configuration.
@import "../../node_modules/bootstrap/scss/bootstrap";`}</code>
                        </pre>
                        <div className={styles.codeFooter}>
                            <FiCheck aria-hidden="true" />
                            <span>
                                Compile this Sass file and load its generated CSS. Avoid editing
                                Bootstrap's files under node_modules.
                            </span>
                        </div>
                    </div>
                </section>

                <section className={styles.recompileSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>04 / APPLY AND VERIFY</p>
                            <h2>Make the build prove that your setting worked.</h2>
                        </div>
                        <p>
                            Use a small check for each Sass change so the effect is visible and
                            regressions are easy to locate.
                        </p>
                    </div>
                    <div className={styles.verifySteps}>
                        <article>
                            <span>01</span>
                            <FiSettings aria-hidden="true" />
                            <h3>Edit the source</h3>
                            <p>
                                Change your own Sass entry file. Keep the option before Bootstrap's
                                import.
                            </p>
                        </article>
                        <article>
                            <span>02</span>
                            <FiZap aria-hidden="true" />
                            <h3>Compile again</h3>
                            <p>
                                Run your Sass command or the project's build script to regenerate
                                CSS.
                            </p>
                        </article>
                        <article>
                            <span>03</span>
                            <FiLayers aria-hidden="true" />
                            <h3>Load the output</h3>
                            <p>
                                Check that the page uses the new output file and not a stale
                                stylesheet.
                            </p>
                        </article>
                        <article>
                            <span>04</span>
                            <FiShield aria-hidden="true" />
                            <h3>Test affected UI</h3>
                            <p>
                                Check all pages, component states, responsive behavior, and
                                accessibility.
                            </p>
                        </article>
                    </div>
                </section>

                <section className={styles.scenariosSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>05 / REAL PROJECT CHOICES</p>
                            <h2>Match the option to the requirement.</h2>
                        </div>
                        <p>
                            Disabling a feature saves output only when the related styles are
                            removed, and only if your app does not depend on them.
                        </p>
                    </div>
                    <div className={styles.scenarioList}>
                        {scenarios.map((item, index) => (
                            <article key={item.situation}>
                                <span>CASE 0{index + 1}</span>
                                <div>
                                    <b>{item.situation}</b>
                                    <p>{item.choice}</p>
                                    <small>
                                        <FiInfo aria-hidden="true" /> {item.caution}
                                    </small>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>06 / EXERCISES</p>
                            <h2>Questions and worked answers.</h2>
                        </div>
                        <p>Think through the build-time effect before opening each answer.</p>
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
                        <h2>Prepare a leaner product theme.</h2>
                        <p>
                            Your app uses rounded cards, has no Bootstrap grid markup, needs dark
                            mode support, and wants to avoid decorative component shadows. Propose
                            the Sass configuration and a test plan.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <span>WORKED ANSWER</span>
                        <pre>
                            <code>{`$enable-rounded: true;
$enable-grid-classes: false;
$enable-dark-mode: true;
$enable-shadows: false;`}</code>
                        </pre>
                        <p>
                            Before disabling grid classes, search the application and vendor markup
                            for .row and .col classes. Recompile, inspect card shapes and shadows,
                            verify the app applies a color mode, and test keyboard focus to ensure
                            it remains visible.
                        </p>
                    </div>
                </section>

                <nav
                    className={styles.topicNavigation}
                    aria-label="Bootstrap options lesson navigation"
                >
                    <NavLink to="/customize-and-extend/sass">
                        <FiArrowLeft aria-hidden="true" />
                        <span>
                            <small>PREVIOUS LESSON</small>
                            <b>Sass workflow</b>
                        </span>
                    </NavLink>
                    <NavLink to="/customize-and-extend/color-system">
                        <span>
                            <small>NEXT LESSON</small>
                            <b>Color system</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </main>
    );
};

export default Page;
