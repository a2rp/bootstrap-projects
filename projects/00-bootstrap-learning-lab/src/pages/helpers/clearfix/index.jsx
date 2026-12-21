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
    FiMove,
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

const htmlCode = [
    '<div class="clearfix">',
    '  <button class="btn btn-primary float-start" type="button">',
    "    Previous",
    "  </button>",
    '  <button class="btn btn-secondary float-end" type="button">',
    "    Continue",
    "  </button>",
    "</div>",
].join("\n");

const cssCode = [
    ".clearfix::after {",
    "  display: block;",
    "  clear: both;",
    '  content: "";',
    "}",
].join("\n");

const modernCode = [
    ".actionRow {",
    "  display: flex;",
    "  justify-content: space-between;",
    "  align-items: center;",
    "  gap: 1rem;",
    "}",
].join("\n");

const exercises = [
    {
        question: "What problem does clearfix solve?",
        answer: "A floated child is taken out of the normal block flow. The parent can behave as if it has no child height and collapse around it. Clearfix adds generated content after the floats and clears both sides so the parent encloses them.",
    },
    {
        question: "How do you use Bootstrap's clearfix helper?",
        answer: "Add the clearfix class to the parent that contains floated children. The helper applies a generated after pseudo-element with display block, clear both, and empty content.",
    },
    {
        question: "Does clearfix remove the float from the child?",
        answer: "No. The child remains floated. Clearfix only restores the parent's ability to contain the floated content.",
    },
    {
        question: "What does clear: both do?",
        answer: "It prevents an element from sitting beside floats on either side. A generated block after the floated children clears both left and right floats, so it appears below them and contributes height to the parent.",
    },
    {
        question: "Should clearfix be used for every layout?",
        answer: "No. For a new layout, CSS Grid or Flexbox is usually clearer for arranging items into rows, columns, and gaps. Clearfix is useful when existing content still relies on floats or text needs to wrap around a floated item.",
    },
    {
        question: "Can a float still affect text after a clearfix?",
        answer: "Yes. The floated child still affects nearby inline content. The clearfix changes how the parent contains the floats; it does not change their float behavior.",
    },
    {
        question: "Why use empty generated content?",
        answer: "The pseudo-element needs to create a block after the floated children. Its empty content creates that box without adding visible text.",
    },
    {
        question: "What would happen if clear: both were removed?",
        answer: "The generated block might remain beside a float instead of moving below it. It would not reliably extend the parent below all floated children.",
    },
];

