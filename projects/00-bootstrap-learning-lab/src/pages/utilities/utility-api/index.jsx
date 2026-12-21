import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiDatabase,
    FiInfo,
    FiLayers,
    FiPlus,
    FiSettings,
    FiShield,
    FiSliders,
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

const opacityMapCode = [
    "$utilities: (",
    '  "opacity": (',
    "    property: opacity,",
    "    values: (",
    "      0: 0,",
    "      25: .25,",
    "      50: .5,",
    "      75: .75,",
    "      100: 1,",
    "    )",
    "  )",
    ");",
].join("\n");

const outputCode = [
    ".opacity-0 { opacity: 0 !important; }",
    ".opacity-25 { opacity: .25 !important; }",
    ".opacity-50 { opacity: .5 !important; }",
    ".opacity-75 { opacity: .75 !important; }",
    ".opacity-100 { opacity: 1 !important; }",
].join("\n");

const addUtilityCode = [
    '@import "bootstrap/scss/functions";',
    '@import "bootstrap/scss/variables";',
    '@import "bootstrap/scss/variables-dark";',
    '@import "bootstrap/scss/maps";',
    '@import "bootstrap/scss/mixins";',
    '@import "bootstrap/scss/utilities";',
    "",
    "$utilities: map-merge(",
    "  $utilities,",
    '  ("cursor": (property: cursor, responsive: true, values: auto pointer grab))',
    ");",
    "",
    '@import "bootstrap/scss/utilities/api";',
].join("\n");

const optionCode = [
    '"opacity": (',
    "  property: opacity,",
    "  class: opacity,",
    "  values: (25: .25, 50: .5, 100: 1),",
    "  state: hover,",
    "  responsive: true,",
    "  print: true",
    ")",
].join("\n");

const exercises = [
    {
        question: "What is Bootstrap's Utility API?",
        answer: "It is a Sass-based system that reads utility definitions from Sass maps and generates families of CSS classes. Instead of writing every class by hand, you describe properties, values, naming, and options in configuration.",
    },
    {
        question: "Which two options are required for a utility definition?",
        answer: "property and values. Property names the CSS property or properties to set. Values lists the accepted values and can map class-name suffixes to CSS values.",
    },
    {
        question: "What does the class option change?",
        answer: "It sets the generated class prefix. For example, class: o with opacity values can generate classes such as o-25 instead of opacity-25.",
    },
    {
        question: "How do you generate breakpoint-specific utility classes?",
        answer: "Set responsive: true in the utility definition. Bootstrap generates the base utilities and breakpoint variants, such as an opacity utility with an md breakpoint suffix.",
    },
    {
        question: "How do state and print options affect output?",
        answer: "state can generate pseudo-class variants such as hover or focus. print: true generates variants inside a print media query so they only apply when printing.",
    },
    {
        question: "Why does adding a Sass utility not create a class in a prebuilt CDN stylesheet?",
        answer: "The Sass configuration must be compiled into CSS. A precompiled stylesheet cannot see changes made in your local Sass maps; use a Sass build and load its compiled output.",
    },
    {
        question: "Why do generated utilities often use !important?",
        answer: "Bootstrap enables important utilities by default so utility classes can override many component and custom rules. You can change the global Sass setting, but first check how that affects expected precedence.",
    },
    {
        question: "When should you add a custom utility instead of writing a component class?",
        answer: "Use a utility for a small, reusable one-property or simple multi-property adjustment that fits your design system. Use a component class when the styling represents a larger, named pattern with its own structure and behavior.",
    },
];

