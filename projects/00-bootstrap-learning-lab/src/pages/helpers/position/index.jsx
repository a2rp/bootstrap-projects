import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiArrowUp,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiInfo,
    FiLayers,
    FiLock,
    FiMaximize,
    FiMove,
    FiShield,
    FiSmartphone,
    FiTablet,
    FiMonitor,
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

const positionModes = [
    {
        id: "fixed-top",
        title: "Fixed top",
        helper: "fixed-top",
        icon: FiArrowDown,
        summary: "Attach a bar to the top edge of the viewport.",
    },
    {
        id: "fixed-bottom",
        title: "Fixed bottom",
        helper: "fixed-bottom",
        icon: FiArrowUp,
        summary: "Keep a control at the bottom edge of the viewport.",
    },
    {
        id: "sticky-top",
        title: "Sticky top",
        helper: "sticky-top",
        icon: FiLock,
        summary: "Scroll normally, then stick at the top after reaching it.",
    },
    {
        id: "sticky-bottom",
        title: "Sticky bottom",
        helper: "sticky-bottom",
        icon: FiMaximize,
        summary: "Scroll normally, then stick at the bottom after reaching it.",
    },
];

const fixedTopCode = [
    '<header class="fixed-top site-header">',
    "  <!-- Keep this bar attached to the viewport top -->",
    "</header>",
    "",
    '<main class="page-content">',
    "  <!-- Add top spacing so content is not covered -->",
    "</main>",
].join("\n");

const stickyCode = [
    '<nav class="navbar sticky-top">',
    "  <!-- Sticks after this point reaches the viewport top -->",
    "</nav>",
    "",
    '<div class="sticky-md-top">',
    "  <!-- Sticky from the medium breakpoint and wider -->",
    "</div>",
].join("\n");

const responsiveCode = [
    '<div class="sticky-sm-top">Sticky on small screens and wider</div>',
    '<div class="sticky-md-top">Sticky on medium screens and wider</div>',
    '<div class="sticky-lg-top">Sticky on large screens and wider</div>',
    '<div class="sticky-xl-top">Sticky on extra-large screens and wider</div>',
].join("\n");

const exercises = [
    {
        question: "How is fixed positioning different from sticky positioning?",
        answer: "A fixed element is attached to the viewport and removed from normal document flow. A sticky element starts in normal flow and sticks after it reaches its configured edge while scrolling within its scroll container.",
    },
    {
        question: "What does fixed-top do?",
        answer: "It places an element at the top edge of the viewport across the available width. Because it no longer takes up its former space in the document, nearby content may need top padding or margin.",
    },
    {
        question: "When is sticky-top a better choice than fixed-top?",
        answer: "Use sticky-top when an element should stay in its natural place until the reader scrolls to it, then remain visible near the top while its containing area allows it.",
    },
    {
        question: "What does sticky-md-top mean?",
        answer: "It applies sticky top behavior at the medium breakpoint and wider. Below that breakpoint, the element follows its normal positioning.",
    },
    {
        question: "Why might sticky-top appear not to work?",
        answer: "A sticky element is constrained by its scroll container and containing block. Ancestor overflow settings, insufficient scroll space, or missing top positioning can prevent the expected behavior.",
    },
    {
        question: "Does a larger z-index always put an element above everything?",
        answer: "No. Stacking contexts isolate their descendants. A child with a huge z-index cannot escape its parent's stacking context to appear above an element in a higher context.",
    },
    {
        question: "Should every page header use fixed-top?",
        answer: "No. Fixed headers remain on screen and can cover content, shrink the usable viewport, and require offset spacing. Use them only when persistent access is worth those tradeoffs.",
    },
    {
        question: "How should you test a sticky navigation bar?",
        answer: "Scroll through the full page and verify where it starts sticking, where it stops, whether it covers content, and how it behaves at narrow widths and inside scrollable containers.",
    },
];

