import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiColumns,
    FiInfo,
    FiMove,
    FiShield,
    FiSliders,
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

const exercises = [
    {
        question: "Which classes float an element toward the start, end, or nowhere?",
        answer: "Use float-start, float-end, or float-none. They set the CSS float property for the current viewport size.",
    },
    {
        question: "How do you float an image to the end from the md breakpoint upward?",
        answer: "Use float-md-end. Bootstrap's responsive float utilities apply at the named minimum breakpoint and wider sizes.",
    },
    {
        question: "Can float utilities position children inside a flex container?",
        answer: "No. Float has no effect on flex items. Use flexbox alignment or spacing utilities for children of a flex container.",
    },
    {
        question: "Why can the next section appear beside a floated image?",
        answer: "A float is taken out of normal block flow in a way that lets following inline content wrap beside it. A parent may not naturally grow to enclose its floated child, so clear the float or establish a new block formatting context.",
    },
    {
        question: "What does the clearfix helper do?",
        answer: "clearfix makes a parent contain its floated children by adding a clearing pseudo-element. Put clearfix on the parent that should wrap around the float.",
    },
    {
        question: "Should float be your first choice for a two-column application layout?",
        answer: "Usually no. Flexbox or CSS Grid are designed for layout and alignment. Floats are most useful when text should flow around a small image or similar content.",
    },
    {
        question: "What is the difference between float-end and float-right?",
        answer: "Bootstrap uses float-start and float-end to express logical direction. Those names are more adaptable to right-to-left layouts than hard-coded left and right terms.",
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

const FloatPage = () => {
    const [floatSide, setFloatSide] = useState("end");
    const [responsive, setResponsive] = useState(true);
    const [breakpoint, setBreakpoint] = useState("md");
    const currentBreakpoint = breakpoints.find((item) => item.key === breakpoint) ?? breakpoints[2];
    const isActive = !responsive || currentBreakpoint.width >= 768;
    const resolvedSide = isActive ? floatSide : "none";
    const className =
        floatSide === "none"
            ? "float-none"
            : responsive
              ? `float-none float-md-${floatSide}`
              : `float-${floatSide}`;
    const sideClass =
        resolvedSide === "start"
            ? styles.floatStart
            : resolvedSide === "end"
              ? styles.floatEnd
              : styles.floatNone;

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/utilities">Utilities</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Float</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiMove aria-hidden="true" /> UTILITIES / FLOAT
                        </p>
                        <h1>Let text flow around a small element.</h1>
                        <p className={styles.heroText}>
                            Bootstrap float utilities move an element toward the start or end of its
                            containing block, allowing nearby text to wrap around it. Use floats for
                            text-wrapping patterns, then choose flexbox or grid for most component
                            and page layouts.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#float-playground">
                                Try the float preview <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/utilities/float/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official Bootstrap guide <FiArrowRight aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Text flowing around floated content"
                    >
                        <div className={styles.visualTop}>
                            <span>
                                <i /> FLOAT / FLOW / CLEAR
                            </span>
                            <FiColumns aria-hidden="true" />
                        </div>
                        <div className={styles.heroArticle}>
                            <div className={styles.heroImage}>IMAGE</div>
                            <b>A note beside an image</b>
                            <p>Text can continue beside the floated content and flow beneath it.</p>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>TEXT WRAPPING PATTERN</span>
                            <b>Not a grid system</b>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>A float changes how nearby text flows.</h2>
                    </div>
                    <p className={styles.introText}>
                        A float moves an element to one side of its containing block. Inline
                        content, including text, can flow around it. Bootstrap provides float-start,
                        float-end, and float-none, plus responsive versions. Floats do not work on
                        flex items, and they are usually not the right tool for building modern
                        multi-column layouts.
                    </p>
                </section>

                <section className={styles.playgroundSection} id="float-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INTERACTIVE FLOAT PREVIEW</p>
                            <h2>Move the image and change the viewport.</h2>
                        </div>
                        <p>
                            Choose the float side, then switch the simulated size. When responsive
                            mode is on, the element stays un-floated below md and takes the selected
                            side from md upward.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controls}>
                            <div className={styles.controlHeading}>
                                <FiSliders aria-hidden="true" />
                                <b>Float controls</b>
                                <span>LIVE</span>
                            </div>
                            <label className={styles.selectControl}>
                                <span>Float direction</span>
                                <select
                                    value={floatSide}
                                    onChange={(event) => setFloatSide(event.target.value)}
                                >
                                    <option value="start">Start</option>
                                    <option value="end">End</option>
                                    <option value="none">None</option>
                                </select>
                            </label>
                            <label className={styles.toggleControl}>
                                <input
                                    type="checkbox"
                                    checked={responsive}
                                    onChange={(event) => setResponsive(event.target.checked)}
                                />
                                <span>
                                    <b>Use responsive utility</b>
                                    <small>Float only at md and wider when enabled.</small>
                                </span>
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
                            <div className={styles.controlTip}>
                                <FiInfo aria-hidden="true" />
                                <span>
                                    Start and end are logical directions. Their physical side
                                    follows the page writing direction and Bootstrap's direction
                                    setup.
                                </span>
                            </div>
                        </div>
                        <div className={styles.previewColumn}>
                            <div className={styles.previewHeader}>
                                <span>TEXT FLOW DEMO</span>
                                <span>{currentBreakpoint.label}</span>
                            </div>
                            <div className={styles.previewSurface}>
                                <div className={styles.previewMeta}>
                                    <span>{currentBreakpoint.width}px VIEWPORT</span>
                                    <span>
                                        {resolvedSide === "none"
                                            ? "NO FLOAT"
                                            : `FLOAT-${resolvedSide.toUpperCase()}`}
                                    </span>
                                </div>
                                <div className={styles.floatStage}>
                                    <div className={`${styles.floatObject} ${sideClass}`}>
                                        <FiColumns aria-hidden="true" />
                                        <small>IMAGE</small>
                                    </div>
                                    <p>
                                        Curabitur blandit tempus porttitor. Integer posuere erat a
                                        ante venenatis dapibus posuere velit aliquet. This paragraph
                                        represents content that can flow beside a small floated
                                        image, then continue below it when the line reaches the
                                        image's lower edge. Keep the image and the text close enough
                                        to make their relationship clear.
                                    </p>
                                    <p className={styles.stageExtra}>
                                        A second paragraph begins after the wrapping text. The float
                                        still affects nearby inline content until the parent clears
                                        it or the float ends.
                                    </p>
                                </div>
                                <div className={styles.previewFoot}>
                                    <span>UTILITY CLASS</span>
                                    <code>{className}</code>
                                </div>
                            </div>
                            <div className={styles.previewCaption}>
                                <FiInfo aria-hidden="true" /> This is a teaching simulation of LTR
                                text flow. The official utility's responsive rule is generated at
                                the chosen Bootstrap breakpoint.
                            </div>
                        </div>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Bootstrap's responsive float classes use minimum-width breakpoints. For
                            example, float-md-end applies at md and wider. At smaller widths,
                            another class such as float-none can define the base behavior.
                        </p>
                    </div>
                </section>

                <section className={styles.basicsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / START, END, AND NONE</p>
                            <h2>Choose a side or turn floating off.</h2>
                        </div>
                        <p>
                            The three core values map to the CSS float property. Use start and end
                            for logical direction, and none to reset a float at a size where normal
                            flow is preferred.
                        </p>
                    </div>
                    <div className={styles.sideGrid}>
                        <article>
                            <span>FLOAT TO START</span>
                            <div className={styles.sideDemo}>
                                <div className={styles.floatStartBox}>START</div>
                                <p>Nearby text wraps around the floated box and continues below.</p>
                            </div>
                            <code>float-start</code>
                        </article>
                        <article>
                            <span>FLOAT TO END</span>
                            <div className={styles.sideDemo}>
                                <div className={styles.floatEndBox}>END</div>
                                <p>Nearby text wraps around the floated box and continues below.</p>
                            </div>
                            <code>float-end</code>
                        </article>
                        <article>
                            <span>NO FLOAT</span>
                            <div className={styles.sideDemo}>
                                <div className={styles.floatNoneBox}>NONE</div>
                                <p>The box stays in normal flow and text begins after it.</p>
                            </div>
                            <code>float-none</code>
                        </article>
                    </div>
                    <CodeBlock label="Apply the basic float utilities">
                        {
                            '<div class="clearfix">\n  <img class="float-start me-3 mb-2" src="thumbnail.jpg"\n       alt="A small preview of the article topic">\n  <p>Text flows beside the image and continues below it.</p>\n</div>'
                        }
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            In Bootstrap's LTR stylesheet, start corresponds to the left and end to
                            the right. When using RTL support, test the direction behavior with your
                            actual Bootstrap build and page dir setting.
                        </p>
                    </div>
                </section>

                <section className={styles.responsiveSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / RESPONSIVE FLOATS</p>
                            <h2>Change the float behavior at a breakpoint.</h2>
                        </div>
                        <p>
                            Append a breakpoint name to float-start, float-end, or float-none. The
                            class applies from that minimum width and above, so combine it with a
                            base float when you need a different small-screen behavior.
                        </p>
                    </div>
                    <div className={styles.responsiveExamples}>
                        <article>
                            <span>FLOAT AFTER MD</span>
                            <code>float-none float-md-end</code>
                            <p>No float below md. Float to the end at md and wider.</p>
                        </article>
                        <article>
                            <span>FLOAT AFTER LG</span>
                            <code>float-none float-lg-start</code>
                            <p>
                                Keep normal flow on small and medium screens; float from lg upward.
                            </p>
                        </article>
                        <article>
                            <span>RESET AT MD</span>
                            <code>float-end float-md-none</code>
                            <p>Float at smaller widths, then return to normal flow from md.</p>
                        </article>
                    </div>
                    <div className={styles.breakpointList}>
                        {breakpoints.slice(1).map((item) => (
                            <div key={item.key}>
                                <b>{item.key.toUpperCase()}</b>
                                <span>{item.width}px and wider</span>
                                <code>float-{item.key}-end</code>
                            </div>
                        ))}
                    </div>
                    <CodeBlock label="A responsive image wrapping pattern">
                        {
                            '<article class="clearfix">\n  <img class="float-none float-md-end ms-md-3 mb-3"\n       src="map-preview.jpg" alt="Map showing the route overview">\n  <h2>Plan a flexible route</h2>\n  <p>At small sizes, the image uses normal flow. From md upward,\n     text wraps around the image at the end of the article.</p>\n</article>'
                        }
                    </CodeBlock>
                </section>

                <section className={styles.clearSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / CLEAR THE FLOAT</p>
                            <h2>Contain floated children in their parent.</h2>
                        </div>
                        <p>
                            A floated child may not contribute to the height of its parent in the
                            way beginners expect. Bootstrap's clearfix helper adds a clearing
                            pseudo-element so the parent encloses its floated content.
                        </p>
                    </div>
                    <div className={styles.clearCompare}>
                        <article>
                            <span>WITHOUT A CLEARING PARENT</span>
                            <div className={styles.uncleared}>
                                <div className={styles.floatSample}>FLOAT</div>
                                <p>The parent border can end before the floated item does.</p>
                            </div>
                            <code>parent only</code>
                        </article>
                        <article>
                            <span>WITH A CONTAINING PARENT</span>
                            <div className={styles.cleared}>
                                <div className={styles.floatSample}>FLOAT</div>
                                <p>The parent contains the float and following text.</p>
                            </div>
                            <code>clearfix · flow-root</code>
                        </article>
                    </div>
                    <CodeBlock label="Use clearfix on the containing element">
                        {
                            '<div class="clearfix">\n  <img class="float-end" src="avatar.jpg" alt="Profile portrait">\n  <p>This parent wraps its floated child.</p>\n</div>'
                        }
                    </CodeBlock>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Clearfix is specifically for floats. Flexbox and grid containers do not
                            need clearfix to contain their children. If you control custom CSS, a
                            new block formatting context such as display: flow-root is another
                            option.
                        </p>
                    </div>
                </section>

                <section className={styles.comparisonSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / FLOAT, FLEX, OR GRID?</p>
                            <h2>Choose the layout tool that matches the job.</h2>
                        </div>
                        <p>
                            Floats were designed to let text flow around content. Flexbox and grid
                            give explicit control over relationships among multiple items.
                        </p>
                    </div>
                    <div className={styles.compareGrid}>
                        <article>
                            <span>FLOAT</span>
                            <div className={styles.compareFloat}>
                                <i />
                                <p>
                                    Paragraph text flows alongside a small image and continues
                                    beneath it.
                                </p>
                            </div>
                            <b>Use for text wrapping</b>
                            <small>Example: an article thumbnail beside paragraphs.</small>
                        </article>
                        <article>
                            <span>FLEXBOX</span>
                            <div className={styles.compareFlex}>
                                <i>Photo</i>
                                <i>Text</i>
                                <i>Action</i>
                            </div>
                            <b>Use for one-dimensional layout</b>
                            <small>Example: align a row of controls or a media object.</small>
                        </article>
                        <article>
                            <span>GRID</span>
                            <div className={styles.compareGridDemo}>
                                <i>One</i>
                                <i>Two</i>
                                <i>Three</i>
                                <i>Four</i>
                            </div>
                            <b>Use for rows and columns</b>
                            <small>Example: cards arranged in a responsive matrix.</small>
                        </article>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Do not use floats as a general page layout system. For navbars, card
                            grids, forms, dashboards, and app shells, Bootstrap's flex and grid
                            utilities are usually easier to reason about.
                        </p>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>
                                06 / RESPONSIVE DESIGN AND ACCESSIBILITY
                            </p>
                            <h2>Keep the content relationship clear.</h2>
                        </div>
                        <p>
                            A float changes visual flow, but the source order stays the same. Make
                            sure text and images remain understandable when the float switches off
                            or the viewport narrows.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Use meaningful alternative text</b>
                                    <small>
                                        Describe an image when it adds information; use empty alt
                                        text for decoration.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Leave room between image and text</b>
                                    <small>
                                        Use spacing utilities so wrapped lines do not touch the
                                        image.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Test at narrow widths</b>
                                    <small>Consider resetting the float to none on phones.</small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Clear a parent when needed</b>
                                    <small>
                                        Prevent following sections from overlapping a floated child.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Keep source order sensible</b>
                                    <small>
                                        Screen readers follow document order, not float position.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <aside className={styles.accessNote}>
                            <FiShield aria-hidden="true" />
                            <b>Wrap text without breaking the reading flow.</b>
                            <p>
                                Use float only when the text should flow around the element.
                                Preserve a logical reading sequence and clear the float before
                                unrelated content begins.
                            </p>
                        </aside>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your float utility knowledge.</h2>
                        </div>
                        <p>Try each question before opening the explanation.</p>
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
                            <FiColumns aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Add a thumbnail to an article.</h2>
                        <p>
                            Create an article with a small image that sits at the end of the text on
                            wide screens, returns to normal flow on small screens, and stays
                            contained within its parent.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE SOLUTION</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <CodeBlock label="Responsive article thumbnail">
                            {
                                '<article class="clearfix">\n  <img class="float-none float-md-end ms-md-3 mb-3"\n       src="article-preview.jpg"\n       alt="A preview of the article illustration">\n  <h2>Designing for clear reading</h2>\n  <p>At small sizes, the image remains in normal flow. From md\n     upward, the paragraph wraps beside the image.</p>\n</article>'
                            }
                        </CodeBlock>
                        <p>
                            Check the image size, spacing, text flow, parent height, and reading
                            order at phone and desktop widths.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Use floats for wrapping, and clear them deliberately.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>
                                Use <code>float-start</code>, <code>float-end</code>, or{" "}
                                <code>float-none</code>.
                            </span>
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>
                                Add a breakpoint prefix such as <code>float-md-end</code> for
                                responsive behavior.
                            </span>
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>Floats affect text flow and have no effect on flex items.</span>
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>
                                Use <code>clearfix</code> on a parent when it must contain floated
                                children.
                            </span>
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>Choose flexbox or grid for component and page layouts.</span>
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Utilities topic navigation">
                    <NavLink to="/utilities/flex">
                        <span>
                            <small>
                                <FiArrowLeft aria-hidden="true" /> PREVIOUS TOPIC
                            </small>
                            <b>Flex</b>
                        </span>
                        <FiArrowLeft aria-hidden="true" />
                    </NavLink>
                    <NavLink to="/utilities/interactions">
                        <span>
                            <small>
                                NEXT TOPIC <FiArrowRight aria-hidden="true" />
                            </small>
                            <b>Interactions</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default FloatPage;
