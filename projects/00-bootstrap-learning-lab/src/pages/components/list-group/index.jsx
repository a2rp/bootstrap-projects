import { useMemo, useState } from "react";
import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCheckCircle,
    FiCode,
    FiExternalLink,
    FiInfo,
    FiLayers,
    FiList,
    FiPlus,
    FiRefreshCw,
    FiTag,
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

const basicsCode = [
    '<ul class="list-group">',
    '  <li class="list-group-item">Read the brief</li>',
    '  <li class="list-group-item">Plan the layout</li>',
    '  <li class="list-group-item">Build the page</li>',
    "</ul>",
].join("\n");

const actionCode = [
    '<div class="list-group">',
    '  <button type="button"',
    '    class="list-group-item list-group-item-action active"',
    '    aria-current="true">',
    "    Project overview",
    "  </button>",
    '  <button type="button" class="list-group-item',
    '    list-group-item-action">Team members</button>',
    "</div>",
].join("\n");

const detailCode = [
    '<ul class="list-group">',
    '  <li class="list-group-item d-flex',
    '    justify-content-between align-items-center">',
    "    <span>Unread messages</span>",
    '    <span class="badge text-bg-primary rounded-pill">3</span>',
    "  </li>",
    '  <li class="list-group-item">',
    '    <h3 class="h6 mb-1">Release notes</h3>',
    '    <p class="mb-1">See what changed this week.</p>',
    '    <small class="text-body-secondary">Updated today</small>',
    "  </li>",
    "</ul>",
].join("\n");

const modifierCode = [
    '<ul class="list-group list-group-flush">',
    '  <li class="list-group-item">Edge-to-edge row</li>',
    "</ul>",
    "",
    '<ol class="list-group list-group-numbered">',
    '  <li class="list-group-item">First step</li>',
    '  <li class="list-group-item">Second step</li>',
    "</ol>",
    "",
    '<ul class="list-group list-group-horizontal-md">',
    '  <li class="list-group-item flex-fill">Design</li>',
    '  <li class="list-group-item flex-fill">Build</li>',
    "</ul>",
].join("\n");

const variantCode = [
    '<ul class="list-group">',
    '  <li class="list-group-item list-group-item-success">',
    "    Payment received",
    "  </li>",
    '  <li class="list-group-item list-group-item-warning">',
    "    Review is needed",
    "  </li>",
    '  <li class="list-group-item list-group-item-danger">',
    "    Payment failed",
    "  </li>",
    "</ul>",
].join("\n");

const checklistCode = [
    '<ul class="list-group">',
    '  <li class="list-group-item">',
    '    <input class="form-check-input me-2"',
    '      type="checkbox" id="task-one">',
    '    <label class="form-check-label" for="task-one">',
    "      Prepare the page outline",
    "    </label>",
    "  </li>",
    "</ul>",
].join("\n");

const tasks = [
    {
        id: 1,
        title: "Read the project brief",
        detail: "Confirm the audience and the main goal.",
        done: true,
        label: "DONE",
    },
    {
        id: 2,
        title: "Sketch the content order",
        detail: "Put the most useful information first.",
        done: false,
        label: "DESIGN",
    },
    {
        id: 3,
        title: "Build the first screen",
        detail: "Start with a small, responsive layout.",
        done: false,
        label: "NEXT",
    },
];

const exercises = [
    {
        question: "Which classes create the basic Bootstrap list group?",
        answer: "Put list-group on the parent and list-group-item on each child. A ul with li children is a natural choice for a plain, non-interactive collection.",
    },
    {
        question: "Should every list item use list-group-item-action?",
        answer: "No. Add the action class only to an item that the user can activate, such as a link or button. A plain information row should not look clickable.",
    },
    {
        question: "How do you show that a button item is the current selection?",
        answer: 'Add active and aria-current="true" to the selected button. When selection changes, update both together so the visual and accessible states stay in sync.',
    },
    {
        question: "What does list-group-flush change?",
        answer: "It removes the outer border and rounded corners, which helps a list sit edge-to-edge inside a card or another bordered surface.",
    },
    {
        question: "How can a list become horizontal only on medium screens and wider?",
        answer: "Use list-group-horizontal-md. It remains stacked below the medium breakpoint and switches to a row at that breakpoint. Horizontal list groups do not combine with the flush modifier.",
    },
    {
        question: "Is a badge enough to explain an unread count?",
        answer: "A number alone may be unclear. Include nearby text such as Unread messages, and ensure the count has enough contrast. Color should not be the only way to explain status.",
    },
];