const UtilityApiPage = () => {
    const [value, setValue] = useState("50");
    const [prefix, setPrefix] = useState("opacity");
    const [responsive, setResponsive] = useState(true);
    const [hoverState, setHoverState] = useState(false);
    const utilityClass = `${prefix}-${value}`;
    const utilityOpacity = Number(value) / 100;

    const generatedScss = [
        "$utilities: (",
        '  "opacity": (',
        "    property: opacity,",
        `    class: ${prefix},`,
        "    values: (",
        `      ${value}: ${utilityOpacity},`,
        "    ),",
        `    responsive: ${responsive},`,
        `    state: ${hoverState ? "hover" : "null"}`,
        "  )",
        ");",
    ].join("\n");

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/utilities">Utilities</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Utility API</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiDatabase aria-hidden="true" /> UTILITIES / UTILITY API
                        </p>
                        <h1>Generate a family of utilities from one Sass map.</h1>
                        <p className={styles.heroText}>
                            Bootstrap's Utility API turns Sass configuration into reusable CSS
                            classes. Define a CSS property and its values, then decide how the
                            classes are named and whether they need responsive, state, or print
                            variants.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#utility-api-playground">
                                Build a utility map <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/utilities/api/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official Bootstrap guide <FiArrowRight aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div className={styles.heroVisual}>
                        <div className={styles.visualTop}>
                            <span>
                                <i /> CONFIGURATION TO CSS
                            </span>
                            <FiSettings aria-hidden="true" />
                        </div>
                        <div className={styles.mapVisual}>
                            <div>
                                <small>SASS MAP</small>
                                <b>property + values</b>
                            </div>
                            <FiArrowRight aria-hidden="true" />
                            <div>
                                <small>GENERATED CLASS</small>
                                <b>.opacity-50</b>
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>ONE DEFINITION</span>
                            <b>Many consistent classes</b>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Describe a pattern once, generate its class family.</h2>
                    </div>
                    <p className={styles.introText}>
                        Bootstrap defines utility groups in a Sass map named <code>$utilities</code>
                        . The Utility API reads each group and emits the CSS rules. You can
                        configure defaults, add your own entries, or adjust existing ones, then
                        compile Bootstrap Sass to create the stylesheet your app uses.
                    </p>
                </section>

                <section className={styles.playgroundSection} id="utility-api-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INTERACTIVE MAP BUILDER</p>
                            <h2>Choose a value and shape the generated class.</h2>
                        </div>
                        <p>
                            Change the opacity value and class prefix. Toggle options to see the
                            Sass configuration change, then compare it with the expected class
                            naming.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controls}>
                            <div className={styles.controlHeading}>
                                <FiSliders aria-hidden="true" />
                                <b>Utility options</b>
                                <span>LIVE</span>
                            </div>
                            <label className={styles.selectControl}>
                                <span>Opacity value</span>
                                <select
                                    value={value}
                                    onChange={(event) => setValue(event.target.value)}
                                >
                                    <option value="25">25% - subtle</option>
                                    <option value="50">50% - medium</option>
                                    <option value="75">75% - strong</option>
                                    <option value="100">100% - full</option>
                                </select>
                            </label>
                            <fieldset className={styles.prefixControl}>
                                <legend>Generated class prefix</legend>
                                <label>
                                    <input
                                        type="radio"
                                        name="utility-prefix"
                                        value="opacity"
                                        checked={prefix === "opacity"}
                                        onChange={() => setPrefix("opacity")}
                                    />
                                    <span>opacity</span>
                                </label>
                                <label>
                                    <input
                                        type="radio"
                                        name="utility-prefix"
                                        value="o"
                                        checked={prefix === "o"}
                                        onChange={() => setPrefix("o")}
                                    />
                                    <span>o</span>
                                </label>
                            </fieldset>
                            <label className={styles.toggleControl}>
                                <input
                                    type="checkbox"
                                    checked={responsive}
                                    onChange={(event) => setResponsive(event.target.checked)}
                                />
                                <span>
                                    <b>Generate responsive variants</b>
                                    <small>
                                        Outputs breakpoint-specific classes in addition to the base
                                        utility.
                                    </small>
                                </span>
                            </label>
                            <label className={styles.toggleControl}>
                                <input
                                    type="checkbox"
                                    checked={hoverState}
                                    onChange={(event) => setHoverState(event.target.checked)}
                                />
                                <span>
                                    <b>Generate a hover state</b>
                                    <small>
                                        Creates a state variation such as a hover utility.
                                    </small>
                                </span>
                            </label>
                        </div>
                        <div className={styles.previewColumn}>
                            <div className={styles.previewHeader}>
                                <span>UTILITY PREVIEW</span>
                                <span>{utilityClass}</span>
                            </div>
                            <div className={styles.previewSurface}>
                                <div className={styles.previewMeta}>
                                    <span>COLOR SWATCH / {value}% OPACITY</span>
                                    <FiLayers aria-hidden="true" />
                                </div>
                                <div className={styles.swatchRow}>
                                    <div
                                        className={`${styles.swatch} ${hoverState ? styles.hoverSwatch : ""}`}
                                        style={{ "--swatch-opacity": utilityOpacity }}
                                    >
                                        <span>Bootstrap</span>
                                        <b>Utility preview</b>
                                    </div>
                                    <div className={styles.swatchInfo}>
                                        <code>
                                            .{utilityClass}
                                            {hoverState ? "-hover:hover" : ""}
                                        </code>
                                        <small>
                                            {responsive
                                                ? "Base + breakpoint variants"
                                                : "Base utility only"}
                                        </small>
                                        <small>
                                            {hoverState
                                                ? "Hover state enabled"
                                                : "No state variants"}
                                        </small>
                                    </div>
                                </div>
                                <div className={styles.previewFoot}>
                                    <span>CSS PROPERTY</span>
                                    <b>opacity: {utilityOpacity}</b>
                                </div>
                            </div>
                            <CodeBlock label="The current Sass map definition">
                                {generatedScss}
                            </CodeBlock>
                        </div>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            This preview illustrates a configuration pattern. It does not compile
                            Sass in the browser; you must build your Bootstrap Sass for generated
                            classes to exist in your project CSS.
                        </p>
                    </div>
                </section>

                <section className={styles.foundationSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / THE MAP SHAPE</p>
                            <h2>Start with a property and a set of values.</h2>
                        </div>
                        <p>
                            Every utility group needs <code>property</code> and <code>values</code>.
                            A list or map of values controls the generated suffixes and the CSS
                            declarations behind them.
                        </p>
                    </div>
                    <div className={styles.exampleGrid}>
                        <article className={styles.exampleCard}>
                            <span>INPUT / SASS CONFIG</span>
                            <div className={styles.mapSnippet}>
                                <b>$utilities</b>
                                <span>property: opacity</span>
                                <span>values: 0, 25, 50, 75, 100</span>
                            </div>
                            <small>Describe the property and values once.</small>
                        </article>
                        <article className={styles.exampleCard}>
                            <span>OUTPUT / CSS CLASSES</span>
                            <div className={styles.classList}>
                                <code>.opacity-0</code>
                                <code>.opacity-25</code>
                                <code>.opacity-50</code>
                                <code>.opacity-75</code>
                                <code>.opacity-100</code>
                            </div>
                            <small>The Sass API generates a class for each configured value.</small>
                        </article>
                    </div>
                    <CodeBlock label="A small opacity utility map">{opacityMapCode}</CodeBlock>
                    <CodeBlock label="The generated CSS family">{outputCode}</CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Values may be a list or a Sass map. A map is useful when you want a
                            readable suffix such as <code>25</code> to point to a CSS value such as{" "}
                            <code>.25</code>.
                        </p>
                    </div>
                </section>

                <section className={styles.optionsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / NAMING AND OPTIONS</p>
                            <h2>Use options to control the utility family.</h2>
                        </div>
                        <p>
                            Optional map keys control generated class prefixes, CSS variables, local
                            variables, pseudo-class states, responsive variants, print variants, and
                            right-to-left behavior.
                        </p>
                    </div>
                    <div className={styles.optionGrid}>
                        <article className={styles.optionCard}>
                            <FiDatabase aria-hidden="true" />
                            <h3>property and values</h3>
                            <p>
                                Choose the CSS property and valid values. These required keys create
                                the actual rules.
                            </p>
                        </article>
                        <article className={styles.optionCard}>
                            <FiLayers aria-hidden="true" />
                            <h3>class</h3>
                            <p>
                                Set the generated class prefix, or use <code>null</code> when the
                                value key should become the whole class name.
                            </p>
                        </article>
                        <article className={styles.optionCard}>
                            <FiSliders aria-hidden="true" />
                            <h3>responsive and state</h3>
                            <p>
                                Generate breakpoint classes and pseudo-class forms such as hover or
                                focus.
                            </p>
                        </article>
                        <article className={styles.optionCard}>
                            <FiSettings aria-hidden="true" />
                            <h3>css-var and local-vars</h3>
                            <p>
                                Generate CSS custom properties or local variables alongside a
                                utility when a pattern calls for them.
                            </p>
                        </article>
                        <article className={styles.optionCard}>
                            <FiCheck aria-hidden="true" />
                            <h3>print and rtl</h3>
                            <p>
                                Opt into print-only versions or configure whether a utility should
                                remain in right-to-left output.
                            </p>
                        </article>
                        <article className={styles.optionCard}>
                            <FiShield aria-hidden="true" />
                            <h3>importance</h3>
                            <p>
                                Generated utilities use <code>!important</code> by default.
                                Bootstrap exposes a Sass setting to change this globally.
                            </p>
                        </article>
                    </div>
                    <CodeBlock label="Example with a custom name, state, and responsive variants">
                        {optionCode}
                    </CodeBlock>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Only enable variants you need. Responsive and state options can multiply
                            the number of generated rules, which increases your compiled CSS.
                        </p>
                    </div>
                </section>

                <section className={styles.customSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / ADD OR MODIFY UTILITIES</p>
                            <h2>Extend the map before the API emits CSS.</h2>
                        </div>
                        <p>
                            Bootstrap must load the Sass maps and utility definitions before you
                            merge a custom entry. Import the Utility API after your changes so it
                            can generate the full set.
                        </p>
                    </div>
                    <div className={styles.stepsGrid}>
                        <article>
                            <span>01</span>
                            <FiDatabase aria-hidden="true" />
                            <h3>Load Sass foundations</h3>
                            <p>
                                Import Bootstrap functions, variables, maps, mixins, and utilities
                                in the documented order.
                            </p>
                        </article>
                        <article>
                            <span>02</span>
                            <FiPlus aria-hidden="true" />
                            <h3>Merge a utility entry</h3>
                            <p>
                                Add or override a key in <code>$utilities</code> with the property,
                                values, and options you need.
                            </p>
                        </article>
                        <article>
                            <span>03</span>
                            <FiCode aria-hidden="true" />
                            <h3>Generate utility CSS</h3>
                            <p>
                                Import <code>utilities/api</code> after the map changes, then
                                compile the Sass entry file.
                            </p>
                        </article>
                    </div>
                    <CodeBlock label="Add a responsive cursor utility to the map">
                        {addUtilityCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Import order matters. If the utility API runs before your new map entry,
                            the generated CSS will not include that custom utility.
                        </p>
                    </div>
                </section>

                <section className={styles.workflowSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / A SAFE CUSTOMIZATION WORKFLOW</p>
                            <h2>Change one utility, then inspect the compiled result.</h2>
                        </div>
                        <p>
                            Small, testable changes make Sass customization easier to debug and keep
                            the class API predictable for the rest of your team.
                        </p>
                    </div>
                    <div className={styles.workflowGrid}>
                        <div className={styles.workflowList}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Find the existing utility definition</b>
                                    <small>
                                        Reuse Bootstrap's convention instead of inventing a parallel
                                        naming system.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Pick a narrow set of values</b>
                                    <small>
                                        Generate only options the interface genuinely needs.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Choose variants intentionally</b>
                                    <small>
                                        Responsive, state, and print variants create additional CSS.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Compile your Sass entry point</b>
                                    <small>
                                        Configuration changes matter only after the build emits
                                        updated CSS.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Inspect the output and use the classes</b>
                                    <small>
                                        Confirm the expected selectors exist and test their cascade
                                        in the page.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <aside className={styles.workflowNote}>
                            <FiShield aria-hidden="true" />
                            <b>Keep the utility API maintainable.</b>
                            <p>
                                Prefer a few consistent utility families over many one-off classes.
                                Document custom names so other developers know which Sass map
                                produces them.
                            </p>
                        </aside>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your Utility API understanding.</h2>
                        </div>
                        <p>Try to explain the map option before opening its answer.</p>
                    </div>
                    <div className={styles.exerciseList}>
                        {exercises.map((exercise, index) => (
                            <details className={styles.exercise} key={exercise.question}>
                                <summary>
                                    <span className={styles.exerciseIndex}>
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <span>{exercise.question}</span>
                                    <FiArrowDown aria-hidden="true" />
                                </summary>
                                <p>{exercise.answer}</p>
                            </details>
                        ))}
                    </div>
                </section>

                <section className={styles.challengeSection}>
                    <div className={styles.challengeIntro}>
                        <span className={styles.challengeIcon}>
                            <FiSliders aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Create a small responsive cursor utility.</h2>
                        <p>
                            Add three cursor values to the utility map, make them responsive, and
                            show how you would compile and verify the generated CSS.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE SOLUTION</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <ol>
                            <li>
                                Start with Bootstrap's Sass entry point and import the documented
                                prerequisites in order.
                            </li>
                            <li>
                                Merge a <code>cursor</code> entry into <code>$utilities</code> with{" "}
                                <code>property: cursor</code>.
                            </li>
                            <li>
                                Set values such as <code>auto: auto</code>,{" "}
                                <code>pointer: pointer</code>, and <code>grab: grab</code>.
                            </li>
                            <li>
                                Set <code>responsive: true</code> if each value should have
                                breakpoint variants.
                            </li>
                            <li>
                                Import the Utility API after merging the new entry, then run the
                                project's Sass build.
                            </li>
                            <li>
                                Inspect the output CSS for base and breakpoint classes and test them
                                on representative elements.
                            </li>
                        </ol>
                        <p>
                            For example, a generated class can set the cursor to pointer; use it on
                            an element that is actually interactive.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Configure the Sass map, compile, then use generated classes.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> Define required <code>property</code> and{" "}
                            <code>values</code>.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Use <code>class</code> to control
                            generated class names.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Enable responsive, state, print, or
                            CSS-variable output where useful.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Add or modify entries before importing
                            the Utility API.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Compile Sass and inspect the CSS before
                            using new classes.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Utility topic navigation">
                    <NavLink to="/utilities">
                        <span>
                            <small>UTILITIES OVERVIEW</small>
                            <b>
                                <FiArrowLeft aria-hidden="true" /> Utilities
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/utilities/background">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Background <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default UtilityApiPage;
