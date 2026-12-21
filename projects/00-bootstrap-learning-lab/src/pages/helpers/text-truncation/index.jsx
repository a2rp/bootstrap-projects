import { useState } from "react";
import {
    FiAlertCircle,
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiEye,
    FiInfo,
    FiLayers,
    FiMaximize2,
    FiShield,
    FiType,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const sampleText =
    "Bootstrap is a popular front-end toolkit for building responsive, mobile-first interfaces with a useful collection of layout tools, components, and utilities.";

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

const bootstrapBlockCode = [
    '<div class="text-truncate">',
    "  This is a long line of text that will be shortened when it does not fit.",
    "</div>",
].join("\n");

const bootstrapInlineCode = [
    '<span class="d-inline-block text-truncate" style="max-width: 180px;">',
    "  A long inline label that needs a maximum width",
    "</span>",
].join("\n");

const flexCode = [
    '<div class="d-flex gap-2">',
    '  <span class="badge text-bg-primary">NEW</span>',
    '  <span class="min-w-0 flex-grow-1 text-truncate">',
    "    A long title inside a flexible row",
    "  </span>",
    "</div>",
].join("\n");

const multilineCode = [
    ".clamp-3 {",
    "  display: -webkit-box;",
    "  -webkit-box-orient: vertical;",
    "  -webkit-line-clamp: 3;",
    "  overflow: hidden;",
    "}",
    "",
    '<p class="clamp-3">Long content ...</p>',
].join("\n");

const exercises = [
    {
        question: "What does Bootstrap's text-truncate helper do?",
        answer: "It keeps text on one line and clips overflow with an ellipsis. It is intended for single-line truncation, not multi-line clamping.",
    },
    {
        question: "Why might text-truncate appear to do nothing?",
        answer: "The text needs a constrained width and a block or inline-block display context. If the element can grow to fit all its text, there is nothing to truncate.",
    },
    {
        question: "How can an inline label use the helper?",
        answer: "Give it d-inline-block and a width limit such as max-width, then add text-truncate. The width limit creates the boundary where overflow can be clipped.",
    },
    {
        question: "Why can a long title overflow a flex row?",
        answer: "A flex child often has an automatic minimum width based on its content. Allow it to shrink with min-width: 0 or Bootstrap's min-w-0 utility, and let the text area grow with flex-grow-1.",
    },
    {
        question: "Is text-truncate the right helper for three lines?",
        answer: "No. Bootstrap's helper truncates a single line. For a multi-line preview, use a deliberate custom line-clamp rule and provide a way to read the full text when it matters.",
    },
    {
        question: "Should the full text be removed from the page when visually clipped?",
        answer: "Usually no. Visual truncation is not a replacement for good content structure. Keep important text available and provide a clear full-content view or expansion control where readers need it.",
    },
];

const TextTruncationPage = () => {
    const [width, setWidth] = useState(290);
    const [lineCount, setLineCount] = useState(3);
    const [mode, setMode] = useState("single");
    const [expanded, setExpanded] = useState(false);

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/helpers">Helpers</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Text truncation</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiType aria-hidden="true" /> HELPERS / TEXT TRUNCATION
                        </p>
                        <h1>Show where a long line ends.</h1>
                        <p className={styles.heroText}>
                            Bootstrap's <code>text-truncate</code> helper keeps text on one line and
                            adds an ellipsis when it overflows a constrained space. Learn how width,
                            display, and flex sizing make the helper work.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#truncation-playground">
                                Try the playground <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/helpers/text-truncation/"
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
                                <i /> SINGLE-LINE PREVIEW
                            </span>
                            <FiMaximize2 aria-hidden="true" />
                        </div>
                        <div className={styles.heroSample}>
                            <small>ARTICLE TITLE</small>
                            <b>{sampleText}</b>
                            <span>...</span>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>CONSTRAINED WIDTH</span>
                            <b>Visible ellipsis</b>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Ellipsis needs an edge to reach.</h2>
                    </div>
                    <p className={styles.introText}>
                        The helper applies the CSS needed to keep content on one line and hide
                        overflow. It cannot decide where the text should stop by itself: the element
                        needs a width constraint and a suitable display value. Bootstrap's built-in
                        helper handles one line; multi-line previews need a separate CSS technique.
                    </p>
                </section>

                <section className={styles.playgroundSection} id="truncation-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INTERACTIVE PLAYGROUND</p>
                            <h2>Change the available space.</h2>
                        </div>
                        <p>
                            Adjust the width and switch between Bootstrap-style single-line
                            truncation and a custom multi-line clamp.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controls}>
                            <div className={styles.controlHeading}>
                                <FiMaximize2 aria-hidden="true" />
                                <b>Preview controls</b>
                                <span>LIVE</span>
                            </div>
                            <fieldset className={styles.modeControl}>
                                <legend>Truncation mode</legend>
                                <label>
                                    <input
                                        type="radio"
                                        name="truncate-mode"
                                        value="single"
                                        checked={mode === "single"}
                                        onChange={() => setMode("single")}
                                    />
                                    <span>
                                        One line <small>Bootstrap helper</small>
                                    </span>
                                </label>
                                <label>
                                    <input
                                        type="radio"
                                        name="truncate-mode"
                                        value="multiple"
                                        checked={mode === "multiple"}
                                        onChange={() => setMode("multiple")}
                                    />
                                    <span>
                                        Multiple lines <small>Custom CSS</small>
                                    </span>
                                </label>
                            </fieldset>
                            <label className={styles.rangeControl}>
                                <span>
                                    <b>Available width</b>
                                    <output>{width}px</output>
                                </span>
                                <input
                                    type="range"
                                    min="130"
                                    max="440"
                                    step="10"
                                    value={width}
                                    onChange={(event) => setWidth(Number(event.target.value))}
                                />
                                <small>
                                    A smaller width makes the text reach its boundary sooner.
                                </small>
                            </label>
                            {mode === "multiple" && (
                                <label className={styles.rangeControl}>
                                    <span>
                                        <b>Visible lines</b>
                                        <output>{lineCount}</output>
                                    </span>
                                    <input
                                        type="range"
                                        min="2"
                                        max="5"
                                        step="1"
                                        value={lineCount}
                                        onChange={(event) =>
                                            setLineCount(Number(event.target.value))
                                        }
                                    />
                                    <small>Line count is controlled by custom CSS.</small>
                                </label>
                            )}
                            <label className={styles.toggleControl}>
                                <input
                                    type="checkbox"
                                    checked={expanded}
                                    onChange={(event) => setExpanded(event.target.checked)}
                                />
                                <span>
                                    <b>Show the full text below</b>
                                    <small>
                                        Offer a readable version when a preview is clipped.
                                    </small>
                                </span>
                            </label>
                            <div className={styles.focusHint}>
                                <FiInfo aria-hidden="true" />
                                <p>
                                    The visual preview is clipped, but the full text can remain
                                    available separately for people who need it.
                                </p>
                            </div>
                        </div>
                        <div className={styles.previewColumn}>
                            <div className={styles.previewHeader}>
                                <span>LIVE EXAMPLE</span>
                                <span>
                                    {mode === "single" ? "ONE LINE" : `${lineCount} LINE CLAMP`}
                                </span>
                            </div>
                            <div className={styles.previewSurface}>
                                <div className={styles.previewLabel}>
                                    <FiLayers aria-hidden="true" />
                                    <span>BOOTSTRAP LEARNING / ARTICLE</span>
                                </div>
                                <div
                                    className={styles.textMeasure}
                                    style={{
                                        "--preview-width": `${width}px`,
                                        "--preview-lines": lineCount,
                                    }}
                                >
                                    <p
                                        className={
                                            mode === "single"
                                                ? styles.singleLineDemo
                                                : styles.multiLineDemo
                                        }
                                    >
                                        {sampleText}
                                    </p>
                                </div>
                                <div className={styles.previewMeta}>
                                    <span>Available width</span>
                                    <b>{width}px</b>
                                </div>
                            </div>
                            {expanded && (
                                <div className={styles.fullText}>
                                    <b>Full text</b>
                                    <p>{sampleText}</p>
                                </div>
                            )}
                            <div className={styles.previewCaption}>
                                <FiEye aria-hidden="true" /> The preview is visual styling; keep
                                essential information available to users.
                            </div>
                        </div>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            With the single-line mode, the demo uses the same CSS behavior as
                            Bootstrap's helper. The multi-line mode is a custom line-clamp example,
                            not a built-in Bootstrap utility.
                        </p>
                    </div>
                </section>

                <section className={styles.conceptSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / ADD THE HELPER</p>
                            <h2>Use it on a block with a known boundary.</h2>
                        </div>
                        <p>
                            Bootstrap provides <code>text-truncate</code>. You provide the width
                            context, for example with a grid column, a max-width, or a flex item
                            that is allowed to shrink.
                        </p>
                    </div>
                    <div className={styles.exampleGrid}>
                        <article className={styles.exampleCard}>
                            <span>01 / BLOCK</span>
                            <h3>Block-level text</h3>
                            <p className={styles.blockDemo}>{sampleText}</p>
                            <small>The parent column supplies a boundary.</small>
                        </article>
                        <article className={styles.exampleCard}>
                            <span>02 / INLINE</span>
                            <h3>Inline label</h3>
                            <p className={styles.inlineDemo}>{sampleText}</p>
                            <small>Use inline-block and a max-width.</small>
                        </article>
                    </div>
                    <CodeBlock label="Block-level truncation in a grid column">
                        {bootstrapBlockCode}
                    </CodeBlock>
                    <CodeBlock label="Inline text with an explicit maximum width">
                        {bootstrapInlineCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Bootstrap documents both block and inline-block patterns. If you use the
                            inline pattern, set a width or max-width so there is a real limit for
                            the text to overflow.
                        </p>
                    </div>
                </section>

                <section className={styles.flexSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / FLEX ROWS</p>
                            <h2>Let the text column shrink first.</h2>
                        </div>
                        <p>
                            Flex children can preserve their minimum content width. Add{" "}
                            <code>min-w-0</code> to the text region so it can shrink, and use{" "}
                            <code>flex-grow-1</code> to claim the remaining row space.
                        </p>
                    </div>
                    <div className={styles.flexDemo}>
                        <span className={styles.statusBadge}>NEW</span>
                        <div className={styles.flexText}>
                            <b>{sampleText}</b>
                            <small>Updated a few minutes ago</small>
                        </div>
                        <button type="button" aria-label="Open item" className={styles.openButton}>
                            <FiArrowRight aria-hidden="true" />
                        </button>
                    </div>
                    <CodeBlock label="A truncating title inside a flexible row">
                        {flexCode}
                    </CodeBlock>
                    <div className={styles.warningStrip}>
                        <FiAlertCircle aria-hidden="true" />
                        <p>
                            If the row still grows past its container, inspect the flex child and
                            its ancestors for a missing width constraint or minimum-width rule.
                        </p>
                    </div>
                </section>

                <section className={styles.multilineSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / MULTI-LINE PREVIEWS</p>
                            <h2>Use custom line clamping for several lines.</h2>
                        </div>
                        <p>
                            Bootstrap's <code>text-truncate</code> is a single-line helper. A
                            multi-line preview can use CSS line clamping, but plan how a reader can
                            reach the complete content.
                        </p>
                    </div>
                    <div className={styles.multiGrid}>
                        <article className={styles.multiCard}>
                            <span>CSS CLAMP / 3 LINES</span>
                            <p className={styles.clampDemo}>
                                {sampleText} {sampleText}
                            </p>
                            <small>Custom CSS example</small>
                        </article>
                        <aside className={styles.multiNote}>
                            <FiCode aria-hidden="true" />
                            <h3>Not a Bootstrap utility</h3>
                            <p>
                                Line clamping is separate CSS you add to your project. Test it in
                                the browsers you support and choose a full-text interaction that
                                fits the content.
                            </p>
                        </aside>
                    </div>
                    <CodeBlock label="Custom CSS for a three-line preview">
                        {multilineCode}
                    </CodeBlock>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / CONTENT AND ACCESSIBILITY</p>
                            <h2>A clipped preview must not hide a necessary detail.</h2>
                        </div>
                        <p>
                            Truncation is a visual space-saving choice. Make sure users can still
                            find the complete title, description, or instruction when it matters.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Use it for secondary previews</b>
                                    <small>Keep important instructions and labels complete.</small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Set a useful width at each breakpoint</b>
                                    <small>
                                        Check small screens and zoomed layouts, not only desktop.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Keep a full-content path</b>
                                    <small>
                                        Link to details or provide a clear expand control.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Test keyboard and touch behavior</b>
                                    <small>
                                        Any expand or details control must be operable and labeled.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Do not rely on hover alone</b>
                                    <small>
                                        Tooltips are not a dependable only way to reveal essential
                                        text.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <aside className={styles.accessNote}>
                            <FiShield aria-hidden="true" />
                            <b>Keep context, not just an ellipsis.</b>
                            <p>
                                Some browsers expose clipped text differently to assistive
                                technology. Preserve meaningful content in the document and provide
                                a visible way to read the full version where the text is important.
                            </p>
                        </aside>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your truncation choices.</h2>
                        </div>
                        <p>
                            Try answering each question first, then open the answer to check your
                            understanding.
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
                            <FiType aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Fit a long notification into one row.</h2>
                        <p>
                            Create a notification row with a category badge, a long title, a
                            timestamp, and a button. The title should truncate without pushing the
                            button off screen.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE SOLUTION</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <ol>
                            <li>
                                Use a flex container for the row and keep the badge and button as
                                their own items.
                            </li>
                            <li>
                                Give the title wrapper <code>min-w-0 flex-grow-1</code> so it can
                                shrink inside the row.
                            </li>
                            <li>
                                Add <code>text-truncate</code> to the title text and keep the row
                                within its parent width.
                            </li>
                            <li>
                                At narrow widths, consider wrapping secondary metadata to another
                                row instead of squeezing every item.
                            </li>
                            <li>
                                Ensure the title is available in a detail view or another clear
                                full-text path.
                            </li>
                            <li>
                                Test with keyboard navigation, a narrow viewport, and browser zoom.
                            </li>
                        </ol>
                        <p>
                            Bootstrap truncates the title on one line; the layout and full-content
                            interaction are decisions you make for the interface.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Constrain the space before truncating the text.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> Use <code>text-truncate</code> for a
                            single line.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Provide block or inline-block display and
                            a width boundary.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Let flex text shrink with{" "}
                            <code>min-w-0</code>.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Use custom CSS for multi-line clamping.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Keep important full text available and
                            reachable.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Helper topic navigation">
                    <NavLink to="/helpers/stretched-link">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowLeft aria-hidden="true" /> Stretched link
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/helpers/vertical-rule">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Vertical rule <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default TextTruncationPage;
