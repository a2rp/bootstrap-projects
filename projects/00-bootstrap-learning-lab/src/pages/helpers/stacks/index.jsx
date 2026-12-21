import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiColumns,
    FiExternalLink,
    FiGrid,
    FiInfo,
    FiLayers,
    FiList,
    FiMoreHorizontal,
    FiPlus,
    FiShield,
    FiSliders,
    FiSmartphone,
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

const exercises = [
    {
        question: "What does vstack do?",
        answer: "The vstack helper creates a vertical flex layout. Its children stack from top to bottom and stretch across the available width by default.",
    },
    {
        question: "What does hstack do?",
        answer: "The hstack helper creates a horizontal flex layout. Its children line up in a row, align vertically in the center by default, and take only the space they need.",
    },
    {
        question: "How do you add space between stacked items?",
        answer: "Use a gap utility such as gap-2 or gap-3 on the stack container. The gap is applied consistently between its children without adding margins to each item.",
    },
    {
        question: "How can one item move to the far end of an hstack?",
        answer: "Apply a logical auto margin such as ms-auto to that item. It uses the remaining horizontal space to push the item toward the end of the row in left-to-right layouts.",
    },
    {
        question: "When is a vertical stack better than a horizontal stack?",
        answer: "Use a vertical stack for forms, button groups in narrow panels, card content, and any items that should read in a clear top-to-bottom sequence.",
    },
    {
        question: "Does an hstack automatically wrap onto a new line?",
        answer: "No. The stack helper sets up a flex row but does not add flex wrapping. If items must wrap, add a wrapping utility or use a grid or responsive layout designed for that content.",
    },
    {
        question: "What does vr add in a horizontal stack?",
        answer: "The vertical rule helper provides a visual divider between neighboring items. It is decorative, so it should not be used as the only way to communicate grouping or meaning.",
    },
    {
        question: "Is gap always supported in flexbox?",
        answer: "Modern browsers support flexbox gap, but very old Safari releases before 14.5 do not. If those browsers are in your support target, verify the layout and consider a margin-based fallback.",
    },
];

const verticalCode = [
    '<div class="vstack gap-3">',
    '  <div class="p-2">First item</div>',
    '  <div class="p-2">Second item</div>',
    '  <div class="p-2">Third item</div>',
    "</div>",
].join("\n");

const horizontalCode = [
    '<div class="hstack gap-3">',
    '  <div class="p-2">First item</div>',
    '  <div class="p-2 ms-auto">Move me to the end</div>',
    '  <div class="vr"></div>',
    '  <div class="p-2">Last item</div>',
    "</div>",
].join("\n");

const formCode = [
    '<form class="hstack gap-3">',
    '  <label class="visually-hidden" for="task-name">New task</label>',
    '  <input class="form-control me-auto" id="task-name" type="text">',
    '  <button class="btn btn-primary" type="submit">Add task</button>',
    "</form>",
].join("\n");