const PositionPage = () => {
    const [selectedMode, setSelectedMode] = useState("sticky-top");
    const [responsiveMode, setResponsiveMode] = useState(false);
    const activeMode = positionModes.find((mode) => mode.id === selectedMode);
    const ModeIcon = activeMode.icon;
    const previewUtility =
        responsiveMode && selectedMode.startsWith("sticky")
            ? selectedMode.replace("sticky", "sticky-md")
            : activeMode.helper;

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/helpers">Helpers</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Position</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> HELPERS / POSITION
                        </p>
                        <h1>Keep the right thing in view at the right time.</h1>
                        <p className={styles.heroText}>
                            Bootstrap position helpers make common viewport behaviors quick to
                            apply. Choose fixed when an element should stay attached to the screen,
                            or sticky when it should join the viewport only after scrolling to its
                            place.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#position-playground">
                                Try the position lab <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/helpers/position/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official Bootstrap guide <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div className={styles.heroVisual}>
                        <div className={styles.visualTop}>
                            <span>
                                <i /> SCROLL BEHAVIOR
                            </span>
                            <FiMove aria-hidden="true" />
                        </div>
                        <div className={styles.heroMockup}>
                            <div className={styles.mockBar}>
                                CONTENT FLOW <span>SCROLL</span>
                            </div>
                            <div className={styles.mockCard}>
                                <i />
                                <i />
                                <i />
                            </div>
                            <div className={styles.mockSticky}>
                                <FiLock aria-hidden="true" /> STICKY NAVIGATION
                            </div>
                            <div className={styles.mockCard}>
                                <i />
                                <i />
                                <i />
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>FLOW / VIEWPORT</span>
                            <b>Choose the behavior</b>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Positioning changes what scrolling means.</h2>
                    </div>
                    <p className={styles.introText}>
                        A fixed element stays attached to the viewport even when its original place
                        is gone. A sticky element keeps its normal place first, then holds at an
                        edge when you scroll past it. Bootstrap's position helpers cover common
                        fixed and sticky top or bottom patterns.
                    </p>
                </section>

                <section className={styles.modeSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / FIXED OR STICKY?</p>
                            <h2>Pick the scroll behavior before the class.</h2>
                        </div>
                        <p>
                            Select a helper to inspect its purpose. The preview is contained inside
                            a safe sample frame, while code examples show the Bootstrap class to use
                            in a page.
                        </p>
                    </div>
                    <div className={styles.modeGrid}>
                        {positionModes.map(({ id, title, helper, icon: Icon, summary }) => (
                            <button
                                className={
                                    selectedMode === id ? styles.modeCardActive : styles.modeCard
                                }
                                key={id}
                                type="button"
                                onClick={() => setSelectedMode(id)}
                                aria-pressed={selectedMode === id}
                            >
                                <span className={styles.modeIcon}>
                                    <Icon aria-hidden="true" />
                                </span>
                                <span className={styles.modeCopy}>
                                    <b>{title}</b>
                                    <code>{helper}</code>
                                    <small>{summary}</small>
                                </span>
                                <FiArrowRight className={styles.modeArrow} aria-hidden="true" />
                            </button>
                        ))}
                    </div>
                    <div className={styles.positionPlayground} id="position-playground">
                        <div className={styles.playgroundInfo}>
                            <div className={styles.controlHeading}>
                                <FiMove aria-hidden="true" />
                                <b>Position preview</b>
                                <span>DEMO</span>
                            </div>
                            <div className={styles.activeMode}>
                                <span className={styles.activeModeIcon}>
                                    <ModeIcon aria-hidden="true" />
                                </span>
                                <div>
                                    <small>SELECTED HELPER</small>
                                    <b>{activeMode.title}</b>
                                    <code>{previewUtility}</code>
                                </div>
                            </div>
                            <p>{activeMode.summary}</p>
                            <label className={styles.responsiveToggle}>
                                <input
                                    type="checkbox"
                                    checked={responsiveMode}
                                    onChange={(event) => setResponsiveMode(event.target.checked)}
                                />
                                <span>
                                    <b>Use responsive sticky helper</b>
                                    <small>
                                        For sticky modes, preview a medium-and-up class such as
                                        sticky-md-top.
                                    </small>
                                </span>
                            </label>
                            <div className={styles.deviceLegend}>
                                <FiSmartphone aria-hidden="true" />
                                <FiTablet aria-hidden="true" />
                                <FiMonitor aria-hidden="true" />
                                <span>Responsive helpers switch at Bootstrap breakpoints.</span>
                            </div>
                        </div>
                        <div className={styles.previewColumn}>
                            <div className={styles.previewHeader}>
                                <span>SCROLLABLE SAMPLE PAGE</span>
                                <span>DEMO FRAME</span>
                            </div>
                            <div className={styles.stageViewport}>
                                <div className={styles.stageTopbar}>
                                    <span>ACME JOURNAL</span>
                                    <small>HOME&nbsp;&nbsp; STORIES&nbsp;&nbsp; ABOUT</small>
                                </div>
                                <div className={styles.stageClasses}>
                                    <span className={styles.positionMarker}>
                                        <ModeIcon aria-hidden="true" /> {previewUtility}
                                    </span>
                                    <div className={`${styles.positionStage} ${styles.demoMode}`}>
                                        <div className={styles.stageIntro}>
                                            <small>FIELD NOTES / 01</small>
                                            <b>How a page keeps its place</b>
                                            <span>
                                                Scroll within this mock page to see where sticky
                                                items can stay visible.
                                            </span>
                                        </div>
                                        {selectedMode === "sticky-top" && (
                                            <div className={styles.stickyTopSample}>
                                                <FiLock aria-hidden="true" /> STICKY TOP / SECTION
                                                TOOLS
                                            </div>
                                        )}
                                        <div className={styles.stageContent}>
                                            <i />
                                            <i />
                                            <i />
                                            <small>ARTICLE CONTENT</small>
                                            <i />
                                            <i />
                                            <i />
                                        </div>
                                        <div className={styles.stageContent}>
                                            <i />
                                            <i />
                                            <small>MORE CONTENT</small>
                                            <i />
                                            <i />
                                            <i />
                                        </div>
                                        {selectedMode === "sticky-bottom" && (
                                            <div className={styles.stickyBottomSample}>
                                                <FiLock aria-hidden="true" /> STICKY BOTTOM /
                                                RELATED TOOLS
                                            </div>
                                        )}
                                        <div className={styles.stageEnd}>
                                            <FiCheck aria-hidden="true" /> End of the sample content
                                        </div>
                                    </div>
                                    {(selectedMode === "fixed-top" ||
                                        selectedMode === "fixed-bottom") && (
                                        <div
                                            className={
                                                selectedMode === "fixed-top"
                                                    ? styles.fixedTopSample
                                                    : styles.fixedBottomSample
                                            }
                                        >
                                            <ModeIcon aria-hidden="true" /> {previewUtility} /
                                            attached to demo viewport
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className={styles.previewCaption}>
                                <FiInfo aria-hidden="true" /> Fixed behavior is safely simulated
                                inside this preview so it does not cover the learning page.
                            </div>
                        </div>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Fixed helpers leave their normal document space behind. Add enough top
                            or bottom spacing so page content and controls do not sit underneath a
                            fixed bar. Sticky helpers remain limited by their scroll container and
                            ancestors.
                        </p>
                    </div>
                </section>

                <section className={styles.examplesSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / COMMON PATTERNS</p>
                            <h2>Choose a behavior for a clear reason.</h2>
                        </div>
                        <p>
                            Fixed and sticky elements can help with navigation or persistent
                            actions. Plan for content overlap, scroll containers, and smaller
                            screens.
                        </p>
                    </div>
                    <div className={styles.patternGrid}>
                        <article className={styles.patternCard}>
                            <span>FIXED TOP</span>
                            <FiMonitor aria-hidden="true" />
                            <h3>Persistent site bar</h3>
                            <p>
                                Keep a compact global header visible on long pages. Offset the page
                                content and check that anchor targets are not covered.
                            </p>
                        </article>
                        <article className={styles.patternCard}>
                            <span>FIXED BOTTOM</span>
                            <FiSmartphone aria-hidden="true" />
                            <h3>Mobile action bar</h3>
                            <p>
                                Keep a small action available near the viewport bottom. Leave room
                                for page content and device safe areas.
                            </p>
                        </article>
                        <article className={styles.patternCard}>
                            <span>STICKY TOP</span>
                            <FiLock aria-hidden="true" />
                            <h3>Section navigation</h3>
                            <p>
                                Let a table of contents scroll normally, then keep it near the top
                                while its parent section remains in view.
                            </p>
                        </article>
                        <article className={styles.patternCard}>
                            <span>STICKY BOTTOM</span>
                            <FiTablet aria-hidden="true" />
                            <h3>Contextual footer tools</h3>
                            <p>
                                Keep a related control at the bottom edge while its containing
                                content is being read.
                            </p>
                        </article>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiShield aria-hidden="true" />
                        <p>
                            Persistent controls can obscure content, especially on short screens.
                            Keep them compact, test at zoomed text sizes, and provide enough
                            scrolling space to reach the last item.
                        </p>
                    </div>
                </section>

                <section className={styles.conceptSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / BOOTSTRAP CLASSES</p>
                            <h2>Use the helper that matches the viewport behavior.</h2>
                        </div>
                        <p>
                            Bootstrap offers fixed top and bottom helpers, sticky top and bottom
                            helpers, and responsive sticky variants for its screen-size breakpoints.
                        </p>
                    </div>
                    <div className={styles.conceptGrid}>
                        <article className={styles.conceptCard}>
                            <span>01</span>
                            <FiMaximize aria-hidden="true" />
                            <h3>Fixed</h3>
                            <p>
                                Use <code>fixed-top</code> or <code>fixed-bottom</code> to attach a
                                full-width element to the viewport.
                            </p>
                        </article>
                        <article className={styles.conceptCard}>
                            <span>02</span>
                            <FiLock aria-hidden="true" />
                            <h3>Sticky</h3>
                            <p>
                                Use <code>sticky-top</code> or <code>sticky-bottom</code> to stick
                                after normal scrolling reaches the element.
                            </p>
                        </article>
                        <article className={styles.conceptCard}>
                            <span>03</span>
                            <FiLayers aria-hidden="true" />
                            <h3>Responsive sticky</h3>
                            <p>
                                Use <code>sticky-md-top</code> when the sticky behavior should start
                                at a breakpoint.
                            </p>
                        </article>
                    </div>
                    <CodeBlock label="Fixed header and a content offset">{fixedTopCode}</CodeBlock>
                    <CodeBlock label="Sticky navigation and a responsive sticky helper">
                        {stickyCode}
                    </CodeBlock>
                    <CodeBlock label="Responsive sticky classes">{responsiveCode}</CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Bootstrap's position helper page documents fixed and sticky helpers.
                            Utilities such as absolute positioning, top and bottom offsets, and
                            z-index are separate position utilities. Combine classes only when you
                            understand how they interact.
                        </p>
                    </div>
                </section>

                <section className={styles.layerSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / LAYERS AND STACKING</p>
                            <h2>Position and z-index solve different problems.</h2>
                        </div>
                        <p>
                            Position controls where an element sits. Z-index controls which
                            positioned layer appears in front, within its stacking context.
                        </p>
                    </div>
                    <div className={styles.layerDemo}>
                        <div className={styles.layerCanvas}>
                            <span className={styles.layerBack}>BACKGROUND / 0</span>
                            <span className={styles.layerMiddle}>MENU / 10</span>
                            <span className={styles.layerFront}>DIALOG / 20</span>
                        </div>
                        <div className={styles.layerCopy}>
                            <FiLayers aria-hidden="true" />
                            <b>Think in stacking contexts</b>
                            <p>
                                A child cannot jump above a separate parent stacking context just by
                                using a huge z-index. Inspect ancestors that create stacking
                                contexts when a layer appears behind another element.
                            </p>
                            <code>position class ≠ stack order</code>
                        </div>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / LAYOUT AND ACCESSIBILITY</p>
                            <h2>Keep fixed and sticky content from getting in the way.</h2>
                        </div>
                        <p>
                            Position helpers affect the reading and interaction space. Check the
                            page when it scrolls, reflows, zooms, and is used with a keyboard.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Offset content below a fixed top bar</b>
                                    <small>
                                        Otherwise the start of the page can hide underneath it.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Leave room below fixed bottom controls</b>
                                    <small>
                                        People need to reach the final fields, links, and buttons.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Check sticky ancestors and overflow</b>
                                    <small>
                                        Sticky positioning follows its scrolling ancestor and
                                        containing block.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Keep the tab order logical</b>
                                    <small>
                                        Visual position does not change the document's keyboard
                                        order.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Test small screens and zoom</b>
                                    <small>
                                        A persistent bar can take over a large part of a short
                                        viewport.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <aside className={styles.accessNote}>
                            <FiShield aria-hidden="true" />
                            <b>Do not hide the content people came to read.</b>
                            <p>
                                A persistent element should earn its space. Keep it compact, make it
                                easy to operate, and verify that page content can scroll clear of
                                it.
                            </p>
                        </aside>
                    </div>
                    <div className={styles.compareGrid}>
                        <div>
                            <span>FIXED</span>
                            <b>Always attached to viewport edge</b>
                            <small>
                                Leaves its former flow position and may cover page content.
                            </small>
                        </div>
                        <div>
                            <span>STICKY</span>
                            <b>Normal first, attached later</b>
                            <small>
                                Sticks within the limits of its scroll container and parent.
                            </small>
                        </div>
                        <div>
                            <span>STATIC</span>
                            <b>Normal document flow</b>
                            <small>Moves with its surrounding content as the page scrolls.</small>
                        </div>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your positioning decisions.</h2>
                        </div>
                        <p>
                            Choose a helper for each case, then expand the answer to compare your
                            reasoning.
                        </p>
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
                            <FiMove aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Make a reading page with a sticky contents bar.</h2>
                        <p>
                            Add a normal page header, a section navigation bar that sticks at the
                            top as you scroll, and a small fixed help button at the bottom. Make
                            sure the content stays reachable on a phone.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE SOLUTION</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <ol>
                            <li>
                                Keep the page header in normal flow unless it truly needs to stay
                                visible at all times.
                            </li>
                            <li>
                                Apply <code>sticky-top</code> to the section navigation after its
                                natural position in the document.
                            </li>
                            <li>
                                Use <code>fixed-bottom</code> on a compact help action only if it
                                adds real value while reading.
                            </li>
                            <li>
                                Add bottom padding to the page content so the fixed help action
                                cannot cover the last section.
                            </li>
                            <li>
                                Check the sticky bar inside its parent and review ancestor overflow
                                styles if it does not stick.
                            </li>
                            <li>
                                Test the page with keyboard navigation, narrow widths, zoom, and
                                enough scroll to reach its end.
                            </li>
                        </ol>
                        <p>
                            Use a responsive helper such as <code>sticky-md-top</code> if sticky
                            navigation is not useful on narrow screens.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Pick fixed for persistence, sticky for scroll-aware placement.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> <code>fixed-top</code> and{" "}
                            <code>fixed-bottom</code> attach to the viewport.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Sticky helpers stay in flow until they
                            reach their edge.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Responsive sticky classes apply at a
                            chosen breakpoint and wider.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Offset content so fixed bars do not
                            obscure it.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Consider scroll containers, stacking
                            contexts, keyboard order, and small screens.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Helper topic navigation">
                    <NavLink to="/helpers/ratio">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowLeft aria-hidden="true" /> Ratio
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/helpers/stacks">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Stacks <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default PositionPage;
