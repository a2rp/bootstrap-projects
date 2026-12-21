import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiEye,
    FiInfo,
    FiLayers,
    FiPrinter,
    FiSliders,
    FiSmartphone,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const breakpoints = [
    { label: "XS · 375px", key: "xs", width: 375 },
    { label: "SM · 576px", key: "sm", width: 576 },
    { label: "MD · 768px", key: "md", width: 768 },
    { label: "LG · 992px", key: "lg", width: 992 },
    { label: "XL · 1200px", key: "xl", width: 1200 },
    { label: "XXL · 1400px", key: "xxl", width: 1400 },
];

const displayValues = ["block", "inline", "inline-block", "flex", "grid", "none"];

const exercises = [
    {
        question: "What does d-none do?",
        answer: "It sets display: none at every screen size by default. An element with display: none is not visible and is removed from the layout.",
    },
    {
        question:
            "How can you hide an element below the md breakpoint and show it at md and larger?",
        answer: "Combine d-none with d-md-block. The base class hides the element, and d-md-block sets display: block at the md breakpoint and larger.",
    },
    {
        question: "What does d-lg-none mean?",
        answer: "It hides an element at the lg breakpoint and every wider breakpoint. It does not hide the element at xs, sm, or md sizes.",
    },
    {
        question: "How do responsive display classes choose their breakpoint?",
        answer: "The breakpoint classes use min-width media queries. For example, d-md-flex applies from the md width upward, including lg, xl, and xxl.",
    },
    {
        question: "How do you hide an element only when printing?",
        answer: "Use d-print-none. For example, a screen-only toolbar can use d-print-none so it does not appear on printed pages.",
    },
    {
        question: "Does display: none make content accessible to screen readers?",
        answer: "Generally, no. Content hidden with display: none is removed from the accessibility tree as well as the visual layout. Do not use it for instructions that must remain available to assistive technology.",
    },
];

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

