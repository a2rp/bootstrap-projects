import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiInfo,
    FiLayers,
    FiMove,
    FiRefreshCw,
    FiSliders,
    FiShield,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const items = ["Profile", "Projects", "Messages"];

const exercises = [
    {
        question: "What must an element have before flex utilities can arrange its children?",
        answer: "It must be a flex container, usually created with d-flex or d-inline-flex. Flex utilities such as justify-content and align-items apply to the container; its direct children become flex items.",
    },
    {
        question: "What is the difference between justify-content and align-items?",
        answer: "justify-content distributes items along the main axis. align-items aligns items across the cross axis. When flex-direction changes from row to column, the axes change too.",
    },
    {
        question: "How do you push one item to the far end of a row?",
        answer: "Use an auto margin on that flex item. In a left-to-right horizontal row, ms-auto pushes the item toward the end. Logical margin utilities adapt to text direction.",
    },
    {
        question: "How do you let flex items wrap onto another line?",
        answer: "Add flex-wrap to the flex container. The default flex-nowrap keeps items on one line, which may cause overflow when the available space is too small.",
    },
    {
        question: "What does flex-fill do?",
        answer: "It makes a flex item take up available space, with widths influenced by its content. Use it on sibling items when they should share room, then verify their behavior with long content.",
    },
    {
        question: "Can changing order utilities change keyboard reading order?",
        answer: "CSS order changes visual order, but it does not change DOM order or keyboard navigation order. Keep source order logical and avoid visual arrangements that contradict the reading sequence.",
    },
    {
        question: "What does flex-shrink-0 mean?",
        answer: "It prevents a flex item from shrinking below its flex base size when space is tight. Combine it carefully with wrapping or a responsive direction so the layout does not overflow.",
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

const FlexPage = () => {
    const [direction, setDirection] = useState("row");
    const [justify, setJustify] = useState("between");
    const [align, setAlign] = useState("center");
    const [wrap, setWrap] = useState(true);
    const [fill, setFill] = useState(false);
    const [reverse, setReverse] = useState(false);
    const directionValue = reverse ? `${direction}-reverse` : direction;
    const classOutput = [
        "d-flex",
        `flex-${directionValue}`,
        `justify-content-${justify}`,
        `align-items-${align}`,
        wrap ? "flex-wrap" : "flex-nowrap",
    ].join(" ");
    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/utilities">Utilities</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Flex</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiMove aria-hidden="true" /> UTILITIES / FLEX
                        </p>
                        <h1>Arrange elements with a flexible layout.</h1>
                        <p className={styles.heroText}>
                            Bootstrap flex utilities help you align, distribute, wrap, and reorder
                            flex items. Start by making a flex container, then combine direction,
                            justification, alignment, and sizing helpers to describe the
                            relationship between its children.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#flex-playground">
                                Try the flex builder <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/utilities/flex/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official Bootstrap guide <FiArrowRight aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div className={styles.heroVisual} aria-label="Flex layout illustration">
                        <div className={styles.visualTop}>
                            <span>
                                <i /> DIRECTION / SPACE / ALIGNMENT
                            </span>
                            <FiMove aria-hidden="true" />
                        </div>
                        <div className={styles.heroItems}>
                            <div>01</div>
                            <div>02</div>
                            <div>03</div>
                        </div>
                        <div className={styles.axisLabels}>
                            <span>
                                MAIN AXIS <FiArrowRight aria-hidden="true" />
                            </span>
                            <span>
                                CROSS AXIS <FiArrowDown aria-hidden="true" />
                            </span>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>FLEX CONTAINER</span>
                            <b>Direct children become items</b>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Set up the container before tuning its items.</h2>
                    </div>
                    <p className={styles.introText}>
                        A flex layout starts when a parent becomes a flex container. Its direct
                        children then become flex items. Container utilities control direction,
                        spacing and cross-axis alignment. Item utilities can change how one child
                        grows, shrinks, aligns itself, or appears in visual order.
                    </p>
                </section>

                <section className={styles.playgroundSection} id="flex-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INTERACTIVE FLEX BUILDER</p>
                            <h2>Adjust the axes, spacing, and wrapping.</h2>
                        </div>
                        <p>
                            Use the controls to change the sample layout. The class list shows one
                            possible Bootstrap utility combination for those choices.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controls}>
                            <div className={styles.controlHeading}>
                                <FiSliders aria-hidden="true" />
                                <b>Container controls</b>
                                <span>LIVE</span>
                            </div>
                            <label className={styles.selectControl}>
                                <span>Direction</span>
                                <select
                                    value={direction}
                                    onChange={(event) => setDirection(event.target.value)}
                                >
                                    <option value="row">Row</option>
                                    <option value="column">Column</option>
                                </select>
                            </label>
                            <label className={styles.selectControl}>
                                <span>Justify content · main axis</span>
                                <select
                                    value={justify}
                                    onChange={(event) => setJustify(event.target.value)}
                                >
                                    <option value="start">Start</option>
                                    <option value="center">Center</option>
                                    <option value="end">End</option>
                                    <option value="between">Between</option>
                                    <option value="around">Around</option>
                                    <option value="evenly">Evenly</option>
                                </select>
                            </label>
                            <label className={styles.selectControl}>
                                <span>Align items · cross axis</span>
                                <select
                                    value={align}
                                    onChange={(event) => setAlign(event.target.value)}
                                >
                                    <option value="start">Start</option>
                                    <option value="center">Center</option>
                                    <option value="end">End</option>
                                    <option value="baseline">Baseline</option>
                                    <option value="stretch">Stretch</option>
                                </select>
                            </label>
                            <label className={styles.toggleControl}>
                                <input
                                    type="checkbox"
                                    checked={wrap}
                                    onChange={(event) => setWrap(event.target.checked)}
                                />
                                <span>
                                    <b>Allow items to wrap</b>
                                    <small>Use flex-wrap when the items need another line.</small>
                                </span>
                            </label>
                            <label className={styles.toggleControl}>
                                <input
                                    type="checkbox"
                                    checked={reverse}
                                    onChange={(event) => setReverse(event.target.checked)}
                                />
                                <span>
                                    <b>Reverse direction</b>
                                    <small>Visual order changes; the DOM order does not.</small>
                                </span>
                            </label>
                            <label className={styles.toggleControl}>
                                <input
                                    type="checkbox"
                                    checked={fill}
                                    onChange={(event) => setFill(event.target.checked)}
                                />
                                <span>
                                    <b>Let items fill available space</b>
                                    <small>Preview equal flex-fill behavior.</small>
                                </span>
                            </label>
                        </div>
                        <div className={styles.previewColumn}>
                            <div className={styles.previewHeader}>
                                <span>LIVE LAYOUT</span>
                                <span>
                                    {directionValue.toUpperCase()} / {justify.toUpperCase()}
                                </span>
                            </div>
                            <div
                                className={`${styles.previewSurface} ${direction === "column" ? styles.columnSurface : ""}`}
                            >
                                <div className={styles.previewMeta}>
                                    <span>FLEX PARENT</span>
                                    <span>direct children = flex items</span>
                                </div>
                                <div
                                    className={`${styles.flexDemo} ${styles[`justify${justify[0].toUpperCase()}${justify.slice(1)}`]} ${styles[`align${align[0].toUpperCase()}${align.slice(1)}`]} ${direction === "column" ? styles.flexColumn : styles.flexRow} ${reverse ? styles.flexReverse : ""} ${wrap ? styles.flexWrap : styles.flexNoWrap} ${fill ? styles.flexFill : ""}`}
                                >
                                    {items.map((item, index) => (
                                        <div className={styles.demoItem} key={item}>
                                            <small>ITEM 0{index + 1}</small>
                                            <b>{item}</b>
                                            <span>
                                                {index === 0
                                                    ? "Manage your work"
                                                    : index === 1
                                                      ? "Track active tasks"
                                                      : "See recent updates"}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                                <div className={styles.previewFoot}>
                                    <span>CLASS COMBINATION</span>
                                    <code>
                                        {classOutput}
                                        {fill ? " · flex-fill on each item" : ""}
                                    </code>
                                </div>
                            </div>
                            <div className={styles.previewCaption}>
                                <FiInfo aria-hidden="true" /> The sample is a visual model. Real
                                flex items may size differently based on content, available space,
                                and other CSS rules.
                            </div>
                        </div>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Flex utilities affect different targets. Put d-flex, flex-direction,
                            justify-content, align-items, and flex-wrap on the parent. Put
                            flex-fill, flex-grow-1, align-self-center, or order-* on a child.
                        </p>
                    </div>
                </section>

                <section className={styles.containerSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / CREATE A FLEX CONTAINER</p>
                            <h2>Choose flex or inline-flex to begin.</h2>
                        </div>
                        <p>
                            d-flex makes the element a block-level flex container. d-inline-flex
                            makes it an inline-level flex container. In both cases its direct
                            children become flex items.
                        </p>
                    </div>
                    <div className={styles.containerCompare}>
                        <article>
                            <span>BLOCK-LEVEL CONTAINER</span>
                            <div className={styles.blockContainer}>
                                <b>Flex item</b>
                                <b>Flex item</b>
                            </div>
                            <code>d-flex</code>
                            <p>The container occupies a block-level position in its parent.</p>
                        </article>
                        <article>
                            <span>INLINE-LEVEL CONTAINER</span>
                            <div className={styles.inlineContainer}>
                                <b>Item A</b>
                                <b>Item B</b>
                            </div>
                            <code>d-inline-flex</code>
                            <p>The container flows alongside surrounding inline content.</p>
                        </article>
                    </div>
                    <CodeBlock label="Enable flex behavior">
                        {
                            '<div class="d-flex gap-2">\n  <button type="button">Save</button>\n  <button type="button">Cancel</button>\n</div>\n\n<span class="d-inline-flex align-items-center gap-2">\n  <span class="status-dot"></span> Available\n</span>'
                        }
                    </CodeBlock>
                </section>

                <section className={styles.axesSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / DIRECTION AND AXES</p>
                            <h2>Direction decides which axis does what.</h2>
                        </div>
                        <p>
                            For a row, the main axis runs horizontally and the cross axis
                            vertically. For a column, the main axis runs vertically and the cross
                            axis horizontally. This is why justification and alignment can feel
                            swapped after changing direction.
                        </p>
                    </div>
                    <div className={styles.axisGrid}>
                        <article>
                            <span>ROW · MAIN AXIS IS HORIZONTAL</span>
                            <div className={styles.rowAxis}>
                                <i />
                                <i />
                                <i />
                            </div>
                            <code>flex-row</code>
                            <p>Items flow from start to end across the row.</p>
                        </article>
                        <article>
                            <span>COLUMN · MAIN AXIS IS VERTICAL</span>
                            <div className={styles.columnAxis}>
                                <i />
                                <i />
                                <i />
                            </div>
                            <code>flex-column</code>
                            <p>Items flow from top to bottom in a column.</p>
                        </article>
                    </div>
                    <CodeBlock label="Switch direction at a breakpoint">
                        {
                            '<div class="d-flex flex-column flex-md-row gap-3">\n  <aside>Sidebar information</aside>\n  <main>Main content</main>\n</div>'
                        }
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiRefreshCw aria-hidden="true" />
                        <p>
                            Responsive variants follow the same pattern: flex-md-row changes
                            direction from md upward. Below md, flex-column remains active.
                        </p>
                    </div>
                </section>

                <section className={styles.alignmentSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / JUSTIFY AND ALIGN</p>
                            <h2>Distribute items and line them up.</h2>
                        </div>
                        <p>
                            justify-content works along the main axis. align-items works across the
                            cross axis. Align-self changes the cross-axis position of one child
                            without changing the other items.
                        </p>
                    </div>
                    <div className={styles.alignmentGrid}>
                        <article>
                            <span>JUSTIFY CONTENT</span>
                            <div className={styles.justifyDemo}>
                                <i />
                                <i />
                                <i />
                            </div>
                            <p>start · end · center · between · around · evenly</p>
                            <code>justify-content-between</code>
                        </article>
                        <article>
                            <span>ALIGN ITEMS</span>
                            <div className={styles.alignDemo}>
                                <i />
                                <i />
                                <i />
                            </div>
                            <p>start · end · center · baseline · stretch</p>
                            <code>align-items-center</code>
                        </article>
                        <article>
                            <span>ALIGN ONE ITEM</span>
                            <div className={styles.alignSelfDemo}>
                                <i />
                                <i />
                                <i />
                            </div>
                            <p>Set a different cross-axis alignment on one child.</p>
                            <code>align-self-end</code>
                        </article>
                    </div>
                    <CodeBlock label="Align a toolbar and one special item">
                        {
                            '<div class="d-flex justify-content-between align-items-center">\n  <strong>Account</strong>\n  <button class="align-self-start" type="button">Edit</button>\n</div>'
                        }
                    </CodeBlock>
                </section>

                <section className={styles.sizingSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / FILL, GROW, AND SHRINK</p>
                            <h2>Control how items use the available room.</h2>
                        </div>
                        <p>
                            Flex items have sizing behavior of their own. Use fill to share
                            available space, grow to opt into extra room, or shrink to allow an item
                            to get smaller under pressure.
                        </p>
                    </div>
                    <div className={styles.sizingGrid}>
                        <article>
                            <span>FLEX FILL</span>
                            <div className={styles.fillDemo}>
                                <b>Overview</b>
                                <b>Tasks</b>
                                <b>Team</b>
                            </div>
                            <code>flex-fill</code>
                            <p>Sibling items take up available horizontal space.</p>
                        </article>
                        <article>
                            <span>GROW</span>
                            <div className={styles.growDemo}>
                                <b>Search projects...</b>
                                <b>Search</b>
                            </div>
                            <code>flex-grow-1</code>
                            <p>One item expands while other items keep their needed size.</p>
                        </article>
                        <article>
                            <span>SHRINK</span>
                            <div className={styles.shrinkDemo}>
                                <b>Long account identifier that can wrap</b>
                                <b>Menu</b>
                            </div>
                            <code>flex-shrink-1</code>
                            <p>Allow an item to shrink when the row is constrained.</p>
                        </article>
                    </div>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            flex-shrink-0 can prevent an item from shrinking, but it can also cause
                            overflow. Test long labels and narrow screens, and pair it with wrapping
                            or a responsive layout where needed.
                        </p>
                    </div>
                </section>

                <section className={styles.wrapSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>06 / WRAP AND ORDER</p>
                            <h2>Let content continue, and keep source order logical.</h2>
                        </div>
                        <p>
                            flex-wrap lets items move to another line when space runs out. order
                            utilities can change visual sequence, but they do not rewrite the
                            document's reading or keyboard order.
                        </p>
                    </div>
                    <div className={styles.wrapCompare}>
                        <article>
                            <span>WRAPPING ITEMS</span>
                            <div className={styles.wrapDemo}>
                                {[1, 2, 3, 4, 5, 6].map((number) => (
                                    <b key={number}>Item {number}</b>
                                ))}
                            </div>
                            <code>flex-wrap</code>
                        </article>
                        <article>
                            <span>VISUAL ORDER</span>
                            <div className={styles.orderDemo}>
                                <b>
                                    DOM 1 <small>order-2</small>
                                </b>
                                <b>
                                    DOM 2 <small>order-1</small>
                                </b>
                                <b>
                                    DOM 3 <small>order-3</small>
                                </b>
                            </div>
                            <code>order-0 through order-5</code>
                        </article>
                    </div>
                    <CodeBlock label="Wrap tags and keep the document sequence clear">
                        {
                            '<ul class="d-flex flex-wrap gap-2">\n  <li><a href="/topics/design">Design</a></li>\n  <li><a href="/topics/accessibility">Accessibility</a></li>\n  <li><a href="/topics/performance">Performance</a></li>\n</ul>'
                        }
                    </CodeBlock>
                    <div className={styles.warningStrip}>
                        <FiShield aria-hidden="true" />
                        <p>
                            Use order utilities only when the visual order still makes sense
                            alongside the DOM order. Keyboard users follow the document sequence,
                            not the visual order.
                        </p>
                    </div>
                </section>

                <section className={styles.recipesSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>07 / EVERYDAY RECIPES</p>
                            <h2>Combine a few utilities for common patterns.</h2>
                        </div>
                        <p>
                            Flex utilities are most helpful when each class expresses one part of
                            the layout. Here are a few combinations you can adapt.
                        </p>
                    </div>
                    <div className={styles.recipeGrid}>
                        <article>
                            <span>SPACE A TOOLBAR</span>
                            <code>d-flex justify-content-between align-items-center</code>
                            <p>
                                Keep a title at one end and actions at the other, with both
                                vertically centered.
                            </p>
                        </article>
                        <article>
                            <span>STACK ON MOBILE, ROW ON DESKTOP</span>
                            <code>d-flex flex-column flex-lg-row gap-3</code>
                            <p>
                                Use a vertical reading-friendly layout first, then switch to a row
                                at a wide breakpoint.
                            </p>
                        </article>
                        <article>
                            <span>MAKE A FLEXIBLE SEARCH BAR</span>
                            <code>d-flex gap-2 · flex-grow-1</code>
                            <p>
                                Let the input take the remaining space while the submit button keeps
                                its own size.
                            </p>
                        </article>
                        <article>
                            <span>MOVE ONE ITEM TO THE END</span>
                            <code>ms-auto</code>
                            <p>
                                Apply a logical auto margin to a child in a row to push it toward
                                the inline end.
                            </p>
                        </article>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>
                                08 / ACCESSIBILITY AND RESPONSIVE DESIGN
                            </p>
                            <h2>Keep visual layout aligned with reading order.</h2>
                        </div>
                        <p>
                            Flexbox changes visual placement. It does not change the HTML structure,
                            semantic meaning, or keyboard sequence. Preserve an order that makes
                            sense when read aloud or navigated without a pointer.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Make the DOM order meaningful</b>
                                    <small>
                                        Screen readers and keyboard focus generally follow the
                                        source sequence.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Test narrow screens and long content</b>
                                    <small>
                                        Wrapping, shrinking, and minimum widths can affect overflow.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Use the correct axis for alignment</b>
                                    <small>
                                        Direction changes which axis is main and which is cross.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Keep focus order predictable</b>
                                    <small>
                                        Do not visually reorder controls into a confusing
                                        interaction sequence.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Use semantic HTML for meaning</b>
                                    <small>
                                        Flex utilities position content; they do not replace lists,
                                        navigation, or buttons.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <aside className={styles.accessNote}>
                            <FiShield aria-hidden="true" />
                            <b>Layout is visual; source order is structural.</b>
                            <p>
                                Build a logical document first. Then use flex utilities to arrange
                                it at different widths without surprising keyboard or
                                assistive-technology users.
                            </p>
                        </aside>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your flex utility knowledge.</h2>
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
                            <FiLayers aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Build a responsive account toolbar.</h2>
                        <p>
                            Create a title, a search field that grows, and a button. Stack the items
                            on small screens, show them in a row from md upward, and keep the DOM
                            order logical.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE SOLUTION</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <CodeBlock label="Responsive account toolbar">
                            {
                                '<div class="d-flex flex-column flex-md-row align-items-stretch gap-2">\n  <h2 class="mb-0">Account</h2>\n  <input class="form-control flex-grow-1" type="search"\n         aria-label="Search account settings">\n  <button class="btn btn-primary flex-shrink-0" type="button">\n    Search\n  </button>\n</div>'
                            }
                        </CodeBlock>
                        <p>
                            Check the focus sequence and test a narrow viewport. The search field
                            has an accessible name, and the source order remains title, input, then
                            action.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Flex utilities describe container and item behavior.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>
                                Start with <code>d-flex</code> or <code>d-inline-flex</code> on the
                                parent.
                            </span>
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>
                                Use direction, justify, align, and wrap utilities on the container.
                            </span>
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>
                                Use fill, grow, shrink, auto margins, self alignment, and order on
                                items.
                            </span>
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>
                                Add responsive prefixes such as <code>flex-md-row</code> to adapt
                                layouts.
                            </span>
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>
                                Keep DOM order logical even if the visual arrangement changes.
                            </span>
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Utilities topic navigation">
                    <NavLink to="/utilities/display">
                        <span>
                            <small>
                                <FiArrowLeft aria-hidden="true" /> PREVIOUS TOPIC
                            </small>
                            <b>Display</b>
                        </span>
                        <FiArrowLeft aria-hidden="true" />
                    </NavLink>
                    <NavLink to="/utilities/float">
                        <span>
                            <small>
                                NEXT TOPIC <FiArrowRight aria-hidden="true" />
                            </small>
                            <b>Float</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default FlexPage;