const ListGroup = () => {
    const [checkedTasks, setCheckedTasks] = useState([1]);
    const [filter, setFilter] = useState("all");
    const visibleTasks = useMemo(
        () =>
            tasks.filter((task) => {
                if (filter === "done") return checkedTasks.includes(task.id);
                if (filter === "open") return !checkedTasks.includes(task.id);
                return true;
            }),
        [checkedTasks, filter],
    );

    const toggleTask = (taskId) => {
        setCheckedTasks((current) =>
            current.includes(taskId) ? current.filter((id) => id !== taskId) : [...current, taskId],
        );
    };

    const resetChecklist = () => {
        setCheckedTasks([1]);
        setFilter("all");
    };

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/components">Components</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">List group</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> COMPONENTS / LIST GROUP
                        </p>
                        <h1>Turn related information into a useful, scannable list.</h1>
                        <p className={styles.heroText}>
                            A Bootstrap list group gives related rows a shared structure. Use it for
                            navigation, tasks, settings, inboxes, and status summaries. Learn when a
                            row should be plain information and when it should behave like a
                            control.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#list-preview">
                                Try the checklist <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/components/list-group/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="A visual example of three related list rows"
                    >
                        <div className={styles.heroTop}>
                            <span>
                                <FiList aria-hidden="true" /> PROJECT CHECKLIST
                            </span>
                            <span>03 ITEMS</span>
                        </div>
                        <div className={styles.heroItem}>
                            <span className={styles.heroDone}>
                                <FiCheck aria-hidden="true" />
                            </span>
                            <span>
                                <b>Read the project brief</b>
                                <small>Understand the goal</small>
                            </span>
                            <span className={styles.heroState}>DONE</span>
                        </div>
                        <div className={styles.heroItemActive}>
                            <span className={styles.heroIndex}>02</span>
                            <span>
                                <b>Sketch the content order</b>
                                <small>Choose the next task</small>
                            </span>
                            <FiArrowRight aria-hidden="true" />
                        </div>
                        <div className={styles.heroItem}>
                            <span className={styles.heroIndex}>03</span>
                            <span>
                                <b>Build the first screen</b>
                                <small>Keep the layout responsive</small>
                            </span>
                            <span className={styles.heroState}>NEXT</span>
                        </div>
                        <div className={styles.heroCaption}>
                            <span className={styles.heroDot} /> ONE COMPONENT / MANY PATTERNS
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>A list group organizes siblings, it does not choose their behavior.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            The <code>.list-group</code> class gives a parent a shared border,
                            rounded corners, and a connected stack of rows. Add{" "}
                            <code>.list-group-item</code> to each row. The content can be a label, a
                            status, a short description, a checkbox, or a control.
                        </p>
                        <p>
                            Choose the HTML element from the job. Use <code>ul</code> and{" "}
                            <code>li</code> for a collection, <code>ol</code> when order matters,{" "}
                            <code>a</code> for navigation, and <code>button</code> for an in-place
                            action. Bootstrap styles the pattern; your app still needs to provide
                            the behavior.
                        </p>
                    </div>
                    <div className={styles.anatomy}>
                        <span>
                            <b>list-group</b>
                            <small>shared container</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>list-group-item</b>
                            <small>one related row</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>semantic element</b>
                            <small>meaningful behavior</small>
                        </span>
                    </div>
                </section>

                <section className={styles.previewSection} id="list-preview">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>LIVE PREVIEW / MINI TASK LIST</p>
                            <h2>Check tasks and filter the list.</h2>
                        </div>
                        <p>
                            This small React demo shows that list rows can contain real controls.
                            Check a task, switch the filter, and watch the visible list update. The
                            example is custom-styled for this lesson; the code samples below show
                            Bootstrap's class names.
                        </p>
                    </div>
                    <div className={styles.demoSurface}>
                        <div className={styles.demoHeader}>
                            <div>
                                <span className={styles.demoIcon}>
                                    <FiList aria-hidden="true" />
                                </span>
                                <span>
                                    <b>Launch checklist</b>
                                    <small>
                                        {checkedTasks.length} of {tasks.length} tasks complete
                                    </small>
                                </span>
                            </div>
                            <button
                                className={styles.resetButton}
                                type="button"
                                onClick={resetChecklist}
                            >
                                <FiRefreshCw aria-hidden="true" /> Reset
                            </button>
                        </div>
                        <div
                            className={styles.filterBar}
                            role="group"
                            aria-label="Filter checklist tasks"
                        >
                            {[
                                { id: "all", label: "All tasks" },
                                { id: "open", label: "To do" },
                                { id: "done", label: "Completed" },
                            ].map((option) => (
                                <button
                                    key={option.id}
                                    type="button"
                                    className={
                                        filter === option.id
                                            ? styles.filterActive
                                            : styles.filterButton
                                    }
                                    aria-pressed={filter === option.id}
                                    onClick={() => setFilter(option.id)}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                        <ul className={styles.taskList}>
                            {visibleTasks.map((task) => {
                                const isDone = checkedTasks.includes(task.id);
                                return (
                                    <li
                                        className={isDone ? styles.taskDone : styles.taskItem}
                                        key={task.id}
                                    >
                                        <label className={styles.taskLabel}>
                                            <input
                                                type="checkbox"
                                                checked={isDone}
                                                onChange={() => toggleTask(task.id)}
                                                aria-label={`${isDone ? "Mark incomplete" : "Complete"}: ${task.title}`}
                                            />
                                            <span className={styles.taskText}>
                                                <b>{task.title}</b>
                                                <small>{task.detail}</small>
                                            </span>
                                        </label>
                                        <span
                                            className={
                                                isDone ? styles.statusDone : styles.statusTag
                                            }
                                        >
                                            {isDone ? "DONE" : task.label}
                                        </span>
                                    </li>
                                );
                            })}
                            {visibleTasks.length === 0 && (
                                <li className={styles.emptyState}>
                                    <FiCheckCircle aria-hidden="true" />
                                    <span>
                                        No tasks in this filter. Mark a task complete or choose All
                                        tasks.
                                    </span>
                                </li>
                            )}
                        </ul>
                        <div className={styles.demoFoot}>
                            <FiInfo aria-hidden="true" />
                            <span>
                                Each checkbox has a label. The row's status is also written as text,
                                not shown by color alone.
                            </span>
                        </div>
                    </div>
                    <CodeBlock label="Plain, non-interactive list">{basicsCode}</CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Use a button or link for an actionable row. Do not add hover or pointer
                            styling to plain text rows, because that suggests an action that does
                            not exist.
                        </p>
                    </div>
                </section>

                <section className={styles.actionSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / CHOOSE THE ROW BEHAVIOR</p>
                            <h2>Interactive rows need interactive HTML.</h2>
                        </div>
                        <p>
                            Navigation rows should be links. An action that changes the current
                            screen without navigating should be a button. Add the action modifier to
                            enable interaction styling.
                        </p>
                    </div>
                    <div className={styles.actionGrid}>
                        <article className={styles.actionCard}>
                            <span className={styles.actionIcon}>
                                <FiExternalLink aria-hidden="true" />
                            </span>
                            <div>
                                <b>Link item</b>
                                <p>
                                    Move to a route, document, or section. Use a real href so
                                    open-in-new-tab and copy-link behavior work.
                                </p>
                                <code>
                                    &lt;a class=&quot;list-group-item
                                    list-group-item-action&quot;&gt;
                                </code>
                            </div>
                        </article>
                        <article className={styles.actionCard}>
                            <span className={styles.actionIcon}>
                                <FiCheck aria-hidden="true" />
                            </span>
                            <div>
                                <b>Button item</b>
                                <p>
                                    Run an action in the current view, such as selecting a filter or
                                    opening a detail panel.
                                </p>
                                <code>
                                    &lt;button type=&quot;button&quot; class=&quot;list-group-item
                                    list-group-item-action&quot;&gt;
                                </code>
                            </div>
                        </article>
                    </div>
                    <CodeBlock label="Actionable list group with selected state">
                        {actionCode}
                    </CodeBlock>
                    <div className={styles.usageCallout}>
                        <FiCheckCircle aria-hidden="true" />
                        <p>
                            When a row is selected, pair the visual <code>.active</code> class with
                            an accessible state such as <code>aria-current=&quot;true&quot;</code>.
                            Keep the selected state updated when the user chooses another row.
                        </p>
                    </div>
                </section>

                <section className={styles.patternSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / COMPOSE A ROW</p>
                            <h2>Rows can carry a little more context.</h2>
                        </div>
                        <p>
                            Use the layout utilities you already know to align headings, helper
                            text, timestamps, and badges. Keep each row concise so people can scan
                            the collection quickly.
                        </p>
                    </div>
                    <div className={styles.patternGrid}>
                        <article className={styles.patternCard}>
                            <div className={styles.patternLabel}>
                                <FiTag aria-hidden="true" /> COUNT BADGE
                            </div>
                            <div className={styles.badgePreview}>
                                <span>Unread messages</span>
                                <b>3</b>
                            </div>
                            <p>
                                Pair the count with a clear label. A badge without context can be
                                hard to understand.
                            </p>
                        </article>
                        <article className={styles.patternCard}>
                            <div className={styles.patternLabel}>
                                <FiLayers aria-hidden="true" /> CUSTOM CONTENT
                            </div>
                            <div className={styles.customPreview}>
                                <b>Release notes</b>
                                <span>New improvements are ready to review.</span>
                                <small>Updated today</small>
                            </div>
                            <p>
                                Headings and descriptions make useful rows for notifications,
                                activity, and summaries.
                            </p>
                        </article>
                    </div>
                    <CodeBlock label="Badge and custom content">{detailCode}</CodeBlock>
                </section>

                <section className={styles.modifierSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / CHANGE THE SHAPE</p>
                            <h2>Use modifiers for a different layout.</h2>
                        </div>
                        <p>
                            Modifiers adjust the whole group. Choose one based on the surrounding
                            layout, then verify the result at narrow widths.
                        </p>
                    </div>
                    <div className={styles.modifierGrid}>
                        <article className={styles.modifierCard}>
                            <span className={styles.modifierNumber}>A</span>
                            <h3>Flush</h3>
                            <p>
                                Remove the outer border and corner radius when the list sits inside
                                a card or panel.
                            </p>
                            <code>list-group-flush</code>
                        </article>
                        <article className={styles.modifierCard}>
                            <span className={styles.modifierNumber}>B</span>
                            <h3>Numbered</h3>
                            <p>
                                Use an ordered list and let Bootstrap display a sequence number for
                                each row.
                            </p>
                            <code>list-group-numbered</code>
                        </article>
                        <article className={styles.modifierCard}>
                            <span className={styles.modifierNumber}>C</span>
                            <h3>Horizontal</h3>
                            <p>
                                Place rows side by side. Responsive suffixes such as{" "}
                                <code>-md</code> switch at a breakpoint.
                            </p>
                            <code>list-group-horizontal-md</code>
                        </article>
                    </div>
                    <CodeBlock label="Flush, numbered, and responsive horizontal groups">
                        {modifierCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Bootstrap documents horizontal and flush as separate layout choices. For
                            a narrow screen, a vertical list is often easier to scan and operate.
                        </p>
                    </div>
                </section>

                <section className={styles.variantSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / COMMUNICATE STATUS</p>
                            <h2>Variants can reinforce a message.</h2>
                        </div>
                        <p>
                            Context classes provide familiar status colors, such as success,
                            warning, and danger. Keep the words visible too, since color by itself
                            does not explain what happened.
                        </p>
                    </div>
                    <div className={styles.statusPreview}>
                        <div className={styles.statusRow}>
                            <span className={styles.statusMark}>
                                <FiCheck aria-hidden="true" />
                            </span>
                            <span>
                                <b>Payment received</b>
                                <small>The receipt is ready.</small>
                            </span>
                            <em>SUCCESS</em>
                        </div>
                        <div className={styles.statusRow}>
                            <span className={styles.statusMarkWarning}>
                                <FiInfo aria-hidden="true" />
                            </span>
                            <span>
                                <b>Review is needed</b>
                                <small>Check the billing address.</small>
                            </span>
                            <em>WARNING</em>
                        </div>
                        <div className={styles.statusRow}>
                            <span className={styles.statusMarkDanger}>
                                <FiInfo aria-hidden="true" />
                            </span>
                            <span>
                                <b>Payment failed</b>
                                <small>Update the payment method.</small>
                            </span>
                            <em>ERROR</em>
                        </div>
                    </div>
                    <CodeBlock label="Contextual status items">{variantCode}</CodeBlock>
                </section>

                <section className={styles.checklistSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / CHECKBOXES AND RADIOS</p>
                            <h2>Make the whole choice easy to understand.</h2>
                        </div>
                        <p>
                            Use a matching label for each input. A label lets users click the text
                            and gives assistive technology a readable name for the control.
                        </p>
                    </div>
                    <div className={styles.checkGrid}>
                        <div className={styles.checkCopy}>
                            <span className={styles.checkIcon}>
                                <FiCheckCircle aria-hidden="true" />
                            </span>
                            <h3>Checklist rows</h3>
                            <p>
                                Checkboxes are for independent choices. A user may complete several
                                tasks at once, so each checkbox toggles on its own.
                            </p>
                            <ul>
                                <li>Give every input a unique id.</li>
                                <li>Match each label's for value to that id.</li>
                                <li>Use React state when the page owns the checklist.</li>
                            </ul>
                        </div>
                        <CodeBlock label="A labeled checkbox inside a list item">
                            {checklistCode}
                        </CodeBlock>
                    </div>
                    <div className={styles.radioTip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            For a single choice among several options, use radio inputs with the
                            same name. Do not use checkboxes when exactly one option must be
                            selected.
                        </p>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check the choices behind the component.</h2>
                        </div>
                        <p>
                            Try each question before opening its answer. These checks focus on
                            semantics and selection, not memorizing class names alone.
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
                                    <FiPlus aria-hidden="true" />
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
                        <h2>Make a compact notification inbox.</h2>
                        <p>
                            Create three list items: one unread message with a count badge, one read
                            message with a timestamp, and one actionable button that marks a message
                            as read. Include a heading and description in each row.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE ANSWER</span>
                            <FiCheckCircle aria-hidden="true" />
                        </div>
                        <ol>
                            <li>
                                Start with a <code>ul.list-group</code> and give every row{" "}
                                <code>list-group-item</code>.
                            </li>
                            <li>
                                Use a nested flex row to place the message label and badge at
                                opposite ends.
                            </li>
                            <li>
                                Use a semantic <code>button</code> with{" "}
                                <code>list-group-item-action</code> for the mark-as-read action.
                            </li>
                            <li>
                                Keep the unread state as visible text or a labeled badge, not color
                                alone.
                            </li>
                            <li>
                                In React, store each message's read state in component state and
                                update it on click.
                            </li>
                        </ol>
                        <p>
                            The key idea is to keep the list structure, item content, and action
                            behavior clear and separate.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Pick the right row, then compose it.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> Use list-group and list-group-item for
                            the shared structure.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Choose li, a, or button based on the
                            row's actual purpose.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Use modifiers for flush, numbered,
                            horizontal, active, and contextual states.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Pair controls with labels and status
                            colors with readable text.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Component topic navigation">
                    <NavLink to="/components/dropdowns">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowRight aria-hidden="true" /> Dropdowns
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/components/modal">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Modal <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default ListGroup;