const ClearfixPage = () => {
    const [isCleared, setIsCleared] = useState(true);

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/helpers">Helpers</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Clearfix</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> HELPERS / CLEARFIX
                        </p>
                        <h1>Keep a container around the things it holds.</h1>
                        <p className={styles.heroText}>
                            Bootstrap's clearfix helper lets a parent contain floated children. See
                            why floats can make a wrapper collapse, learn the small pseudo-element
                            rule behind clearfix, and decide when Grid or Flexbox is a better fit.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#clearfix-playground">
                                See the float demo <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/helpers/clearfix/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        role="img"
                        aria-label="Illustration comparing collapsed and cleared float containers"
                    >
                        <div className={styles.visualTop}>
                            <span>
                                <i /> LAYOUT / FLOATS
                            </span>
                            <FiMove aria-hidden="true" />
                        </div>
                        <div className={styles.visualCompare}>
                            <div className={styles.visualCard}>
                                <small>WITHOUT CLEARFIX</small>
                                <div className={styles.visualFrame}>
                                    <span>FLOAT LEFT</span>
                                    <span>FLOAT RIGHT</span>
                                </div>
                                <b>Parent collapses</b>
                            </div>
                            <div className={styles.visualCard}>
                                <small>WITH CLEARFIX</small>
                                <div
                                    className={`${styles.visualFrame} ${styles.visualFrameCleared}`}
                                >
                                    <span>FLOAT LEFT</span>
                                    <span>FLOAT RIGHT</span>
                                </div>
                                <b>Parent wraps both floats</b>
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>CONTAIN / CLEAR BOTH / CONTINUE</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>A float can escape the height of its parent.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            Floats were designed to let text wrap around an item, such as an image.
                            A floated box moves to one side, and following inline content can flow
                            around it. It is removed from the normal block flow in a way that can
                            surprise the parent container.
                        </p>
                        <p>
                            If every child inside a wrapper is floated, the wrapper may have little
                            or no height of its own. A border or background on the wrapper then
                            appears to end above the floats. Clearfix adds a generated block after
                            the floated children and clears both sides, allowing the parent to
                            contain them.
                        </p>
                    </div>
                    <div className={styles.flowSteps}>
                        <span>
                            <b>Floated children move</b>
                            <small>Out of normal block flow</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>Parent misses their height</b>
                            <small>Wrapper can appear collapsed</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>Clearfix adds a clearing block</b>
                            <small>Parent wraps the float area</small>
                        </span>
                    </div>
                </section>

                <section className={styles.playgroundSection} id="clearfix-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>INTERACTIVE / FLOAT CONTAINMENT</p>
                            <h2>Toggle the clearfix and inspect the wrapper.</h2>
                        </div>
                        <p>
                            The colored buttons are floated left and right. Toggle the helper to
                            compare how the wrapper's border and background enclose them.
                        </p>
                    </div>
                    <div className={styles.demoShell}>
                        <div className={styles.demoToolbar}>
                            <span>
                                <i /> LIVE EXAMPLE / FLOAT CHILDREN
                            </span>
                            <span>{isCleared ? "CLEARFIX ON" : "CLEARFIX OFF"}</span>
                        </div>
                        <div className={styles.demoContent}>
                            <div
                                className={`${styles.floatContainer} ${isCleared ? styles.hasClearfix : ""}`}
                            >
                                <span className={styles.floatStart}>FLOAT LEFT</span>
                                <span className={styles.floatEnd}>FLOAT RIGHT</span>
                            </div>
                            <p className={styles.outsideText}>
                                This paragraph follows the wrapper. With clearfix enabled, it starts
                                after the parent's full height. With clearfix off, the collapsed
                                wrapper can let the paragraph begin beside the floated buttons.
                            </p>
                            <div className={styles.toggleRow}>
                                <button
                                    type="button"
                                    aria-pressed={isCleared}
                                    onClick={() => setIsCleared((current) => !current)}
                                >
                                    {isCleared ? "Remove clearfix" : "Add clearfix"}
                                </button>
                                <span>
                                    <FiInfo aria-hidden="true" /> Toggle to compare the parent
                                    height.
                                </span>
                            </div>
                        </div>
                        <div className={styles.demoFooter}>
                            <span>
                                <FiLayers aria-hidden="true" /> THE FLOATS STILL FLOAT
                            </span>
                            <span>ONLY THE PARENT CONTAINMENT CHANGES</span>
                        </div>
                    </div>
                    <CodeBlock label="Use the Bootstrap helper on the parent">{htmlCode}</CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Bootstrap's clearfix utility does not turn floats off. It adds a
                            clearing pseudo-element after the children so the parent can account for
                            their height.
                        </p>
                    </div>
                </section>

                <section className={styles.mechanicsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / HOW IT WORKS</p>
                            <h2>One generated block does the clearing.</h2>
                        </div>
                        <p>
                            Bootstrap's mixin creates an after pseudo-element. It is a block, clears
                            both float directions, and contains no visible text.
                        </p>
                    </div>
                    <div className={styles.mechanicsGrid}>
                        <article>
                            <span className={styles.mechanicIcon}>
                                <FiLayers aria-hidden="true" />
                            </span>
                            <b>::after</b>
                            <p>
                                Create a generated box after the parent's content and floated
                                children.
                            </p>
                            <code>content: &quot;&quot;</code>
                        </article>
                        <article>
                            <span className={styles.mechanicIcon}>
                                <FiGrid aria-hidden="true" />
                            </span>
                            <b>display: block</b>
                            <p>
                                Give the generated content a block box that can sit below the
                                floats.
                            </p>
                            <code>display: block</code>
                        </article>
                        <article>
                            <span className={styles.mechanicIcon}>
                                <FiMove aria-hidden="true" />
                            </span>
                            <b>clear: both</b>
                            <p>
                                Move the generated block below floats on either side so it
                                contributes to the wrapper height.
                            </p>
                            <code>clear: both</code>
                        </article>
                    </div>
                    <CodeBlock label="Simplified clearfix rule">{cssCode}</CodeBlock>
                </section>

                <section className={styles.usageSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / USING THE HELPER</p>
                            <h2>Add the helper to the element that owns the floats.</h2>
                        </div>
                        <p>
                            Place clearfix on the common parent around the floated items. In
                            Bootstrap 5, the class name is clearfix. Float utilities such as
                            float-start and float-end can set the children to the start or end side.
                        </p>
                    </div>
                    <div className={styles.usageGrid}>
                        <div className={styles.usageCard}>
                            <span className={styles.usageLabel}>PARENT</span>
                            <b>Contains the float children</b>
                            <small>
                                Add <code>clearfix</code> here
                            </small>
                        </div>
                        <FiArrowDown aria-hidden="true" />
                        <div className={styles.usageChildren}>
                            <span>
                                <FiMove aria-hidden="true" /> <b>float-start</b>
                            </span>
                            <span>
                                <FiMove aria-hidden="true" /> <b>float-end</b>
                            </span>
                        </div>
                    </div>
                    <div className={styles.directionCallout}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Bootstrap's float-start and float-end utilities follow the text
                            direction. This lets the logical start and end adapt for right-to-left
                            layouts.
                        </p>
                    </div>
                </section>

                <section className={styles.modernSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / CHOOSE THE RIGHT TOOL</p>
                            <h2>Use floats for wrapping, Grid or Flexbox for layout.</h2>
                        </div>
                        <p>
                            Clearfix is useful when floats are intentional, often in existing or
                            text-wrapping layouts. For a new row of controls or cards, use a layout
                            system designed to arrange items.
                        </p>
                    </div>
                    <div className={styles.compareGrid}>
                        <article className={styles.floatChoice}>
                            <span>
                                <FiMove aria-hidden="true" />
                            </span>
                            <b>Float plus clearfix</b>
                            <p>
                                Use when content should wrap around a floated item or when
                                maintaining an existing float-based layout.
                            </p>
                            <small>GOOD FOR TEXT WRAPPING</small>
                        </article>
                        <article className={styles.flexChoice}>
                            <span>
                                <FiLayers aria-hidden="true" />
                            </span>
                            <b>Flexbox</b>
                            <p>
                                Use for one-dimensional rows or columns, alignment, and space
                                between related controls.
                            </p>
                            <small>GOOD FOR TOOLBARS AND ROWS</small>
                        </article>
                        <article className={styles.gridChoice}>
                            <span>
                                <FiGrid aria-hidden="true" />
                            </span>
                            <b>CSS Grid</b>
                            <p>
                                Use when you need control over rows and columns together, such as a
                                card gallery or dashboard.
                            </p>
                            <small>GOOD FOR TWO-DIMENSIONAL LAYOUT</small>
                        </article>
                    </div>
                    <CodeBlock label="A flex row is usually clearer for two aligned actions">
                        {modernCode}
                    </CodeBlock>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Do not add clearfix to every container by habit. First check whether
                            floats are actually needed. Grid and Flexbox avoid the float containment
                            problem for most modern interface layouts.
                        </p>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / COMMON CHECKS</p>
                            <h2>Fix the layout without changing the content order.</h2>
                        </div>
                        <p>
                            Clearfix is a layout utility. It does not reorder content or add
                            semantics. Keep the DOM order meaningful and check the result at narrow
                            widths.
                        </p>
                    </div>
                    <div className={styles.checkGrid}>
                        <div>
                            <FiCheck aria-hidden="true" />
                            <span>
                                <b>Choose the correct parent</b>
                                <small>
                                    Apply clearfix to the element that directly contains the floats.
                                </small>
                            </span>
                        </div>
                        <div>
                            <FiCheck aria-hidden="true" />
                            <span>
                                <b>Inspect both sides</b>
                                <small>
                                    clear: both handles a float on the left and a float on the
                                    right.
                                </small>
                            </span>
                        </div>
                        <div>
                            <FiCheck aria-hidden="true" />
                            <span>
                                <b>Test the following content</b>
                                <small>
                                    Check that text after the parent starts where you expect it to.
                                </small>
                            </span>
                        </div>
                        <div>
                            <FiCheck aria-hidden="true" />
                            <span>
                                <b>Test the responsive layout</b>
                                <small>
                                    Floats can make text narrow or crowded on small screens.
                                </small>
                            </span>
                        </div>
                        <div>
                            <FiCheck aria-hidden="true" />
                            <span>
                                <b>Keep source order logical</b>
                                <small>
                                    Clearfix changes containment, not reading or keyboard order.
                                </small>
                            </span>
                        </div>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Trace what happens to the parent.</h2>
                        </div>
                        <p>Think through each question, then expand it for a suggested answer.</p>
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
                        <h2>Contain two floated actions.</h2>
                        <p>
                            Create a small toolbar with a button floated to the start and another
                            floated to the end. Make the toolbar wrapper contain both buttons and
                            ensure the next section begins below it.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE ANSWER</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <ol>
                            <li>Create a wrapper around both buttons.</li>
                            <li>
                                Set the first button to float-start and the second to float-end.
                            </li>
                            <li>
                                Add clearfix to the wrapper so it contains both floated children.
                            </li>
                            <li>
                                Place the next content section after the wrapper in the document.
                            </li>
                            <li>
                                At a narrow viewport, check whether the buttons need to stack or
                                switch to a Flexbox layout.
                            </li>
                        </ol>
                        <p>
                            If you are designing this toolbar from scratch, a flex container with
                            justify-content-between is usually the simpler layout.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Clear the floats at their shared parent.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> Floats can be ignored when calculating
                            their parent's height.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Bootstrap's clearfix helper adds an after
                            block that clears both sides.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Put clearfix on the parent that contains
                            the floated children.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Clearfix contains floats but does not
                            remove their float behavior.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Prefer Flexbox or Grid for most new
                            interface layouts.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Helper topic navigation">
                    <NavLink to="/components/tooltips">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowLeft aria-hidden="true" /> Tooltips
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/helpers/color-background">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Color and background <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default ClearfixPage;