const DisplayPage = () => {
    const [display, setDisplay] = useState("grid");
    const [breakpoint, setBreakpoint] = useState("md");
    const [visibility, setVisibility] = useState("from-md");
    const [printPreview, setPrintPreview] = useState(false);
    const currentBreakpoint = breakpoints.find((item) => item.key === breakpoint) ?? breakpoints[2];
    const isVisible =
        visibility === "always" ||
        (visibility === "from-md" && currentBreakpoint.width >= 768) ||
        (visibility === "until-md" && currentBreakpoint.width < 768) ||
        (visibility === "from-lg" && currentBreakpoint.width >= 992);
    const responsiveClasses =
        visibility === "always"
            ? `d-${display}`
            : visibility === "from-md"
              ? `d-none d-md-${display}`
              : visibility === "until-md"
                ? `d-${display} d-md-none`
                : `d-none d-lg-${display}`;
    const sampleDisplayClass = {
        block: styles.sampleBlock,
        inline: styles.sampleInline,
        "inline-block": styles.sampleInlineBlock,
        flex: styles.sampleFlex,
        grid: styles.sampleGrid,
        none: styles.sampleNone,
    }[display];

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/utilities">Utilities</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Display</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> UTILITIES / DISPLAY
                        </p>
                        <h1>Show the right thing at the right size.</h1>
                        <p className={styles.heroText}>
                            Bootstrap display utilities change how an element participates in
                            layout. Combine values such as block, flex, grid, or none with
                            responsive breakpoints to adapt a page from small screens to wide
                            screens, or control what appears in print.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#display-playground">
                                Try the display builder <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/utilities/display/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official Bootstrap guide <FiArrowRight aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div className={styles.heroVisual} aria-label="Responsive display preview">
                        <div className={styles.visualTop}>
                            <span>
                                <i /> DISPLAY / BREAKPOINT / PRINT
                            </span>
                            <FiSmartphone aria-hidden="true" />
                        </div>
                        <div className={styles.heroCards}>
                            <div>
                                <small>SMALL SCREEN</small>
                                <b>One clear column</b>
                            </div>
                            <div>
                                <small>LARGE SCREEN</small>
                                <b>More room to arrange</b>
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>RESPONSIVE VISIBILITY</span>
                            <b>One interface, many layouts</b>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Display controls whether and how an element appears.</h2>
                    </div>
                    <p className={styles.introText}>
                        A display utility sets the CSS display property. Use it to make an element
                        block-level, inline, a flex or grid container, or hidden. Add a breakpoint
                        name when the behavior should change at a particular viewport width. These
                        classes compose, so a default rule and a later breakpoint can work together.
                    </p>
                </section>

                <section className={styles.playgroundSection} id="display-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INTERACTIVE DISPLAY BUILDER</p>
                            <h2>Choose a display value and screen width.</h2>
                        </div>
                        <p>
                            Set a layout value, choose a responsive rule, and switch the simulated
                            viewport. The class string and sample update together so you can see how
                            the pieces fit.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controls}>
                            <div className={styles.controlHeading}>
                                <FiSliders aria-hidden="true" />
                                <b>Display controls</b>
                                <span>LIVE</span>
                            </div>
                            <label className={styles.selectControl}>
                                <span>Display value</span>
                                <select
                                    value={display}
                                    onChange={(event) => setDisplay(event.target.value)}
                                >
                                    {displayValues.map((item) => (
                                        <option value={item} key={item}>
                                            {item}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <label className={styles.selectControl}>
                                <span>Responsive behavior</span>
                                <select
                                    value={visibility}
                                    onChange={(event) => setVisibility(event.target.value)}
                                >
                                    <option value="always">Always show</option>
                                    <option value="from-md">Hide until md</option>
                                    <option value="until-md">Show below md only</option>
                                    <option value="from-lg">Hide until lg</option>
                                </select>
                            </label>
                            <label className={styles.selectControl}>
                                <span>Simulated viewport</span>
                                <select
                                    value={breakpoint}
                                    onChange={(event) => setBreakpoint(event.target.value)}
                                >
                                    {breakpoints.map((item) => (
                                        <option value={item.key} key={item.key}>
                                            {item.label}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <label className={styles.toggleControl}>
                                <input
                                    type="checkbox"
                                    checked={printPreview}
                                    onChange={(event) => setPrintPreview(event.target.checked)}
                                />
                                <span>
                                    <b>Simulate printing</b>
                                    <small>
                                        Compare screen visibility with print-only behavior.
                                    </small>
                                </span>
                            </label>
                        </div>
                        <div className={styles.previewColumn}>
                            <div className={styles.previewHeader}>
                                <span>
                                    <FiEye aria-hidden="true" /> RESPONSIVE PREVIEW
                                </span>
                                <span>{currentBreakpoint.label}</span>
                            </div>
                            <div
                                className={`${styles.previewSurface} ${printPreview ? styles.printSurface : ""}`}
                            >
                                <div className={styles.previewMeta}>
                                    <span>{printPreview ? "PRINT VIEW" : "SCREEN VIEW"}</span>
                                    <span>{currentBreakpoint.width}px viewport</span>
                                </div>
                                <div
                                    className={`${styles.sampleArea} ${!isVisible || printPreview ? styles.sampleHidden : ""} ${sampleDisplayClass}`}
                                >
                                    <div className={styles.sampleCard}>
                                        <b>Workspace</b>
                                        <span>Overview and recent activity</span>
                                    </div>
                                    <div className={styles.sampleCard}>
                                        <b>Projects</b>
                                        <span>Three items need review</span>
                                    </div>
                                    <div className={styles.sampleCard}>
                                        <b>Account</b>
                                        <span>Profile settings are current</span>
                                    </div>
                                </div>
                                <div className={styles.previewFoot}>
                                    <span>CLASS COMBINATION</span>
                                    <b>{printPreview ? "d-print-none" : responsiveClasses}</b>
                                </div>
                            </div>
                            <div className={styles.previewCaption}>
                                <FiInfo aria-hidden="true" /> This is a visual teaching model. In an
                                actual project, Bootstrap's breakpoint media queries determine the
                                result at the browser's viewport width.
                            </div>
                        </div>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            When using a display value for a container, its layout behavior changes
                            too: d-flex makes its children flex items, while d-grid makes them grid
                            items. Choose the value based on the relationship between the children.
                        </p>
                    </div>
                </section>

                <section className={styles.valuesSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / COMMON DISPLAY VALUES</p>
                            <h2>Pick the layout behavior the element needs.</h2>
                        </div>
                        <p>
                            Bootstrap provides a practical subset of display values. A display
                            utility can change the element's own box and, for flex or grid, how its
                            direct children are laid out.
                        </p>
                    </div>
                    <div className={styles.valueGrid}>
                        <article>
                            <span className={styles.valueIcon}>
                                <FiLayers aria-hidden="true" />
                            </span>
                            <b>block</b>
                            <p>
                                Starts on a new line and normally fills the available inline space.
                            </p>
                            <code>d-block</code>
                        </article>
                        <article>
                            <span className={styles.valueIcon}>
                                <FiArrowRight aria-hidden="true" />
                            </span>
                            <b>inline</b>
                            <p>
                                Flows with surrounding text. Width and height do not work like they
                                do on block boxes.
                            </p>
                            <code>d-inline</code>
                        </article>
                        <article>
                            <span className={styles.valueIcon}>
                                <FiLayers aria-hidden="true" />
                            </span>
                            <b>inline-block</b>
                            <p>
                                Flows inline, while allowing width and height to be set on the
                                element.
                            </p>
                            <code>d-inline-block</code>
                        </article>
                        <article>
                            <span className={styles.valueIcon}>
                                <FiLayers aria-hidden="true" />
                            </span>
                            <b>flex</b>
                            <p>
                                Creates a flex container for arranging its direct children along an
                                axis.
                            </p>
                            <code>d-flex</code>
                        </article>
                        <article>
                            <span className={styles.valueIcon}>
                                <FiLayers aria-hidden="true" />
                            </span>
                            <b>grid</b>
                            <p>
                                Creates a grid container for arranging children into rows and
                                columns.
                            </p>
                            <code>d-grid</code>
                        </article>
                        <article>
                            <span className={styles.valueIcon}>
                                <FiEye aria-hidden="true" />
                            </span>
                            <b>none</b>
                            <p>
                                Removes the element from visual layout and the accessibility tree.
                            </p>
                            <code>d-none</code>
                        </article>
                    </div>
                    <CodeBlock label="Examples of display classes">
                        {
                            '<span class="d-block">This span starts on a new line.</span>\n<div class="d-flex gap-3">Flex items are arranged together.</div>\n<div class="d-grid gap-2">Grid items use a grid container.</div>'
                        }
                    </CodeBlock>
                </section>

                <section className={styles.responsiveSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / RESPONSIVE NOTATION</p>
                            <h2>Use a breakpoint prefix for a change that starts at a width.</h2>
                        </div>
                        <p>
                            Unprefixed classes apply at all sizes. Add sm, md, lg, xl, or xxl after
                            d- to apply a display value from that minimum width upward.
                        </p>
                    </div>
                    <div className={styles.breakpointTable}>
                        <div className={styles.tableHead}>
                            <span>CLASS</span>
                            <span>STARTS AT</span>
                            <span>BEHAVIOR</span>
                        </div>
                        {breakpoints.map((item) => (
                            <div className={styles.tableRow} key={item.key}>
                                <code>
                                    {item.key === "xs"
                                        ? `d-${display}`
                                        : `d-${item.key}-${display}`}
                                </code>
                                <b>
                                    {item.key === "xs" ? "All widths" : `${item.width}px and wider`}
                                </b>
                                <span>
                                    {item.key === "xs"
                                        ? "No breakpoint media query"
                                        : `Applies at ${item.key} and larger sizes`}
                                </span>
                            </div>
                        ))}
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Responsive utilities use minimum-width breakpoints. For example,
                            d-lg-none hides at lg and every larger breakpoint, while remaining
                            visible below lg unless another class changes it.
                        </p>
                    </div>
                </section>

                <section className={styles.patternSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / SHOW AND HIDE PATTERNS</p>
                            <h2>Combine display classes to describe a size range.</h2>
                        </div>
                        <p>
                            Responsive classes can be combined on one element. The base class
                            handles the smallest sizes, and breakpoint classes override it as the
                            viewport grows.
                        </p>
                    </div>
                    <div className={styles.patternGrid}>
                        <article>
                            <span>HIDE ON SMALL, SHOW FROM MD</span>
                            <code>d-none d-md-block</code>
                            <p>
                                Hidden below 768px, then displayed as block at md and wider sizes.
                            </p>
                        </article>
                        <article>
                            <span>SHOW BELOW MD ONLY</span>
                            <code>d-block d-md-none</code>
                            <p>Visible below 768px, then hidden from md upward.</p>
                        </article>
                        <article>
                            <span>HIDE AT LG AND WIDER</span>
                            <code>d-lg-none</code>
                            <p>Visible below 992px, then hidden starting at lg.</p>
                        </article>
                        <article>
                            <span>FLEX ONLY FROM LG</span>
                            <code>d-none d-lg-flex</code>
                            <p>Hidden on smaller screens and displayed as flex from lg upward.</p>
                        </article>
                    </div>
                    <CodeBlock label="A responsive toolbar with a compact alternative">
                        {
                            '<div class="d-none d-md-flex gap-2">\n  <button type="button">Full toolbar</button>\n  <button type="button">Export</button>\n</div>\n<button class="d-md-none" type="button">Open actions</button>'
                        }
                    </CodeBlock>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Avoid maintaining duplicate versions of the same content just to change
                            its layout. Prefer responsive layout utilities, and make sure hidden
                            content is not required to understand or complete a task.
                        </p>
                    </div>
                </section>

                <section className={styles.printSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / DISPLAY WHEN PRINTING</p>
                            <h2>Prepare a page for paper or a saved PDF.</h2>
                        </div>
                        <p>
                            Print display classes use the d-print-* pattern. Combine them with
                            screen display classes when content should appear in only one medium.
                        </p>
                    </div>
                    <div className={styles.printDemo}>
                        <div className={styles.screenOnly}>
                            <FiSmartphone aria-hidden="true" />
                            <span>
                                <b>Screen-only toolbar</b>
                                <small>Use d-print-none to leave this out of print.</small>
                            </span>
                        </div>
                        <div className={styles.printOnly}>
                            <FiPrinter aria-hidden="true" />
                            <span>
                                <b>Print-only note</b>
                                <small>Use d-none d-print-block to show this when printing.</small>
                            </span>
                        </div>
                    </div>
                    <CodeBlock label="Combine screen and print display classes">
                        {
                            '<nav class="d-print-none">Screen navigation</nav>\n<div class="d-none d-print-block">Printed report heading</div>\n<section class="d-none d-lg-block d-print-block">\n  Visible on wide screens and in print\n</section>'
                        }
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiPrinter aria-hidden="true" />
                        <p>
                            Use the browser's print preview to check page breaks, links, colors, and
                            whether important information remains available on paper or in the
                            generated PDF.
                        </p>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>
                                06 / ACCESSIBILITY AND RESPONSIVE DESIGN
                            </p>
                            <h2>Hide only what people do not need in that context.</h2>
                        </div>
                        <p>
                            Display utilities affect visibility, layout, and the accessibility tree.
                            Make sure responsive hiding does not remove essential information or
                            leave controls unreachable.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Keep essential content available</b>
                                    <small>
                                        Do not hide instructions or status needed to finish a task.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Remember d-none also hides from assistive technology</b>
                                    <small>
                                        Use a visually-hidden helper when text should stay available
                                        to screen readers.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Test real viewport sizes</b>
                                    <small>
                                        Check the breakpoint boundaries and the sizes between them.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Keep responsive controls operable</b>
                                    <small>
                                        At each size, confirm visible controls have a sensible
                                        keyboard order.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Preview printed pages</b>
                                    <small>
                                        Check that a PDF or printout contains the information
                                        readers need.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <aside className={styles.accessNote}>
                            <FiEye aria-hidden="true" />
                            <b>Visible and available are different requirements.</b>
                            <p>
                                Choose d-none only when removing content from both the screen and
                                assistive technology is appropriate. Use the visually-hidden helper
                                for screen-reader-only text.
                            </p>
                        </aside>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your display utility knowledge.</h2>
                        </div>
                        <p>Try to answer each one before expanding the explanation.</p>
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
                            <FiLayers aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Make a responsive action area.</h2>
                        <p>
                            On phones, show one compact action button. From md upward, hide that
                            button and show a flex row with the full set of actions. Keep every
                            action available at each size.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE SOLUTION</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <CodeBlock label="Responsive actions">
                            {
                                '<button class="d-md-none" type="button">More actions</button>\n<div class="d-none d-md-flex gap-2">\n  <button type="button">Save</button>\n  <button type="button">Share</button>\n  <button type="button">Print</button>\n</div>'
                            }
                        </CodeBlock>
                        <p>
                            In a real app, wire the compact button to reveal or open the same
                            actions. Do not make an action available only in the layout where it is
                            hidden.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Use display utilities to shape visibility and layout.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>
                                Use <code>d-{"{value}"}</code> for a display value at all sizes.
                            </span>
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>
                                Use{" "}
                                <code>
                                    d-{"{breakpoint}"}-{"{value}"}
                                </code>{" "}
                                to change display from a minimum width upward.
                            </span>
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>
                                Combine base and breakpoint classes to show or hide content at a
                                size range.
                            </span>
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>
                                Use <code>d-print-*</code> utilities to control printed output.
                            </span>
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>
                                Check that hidden content is not essential to visual or
                                assistive-technology users.
                            </span>
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Utilities topic navigation">
                    <NavLink to="/utilities/colors">
                        <span>
                            <small>
                                <FiArrowLeft aria-hidden="true" /> PREVIOUS TOPIC
                            </small>
                            <b>Colors</b>
                        </span>
                        <FiArrowLeft aria-hidden="true" />
                    </NavLink>
                    <NavLink to="/utilities/flex">
                        <span>
                            <small>
                                NEXT TOPIC <FiArrowRight aria-hidden="true" />
                            </small>
                            <b>Flex</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default DisplayPage;