const StacksPage = () => {
    const [direction, setDirection] = useState("vertical");
    const [gap, setGap] = useState(3);
    const [showDivider, setShowDivider] = useState(true);
    const [pushLast, setPushLast] = useState(true);
    const stackClass = direction === "vertical" ? styles.verticalStack : styles.horizontalStack;

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/helpers">Helpers</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Stacks</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> HELPERS / STACKS
                        </p>
                        <h1>Arrange related items with less layout code.</h1>
                        <p className={styles.heroText}>
                            Bootstrap's <code>vstack</code> and <code>hstack</code> helpers give you
                            quick vertical and horizontal flex layouts. Add a gap, push an item to
                            the far edge, or place a small divider between related controls.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#stack-playground">
                                Try the stack lab <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/helpers/stacks/"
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
                                <i /> FLEX LAYOUT SHORTCUT
                            </span>
                            <FiGrid aria-hidden="true" />
                        </div>
                        <div className={styles.heroStack}>
                            <div>
                                <FiList aria-hidden="true" />
                                <span>Clear reading order</span>
                            </div>
                            <div>
                                <FiColumns aria-hidden="true" />
                                <span>Consistent spacing</span>
                            </div>
                            <div>
                                <FiMoreHorizontal aria-hidden="true" />
                                <span>Easy to adjust</span>
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>VERTICAL / HORIZONTAL</span>
                            <b>One parent utility</b>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Stacks make simple flex layouts easier to read.</h2>
                    </div>
                    <p className={styles.introText}>
                        A stack is a group of related items arranged in one direction. Bootstrap's
                        helpers set up the flex direction and alignment, while spacing utilities
                        such as <code>gap-3</code> control the space between children. They help
                        reduce repeated layout CSS for common patterns.
                    </p>
                </section>

                <section className={styles.directionSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / TWO DIRECTIONS</p>
                            <h2>Choose vertical flow or horizontal flow.</h2>
                        </div>
                        <p>
                            Use vstack when items should read top to bottom. Use hstack when they
                            belong in a row and should take only the width they need.
                        </p>
                    </div>
                    <div className={styles.directionGrid}>
                        <article className={styles.directionCard}>
                            <div className={styles.directionHeading}>
                                <span>
                                    <FiList aria-hidden="true" />
                                </span>
                                <div>
                                    <b>Vertical stack</b>
                                    <code>vstack</code>
                                </div>
                            </div>
                            <div className={styles.verticalExample}>
                                <span>Profile details</span>
                                <span>Notification preferences</span>
                                <span>Privacy settings</span>
                            </div>
                            <p>Good for forms, menus, action groups, and card content.</p>
                        </article>
                        <article className={styles.directionCard}>
                            <div className={styles.directionHeading}>
                                <span>
                                    <FiColumns aria-hidden="true" />
                                </span>
                                <div>
                                    <b>Horizontal stack</b>
                                    <code>hstack</code>
                                </div>
                            </div>
                            <div className={styles.horizontalExample}>
                                <span>Cancel</span>
                                <i />
                                <b>Save changes</b>
                            </div>
                            <p>Good for compact toolbars, inline forms, and aligned actions.</p>
                        </article>
                    </div>
                </section>

                <section className={styles.playgroundSection} id="stack-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / INTERACTIVE PLAYGROUND</p>
                            <h2>Adjust direction, gap, and alignment.</h2>
                        </div>
                        <p>
                            Change the stack settings and see how the same items reorganize. The
                            preview demonstrates the layout idea; code examples below use
                            Bootstrap's actual helper classes.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controls}>
                            <div className={styles.controlHeading}>
                                <FiSliders aria-hidden="true" />
                                <b>Stack settings</b>
                                <span>LIVE</span>
                            </div>
                            <fieldset className={styles.settingGroup}>
                                <legend>Direction</legend>
                                <div>
                                    <label
                                        className={
                                            direction === "vertical"
                                                ? styles.choiceActive
                                                : styles.choice
                                        }
                                    >
                                        <input
                                            type="radio"
                                            name="stack-direction"
                                            value="vertical"
                                            checked={direction === "vertical"}
                                            onChange={() => setDirection("vertical")}
                                        />
                                        Vertical
                                    </label>
                                    <label
                                        className={
                                            direction === "horizontal"
                                                ? styles.choiceActive
                                                : styles.choice
                                        }
                                    >
                                        <input
                                            type="radio"
                                            name="stack-direction"
                                            value="horizontal"
                                            checked={direction === "horizontal"}
                                            onChange={() => setDirection("horizontal")}
                                        />
                                        Horizontal
                                    </label>
                                </div>
                            </fieldset>
                            <fieldset className={styles.settingGroup}>
                                <legend>Gap utility</legend>
                                <div>
                                    {[1, 2, 3, 4, 5].map((value) => (
                                        <button
                                            className={
                                                gap === value
                                                    ? styles.gapChoiceActive
                                                    : styles.gapChoice
                                            }
                                            key={value}
                                            type="button"
                                            onClick={() => setGap(value)}
                                            aria-pressed={gap === value}
                                        >
                                            gap-{value}
                                        </button>
                                    ))}
                                </div>
                            </fieldset>
                            <label className={styles.toggleControl}>
                                <input
                                    type="checkbox"
                                    checked={showDivider}
                                    onChange={(event) => setShowDivider(event.target.checked)}
                                />
                                <span>
                                    <b>Show a divider</b>
                                    <small>Useful between separate groups of controls.</small>
                                </span>
                            </label>
                            {direction === "horizontal" && (
                                <label className={styles.toggleControl}>
                                    <input
                                        type="checkbox"
                                        checked={pushLast}
                                        onChange={(event) => setPushLast(event.target.checked)}
                                    />
                                    <span>
                                        <b>Push the last item to the end</b>
                                        <small>Similar to applying ms-auto in an hstack.</small>
                                    </span>
                                </label>
                            )}
                            <p className={styles.keyboardHint}>
                                <FiSmartphone aria-hidden="true" /> On narrow screens, switch to a
                                vertical stack when the row gets crowded.
                            </p>
                        </div>
                        <div className={styles.previewColumn}>
                            <div className={styles.previewHeader}>
                                <span>LIVE STACK PREVIEW</span>
                                <span>
                                    {direction.toUpperCase()} / GAP {gap}
                                </span>
                            </div>
                            <div className={stackClass} style={{ "--demo-gap": `${gap * 5}px` }}>
                                <div className={styles.previewItem}>
                                    <span className={styles.itemIcon}>
                                        <FiCheck aria-hidden="true" />
                                    </span>
                                    <span>
                                        <b>Account details</b>
                                        <small>Update your profile information</small>
                                    </span>
                                    <FiArrowRight className={styles.itemArrow} aria-hidden="true" />
                                </div>
                                {showDivider && (
                                    <div
                                        className={
                                            direction === "vertical"
                                                ? styles.horizontalDivider
                                                : styles.verticalDivider
                                        }
                                        aria-hidden="true"
                                    />
                                )}
                                <div className={styles.previewItem}>
                                    <span className={styles.itemIcon}>
                                        <FiShield aria-hidden="true" />
                                    </span>
                                    <span>
                                        <b>Security options</b>
                                        <small>Review sign-in and access settings</small>
                                    </span>
                                    <FiArrowRight className={styles.itemArrow} aria-hidden="true" />
                                </div>
                                <div
                                    className={`${styles.previewItem} ${pushLast && direction === "horizontal" ? styles.pushEnd : ""}`}
                                >
                                    <span className={styles.itemIcon}>
                                        <FiLayers aria-hidden="true" />
                                    </span>
                                    <span>
                                        <b>Help center</b>
                                        <small>Find an answer to a question</small>
                                    </span>
                                    <FiArrowRight className={styles.itemArrow} aria-hidden="true" />
                                </div>
                            </div>
                            <div className={styles.previewCaption}>
                                <FiInfo aria-hidden="true" /> Bootstrap's hstack does not wrap by
                                default. At small widths, change the layout or provide a wrapping
                                strategy.
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.conceptSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / APPLY THE HELPERS</p>
                            <h2>Let the parent arrange its children.</h2>
                        </div>
                        <p>
                            Put the stack helper on the parent, then use spacing and alignment
                            utilities to tune the relationship between items.
                        </p>
                    </div>
                    <div className={styles.conceptGrid}>
                        <article className={styles.conceptCard}>
                            <span>01</span>
                            <FiList aria-hidden="true" />
                            <h3>Choose a direction</h3>
                            <p>
                                <code>vstack</code> makes a column. <code>hstack</code> makes a row
                                and centers items vertically.
                            </p>
                        </article>
                        <article className={styles.conceptCard}>
                            <span>02</span>
                            <FiPlus aria-hidden="true" />
                            <h3>Add a consistent gap</h3>
                            <p>
                                Use <code>gap-*</code> on the parent to create space only between
                                its flex children.
                            </p>
                        </article>
                        <article className={styles.conceptCard}>
                            <span>03</span>
                            <FiMoreHorizontal aria-hidden="true" />
                            <h3>Align one item separately</h3>
                            <p>
                                In a horizontal stack, an auto margin such as <code>ms-auto</code>{" "}
                                can push an item toward the end.
                            </p>
                        </article>
                    </div>
                    <CodeBlock label="A vertical stack with a consistent gap">
                        {verticalCode}
                    </CodeBlock>
                    <CodeBlock label="A horizontal stack with an auto margin and divider">
                        {horizontalCode}
                    </CodeBlock>
                    <CodeBlock label="A compact inline form">{formCode}</CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            The stack helpers are flexbox shortcuts. They do not automatically make
                            an overflowing horizontal row wrap. Use responsive direction classes, a
                            wrapping utility, or a grid when items must reflow.
                        </p>
                    </div>
                </section>

                <section className={styles.examplesSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / PRACTICAL PATTERNS</p>
                            <h2>Use a stack where items belong together.</h2>
                        </div>
                        <p>
                            Stacks are most useful for short, related groups. Larger page structure
                            may be easier to maintain with Bootstrap's grid system.
                        </p>
                    </div>
                    <div className={styles.patternGrid}>
                        <article className={styles.patternCard}>
                            <span>FORM ACTIONS</span>
                            <div className={styles.patternButtons}>
                                <i>Save</i>
                                <i>Cancel</i>
                            </div>
                            <h3>Vertical actions</h3>
                            <p>
                                Use a vstack when buttons should fill a narrow panel and remain easy
                                to tap.
                            </p>
                        </article>
                        <article className={styles.patternCard}>
                            <span>INLINE TOOLBAR</span>
                            <div className={styles.patternToolbar}>
                                <i>Filter</i>
                                <i>Sort</i>
                                <b>More</b>
                            </div>
                            <h3>Horizontal controls</h3>
                            <p>
                                Use an hstack to align related compact controls along one baseline.
                            </p>
                        </article>
                        <article className={styles.patternCard}>
                            <span>STATUS ROW</span>
                            <div className={styles.patternStatus}>
                                <i />
                                Synced<span>Just now</span>
                            </div>
                            <h3>Label and status</h3>
                            <p>
                                Use a gap for readable space and an auto margin to push status to
                                the far edge.
                            </p>
                        </article>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / RESPONSIVE AND ACCESSIBLE</p>
                            <h2>Keep the group usable when space gets tight.</h2>
                        </div>
                        <p>
                            A flex row can become too wide for a phone or zoomed content. Decide how
                            the group should adapt before it reaches that point.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Choose a sensible reading order</b>
                                    <small>Keep DOM order logical when items stack or wrap.</small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Use labels that explain each control</b>
                                    <small>
                                        Do not rely on an icon, divider, or position alone to
                                        explain meaning.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Use enough space between targets</b>
                                    <small>
                                        Interactive items need comfortable pointer and touch
                                        spacing.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Allow rows to reflow when needed</b>
                                    <small>
                                        Use responsive classes or a wrapping strategy for narrow
                                        containers.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Check flex gap browser support</b>
                                    <small>
                                        Bootstrap notes that old Safari versions before 14.5 lack
                                        flexbox gap support.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <aside className={styles.accessNote}>
                            <FiShield aria-hidden="true" />
                            <b>Keep layout and meaning separate.</b>
                            <p>
                                A vertical rule can visually divide items, but headings, labels, and
                                semantic structure should explain the relationship.
                            </p>
                        </aside>
                    </div>
                    <div className={styles.responsiveCompare}>
                        <div>
                            <span>WIDE VIEW / HSTACK</span>
                            <div>
                                <i>Filter</i>
                                <i>Newest</i>
                                <i>Apply</i>
                            </div>
                            <small>Short labels fit on a single row.</small>
                        </div>
                        <div>
                            <span>NARROW VIEW / VSTACK</span>
                            <div>
                                <i>Filter</i>
                                <i>Newest</i>
                                <i>Apply</i>
                            </div>
                            <small>Controls get room to wrap and remain readable.</small>
                        </div>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Choose a stack for each small layout.</h2>
                        </div>
                        <p>
                            Try to decide the direction and spacing first, then expand to compare
                            your answer.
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
                            <FiGrid aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Build a responsive settings panel.</h2>
                        <p>
                            Create three setting rows with a title, explanation, and action. On a
                            wide screen arrange the content in compact rows. On a narrow screen let
                            the actions move below the text without making the reading order
                            confusing.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE SOLUTION</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <ol>
                            <li>
                                Use one <code>vstack gap-3</code> for the list of setting rows.
                            </li>
                            <li>
                                Inside each row, use a responsive grid or flex container for the
                                description and action.
                            </li>
                            <li>
                                Use an <code>hstack gap-2</code> for a short icon and label that
                                should remain together.
                            </li>
                            <li>
                                Apply an auto margin only when it creates a clear separation, such
                                as pushing an action to the end of a wide row.
                            </li>
                            <li>
                                At small breakpoints, remove the auto margin or change the row into
                                a vertical layout.
                            </li>
                            <li>
                                Keep buttons labelled, preserve the natural DOM order, and test
                                keyboard focus and touch spacing.
                            </li>
                        </ol>
                        <p>
                            Use a grid instead of stacks when the layout needs multiple aligned
                            columns across many rows.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Stacks are a fast path to common flex layouts.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> Use <code>vstack</code> for a vertical
                            column of full-width children.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Use <code>hstack</code> for a centered
                            horizontal row.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Use <code>gap-*</code> utilities for
                            consistent spacing between children.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Use <code>ms-auto</code> to push one item
                            toward the end of a row.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Add a divider only when it helps, and
                            plan how rows adapt on narrow screens.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Helper topic navigation">
                    <NavLink to="/helpers/position">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowLeft aria-hidden="true" /> Position
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/helpers/stretched-link">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Stretched link <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default StacksPage;
