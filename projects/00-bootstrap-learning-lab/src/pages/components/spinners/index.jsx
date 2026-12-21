import { useEffect, useState } from "react";
import {
    FiActivity,
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiInfo,
    FiLayers,
    FiLoader,
    FiRefreshCw,
    FiShield,
    FiZap,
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

const borderCode = [
    '<div class="spinner-border" role="status">',
    '  <span class="visually-hidden">Loading profile</span>',
    "</div>",
    "",
    "<!-- Use a text color utility to change the color -->",
    '<div class="spinner-border text-primary" role="status">',
    '  <span class="visually-hidden">Loading profile</span>',
    "</div>",
].join("\n");

const growCode = [
    '<div class="spinner-grow text-success" role="status">',
    '  <span class="visually-hidden">Loading results</span>',
    "</div>",
    "",
    "<!-- Small variants fit in compact controls -->",
    '<div class="spinner-border spinner-border-sm" role="status">',
    '  <span class="visually-hidden">Loading</span>',
    "</div>",
    '<div class="spinner-grow spinner-grow-sm" role="status">',
    '  <span class="visually-hidden">Loading</span>',
    "</div>",
].join("\n");

const buttonCode = [
    '<button class="btn btn-primary" type="button" disabled',
    '  aria-label="Saving changes">',
    '  <span class="spinner-border spinner-border-sm"',
    '    aria-hidden="true"></span>',
    '  <span class="visually-hidden" role="status">',
    "    Saving changes",
    "  </span>",
    "</button>",
].join("\n");

const exercises = [
    {
        question: "What are Bootstrap spinners made from?",
        answer: "Bootstrap spinners are built with HTML and CSS. Their animations do not require JavaScript, but your application needs JavaScript or framework state to decide when to show or hide them.",
    },
    {
        question: "What is the difference between spinner-border and spinner-grow?",
        answer: "The border spinner rotates a ring. The grow spinner expands and contracts. Pick the visual that fits the interface and keep the loading explanation clear either way.",
    },
    {
        question: "How do you change a border spinner's color?",
        answer: "Use a text color utility such as text-primary or text-success. The border spinner uses currentColor and keeps a transparent part of its border, so a border-color utility can overwrite that transparent edge.",
    },
    {
        question: "How do you make a spinner smaller?",
        answer: "Add spinner-border-sm to a border spinner or spinner-grow-sm to a grow spinner. For another size, set width and height through a custom class or CSS variables.",
    },
    {
        question: "What text should a screen reader hear?",
        answer: "Include a concise, visually hidden status such as Loading search results or Saving changes. A generic Loading label can be unclear when more than one task is on screen.",
    },
    {
        question: "When should a spinner be placed inside a button?",
        answer: "Use it when the button action is processing. Usually disable the button while duplicate submissions would be harmful, keep its accessible name useful, and restore it when the operation finishes.",
    },
    {
        question: "Is a spinner always the best loading treatment?",
        answer: "No. A spinner indicates activity but does not show a measurable completion value. Use a progress bar when you know progress, a skeleton when the content shape is predictable, and a spinner for brief indeterminate work.",
    },
    {
        question: "Why should loading feedback not disappear too quickly?",
        answer: "Very brief flashes can distract and may be hard to perceive. Avoid showing a spinner for work that completes immediately unless it prevents a confusing state change; for longer work, show a clear status and a way to recover from failure.",
    },
];

const colors = [
    { name: "Ocean", value: "ocean", className: "colorOcean" },
    { name: "Forest", value: "forest", className: "colorForest" },
    { name: "Coral", value: "coral", className: "colorCoral" },
    { name: "Plum", value: "plum", className: "colorPlum" },
];

const SpinnersPage = () => {
    const [kind, setKind] = useState("border");
    const [size, setSize] = useState("regular");
    const [color, setColor] = useState("ocean");
    const [loading, setLoading] = useState(false);
    const selectedColorClass = styles[colors.find((item) => item.value === color).className];

    useEffect(() => {
        if (!loading) return undefined;
        const timer = window.setTimeout(() => setLoading(false), 1800);
        return () => window.clearTimeout(timer);
    }, [loading]);

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/components">Components</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Spinners</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> COMPONENTS / SPINNERS
                        </p>
                        <h1>Show that work is happening while people wait.</h1>
                        <p className={styles.heroText}>
                            Bootstrap spinners are compact indicators for indeterminate loading.
                            Learn border and grow types, color and size utilities, button feedback,
                            accessible status text, and when progress bars or skeletons fit better.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#spinner-preview">
                                Try the spinner lab <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/components/spinners/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Illustration of a loading task with a compact spinner"
                    >
                        <div className={styles.heroTop}>
                            <span>
                                <i /> STUDIO / EXPORTING
                            </span>
                            <FiActivity aria-hidden="true" />
                        </div>
                        <div className={styles.heroTask}>
                            <span className={styles.heroSpinner} />
                            <div>
                                <b>Preparing your workspace</b>
                                <small>Loading project details</small>
                            </div>
                            <span className={styles.heroPulse} />
                        </div>
                        <div className={styles.heroTask}>
                            <span className={styles.heroSpinnerGrow} />
                            <div>
                                <b>Checking your files</b>
                                <small>One moment please</small>
                            </div>
                            <span className={styles.heroPulse} />
                        </div>
                        <div className={styles.heroFoot}>
                            <span>STATUS / CLEAR / TEMPORARY</span>
                            <FiZap aria-hidden="true" />
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>A small signal for work without a known percentage.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            A spinner tells people that an action or region is busy. It is
                            indeterminate: it does not say how much work remains or when the task
                            will finish.
                        </p>
                        <p>
                            Use it for brief waits such as saving, refreshing, or submitting a
                            request. If you can calculate completion, use a progress bar. If the
                            layout is known and content is loading, a skeleton can hold the page
                            shape. A spinner should be paired with an accessible status message and
                            a sensible completion or error state.
                        </p>
                    </div>
                    <div className={styles.anatomy}>
                        <span>
                            <b>Activity begins</b>
                            <small>Show the waiting state</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>Spinner appears</b>
                            <small>Signal ongoing work</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>Result replaces it</b>
                            <small>Success, content, or error</small>
                        </span>
                    </div>
                </section>

                <section className={styles.previewSection} id="spinner-preview">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>LIVE PREVIEW / SPINNER LAB</p>
                            <h2>Change the animation, size, and color.</h2>
                        </div>
                        <p>
                            These controls render a small React preview. Bootstrap component markup
                            appears in the examples below; the preview uses page-specific CSS so the
                            lesson can be tested independently.
                        </p>
                    </div>
                    <div className={styles.demoSurface}>
                        <div className={styles.demoToolbar}>
                            <span>
                                <span className={styles.liveDot} /> ASSET WORKSPACE
                            </span>
                            <span>LOADING INDICATOR</span>
                        </div>
                        <div className={styles.demoBody}>
                            <div className={styles.previewCard}>
                                <div className={styles.previewHeading}>
                                    <span className={styles.previewIcon}>
                                        <FiLayers aria-hidden="true" />
                                    </span>
                                    <div>
                                        <small>FILE TRANSFER</small>
                                        <b>Project assets</b>
                                    </div>
                                    <span className={styles.previewBadge}>IN PROGRESS</span>
                                </div>
                                <div className={styles.spinnerStage}>
                                    {loading ? (
                                        <span
                                            className={`${styles.previewSpinner} ${kind === "grow" ? styles.grow : styles.border} ${selectedColorClass} ${size === "small" ? styles.small : ""}`}
                                            role="status"
                                            aria-label="Loading project assets"
                                        >
                                            <span className={styles.srOnly}>
                                                Loading project assets
                                            </span>
                                        </span>
                                    ) : (
                                        <span
                                            className={`${styles.idleIcon} ${selectedColorClass}`}
                                        >
                                            <FiCheck aria-hidden="true" />
                                        </span>
                                    )}
                                    <p>
                                        {loading
                                            ? "Fetching project files"
                                            : "Ready to load project files"}
                                    </p>
                                </div>
                                <div className={styles.previewSettings}>
                                    <fieldset>
                                        <legend>Style</legend>
                                        <button
                                            type="button"
                                            aria-pressed={kind === "border"}
                                            className={
                                                kind === "border" ? styles.settingActive : ""
                                            }
                                            onClick={() => setKind("border")}
                                        >
                                            Border ring
                                        </button>
                                        <button
                                            type="button"
                                            aria-pressed={kind === "grow"}
                                            className={kind === "grow" ? styles.settingActive : ""}
                                            onClick={() => setKind("grow")}
                                        >
                                            Growing dot
                                        </button>
                                    </fieldset>
                                    <fieldset>
                                        <legend>Size</legend>
                                        <button
                                            type="button"
                                            aria-pressed={size === "small"}
                                            className={size === "small" ? styles.settingActive : ""}
                                            onClick={() => setSize("small")}
                                        >
                                            Small
                                        </button>
                                        <button
                                            type="button"
                                            aria-pressed={size === "regular"}
                                            className={
                                                size === "regular" ? styles.settingActive : ""
                                            }
                                            onClick={() => setSize("regular")}
                                        >
                                            Regular
                                        </button>
                                    </fieldset>
                                    <label htmlFor="spinner-color">
                                        Color
                                        <select
                                            id="spinner-color"
                                            value={color}
                                            onChange={(event) => setColor(event.target.value)}
                                        >
                                            {colors.map((item) => (
                                                <option value={item.value} key={item.value}>
                                                    {item.name}
                                                </option>
                                            ))}
                                        </select>
                                    </label>
                                </div>
                                <button
                                    type="button"
                                    className={styles.actionButton}
                                    disabled={loading}
                                    aria-label={
                                        loading ? "Loading project assets" : "Load project assets"
                                    }
                                    onClick={() => setLoading(true)}
                                >
                                    {loading ? (
                                        <>
                                            <span
                                                className={`${styles.buttonSpinner} ${kind === "grow" ? styles.grow : styles.border} ${selectedColorClass}`}
                                                aria-hidden="true"
                                            />
                                            <span className={styles.srOnly} role="status">
                                                Loading project assets
                                            </span>
                                        </>
                                    ) : (
                                        <>
                                            <FiRefreshCw aria-hidden="true" /> Load assets
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                        <div className={styles.demoFooter}>
                            <span>
                                <FiShield aria-hidden="true" /> The button shows a spinner only
                                while its action runs.
                            </span>
                            <span>{loading ? "BUSY" : "IDLE"}</span>
                        </div>
                    </div>
                    <CodeBlock label="Border spinner with a task-specific status">
                        {borderCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Bootstrap's examples use role=&quot;status&quot; with visually hidden
                            text. Describe the task, such as Loading project assets, rather than
                            exposing an unlabeled animated shape.
                        </p>
                    </div>
                </section>

                <section className={styles.typesSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / SPINNER TYPES</p>
                            <h2>Choose a ring or a growing indicator.</h2>
                        </div>
                        <p>
                            Both variants are CSS animations and accept currentColor. Add a text
                            color utility to recolor them while keeping the rest of the design
                            system intact.
                        </p>
                    </div>
                    <div className={styles.typeGrid}>
                        <article>
                            <span className={`${styles.typeSpinner} ${styles.typeBorder}`} />
                            <div>
                                <b>Border</b>
                                <p>A rotating ring is a familiar, low-detail loading indicator.</p>
                                <code>spinner-border</code>
                            </div>
                        </article>
                        <article>
                            <span className={`${styles.typeSpinner} ${styles.typeGrow}`} />
                            <div>
                                <b>Grow</b>
                                <p>A circle expands and fades instead of rotating a ring.</p>
                                <code>spinner-grow</code>
                            </div>
                        </article>
                    </div>
                    <CodeBlock label="Grow spinner and compact variants">{growCode}</CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            The spinner element is presentational. Include a meaningful status for
                            assistive technology and use the small modifiers when placing a spinner
                            beside text or in a compact button.
                        </p>
                    </div>
                </section>

                <section className={styles.appearanceSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / COLOR, SIZE, AND ALIGNMENT</p>
                            <h2>Fit the spinner into its surrounding control.</h2>
                        </div>
                        <p>
                            Spinners inherit text color and use rem-based sizing. Use text color
                            utilities, the small modifier, or custom width and height rules when
                            needed.
                        </p>
                    </div>
                    <div className={styles.appearanceDemo}>
                        <div>
                            <span className={styles.appearanceBlue} />
                            <b>Primary</b>
                            <code>text-primary</code>
                        </div>
                        <div>
                            <span className={styles.appearanceGreen} />
                            <b>Success</b>
                            <code>text-success</code>
                        </div>
                        <div>
                            <span className={styles.appearanceOrange} />
                            <b>Warning</b>
                            <code>text-warning</code>
                        </div>
                        <div>
                            <span className={styles.appearancePurple} />
                            <b>Custom</b>
                            <code>text-* utility</code>
                        </div>
                    </div>
                    <div className={styles.sizeCompare}>
                        <div>
                            <span className={`${styles.sizeSpinner} ${styles.sizeSmall}`} />
                            <b>Small</b>
                            <code>spinner-border-sm</code>
                        </div>
                        <div>
                            <span className={`${styles.sizeSpinner} ${styles.sizeRegular}`} />
                            <b>Default</b>
                            <code>spinner-border</code>
                        </div>
                        <div>
                            <span className={`${styles.sizeSpinner} ${styles.sizeLarge}`} />
                            <b>Custom large</b>
                            <code>width and height</code>
                        </div>
                    </div>
                    <div className={styles.usageCallout}>
                        <FiCheck aria-hidden="true" />
                        <p>
                            For a border spinner, use text color utilities instead of border-color
                            utilities. A border-color rule can overwrite the transparent side that
                            creates the ring effect.
                        </p>
                    </div>
                </section>

                <section className={styles.buttonSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / BUTTON FEEDBACK</p>
                            <h2>Keep the action's state obvious.</h2>
                        </div>
                        <p>
                            When a button starts a request, show activity within the button and
                            prevent accidental duplicate activation when needed. Keep its accessible
                            name meaningful while the visual label changes.
                        </p>
                    </div>
                    <div className={styles.buttonDemo}>
                        <div>
                            <small>READY</small>
                            <button type="button">
                                <FiZap aria-hidden="true" /> Publish changes
                            </button>
                        </div>
                        <FiArrowRight aria-hidden="true" />
                        <div>
                            <small>PROCESSING</small>
                            <button type="button" disabled>
                                <span className={styles.buttonExampleSpinner} aria-hidden="true" />
                                <span className={styles.srOnly} role="status">
                                    Publishing changes
                                </span>
                            </button>
                        </div>
                        <FiArrowRight aria-hidden="true" />
                        <div>
                            <small>DONE</small>
                            <button type="button" className={styles.doneButton}>
                                <FiCheck aria-hidden="true" /> Published
                            </button>
                        </div>
                    </div>
                    <CodeBlock label="Show only the spinner visually while keeping a status">
                        {buttonCode}
                    </CodeBlock>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Disable a control only when it should not accept another activation.
                            Restore the button or show an error if the request fails. Do not leave
                            an infinite spinner as the only feedback after a failed operation.
                        </p>
                    </div>
                </section>

                <section className={styles.placementSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / ALIGNMENT AND PLACEMENT</p>
                            <h2>Place the indicator where the waiting happens.</h2>
                        </div>
                        <p>
                            A spinner can sit in a button, beside a short status, centered in a
                            panel, or inline with a label. Keep the loading message close to the
                            region that is busy.
                        </p>
                    </div>
                    <div className={styles.placementGrid}>
                        <article>
                            <span className={styles.placementIcon}>
                                <FiLayers aria-hidden="true" />
                            </span>
                            <b>Inside a panel</b>
                            <p>
                                Center the spinner in a busy region and provide a status for that
                                region.
                            </p>
                            <code>flex + justify-content-center</code>
                        </article>
                        <article>
                            <span className={styles.placementIcon}>
                                <FiArrowRight aria-hidden="true" />
                            </span>
                            <b>Beside a label</b>
                            <p>
                                Use a small spinner next to concise text for a compact inline
                                status.
                            </p>
                            <code>spinner-border-sm</code>
                        </article>
                        <article>
                            <span className={styles.placementIcon}>
                                <FiZap aria-hidden="true" />
                            </span>
                            <b>Inside an action</b>
                            <p>
                                Keep the task status associated with the button during processing.
                            </p>
                            <code>disabled button + status</code>
                        </article>
                    </div>
                </section>

                <section className={styles.motionSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / MOTION AND WAITING</p>
                            <h2>Use motion calmly and only while it is useful.</h2>
                        </div>
                        <p>
                            Bootstrap's spinner animation responds to prefers-reduced-motion.
                            Loading indicators should remain calm, avoid flashing, and stop when the
                            request finishes.
                        </p>
                    </div>
                    <div className={styles.motionGrid}>
                        <article>
                            <span className={styles.motionIcon}>
                                <FiActivity aria-hidden="true" />
                            </span>
                            <b>Indeterminate work</b>
                            <p>
                                A spinner fits when duration is unknown and the task is still
                                active.
                            </p>
                        </article>
                        <article>
                            <span className={styles.motionIcon}>
                                <FiLayers aria-hidden="true" />
                            </span>
                            <b>Known completion</b>
                            <p>Use a progress bar when you can report a meaningful percentage.</p>
                        </article>
                        <article>
                            <span className={styles.motionIcon}>
                                <FiShield aria-hidden="true" />
                            </span>
                            <b>Predictable content</b>
                            <p>
                                Use a skeleton when you know the shape of content arriving into a
                                page.
                            </p>
                        </article>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            For short actions, avoid flashing a spinner for a tiny fraction of a
                            second if that creates visual flicker. For longer work, keep status
                            updates clear and provide cancellation or retry when the task allows it.
                        </p>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>06 / ACCESSIBILITY</p>
                            <h2>Give the animation a name and a finished state.</h2>
                        </div>
                        <p>
                            A spinner alone communicates little to someone who cannot see it.
                            Announce a concise status and make sure users learn when the task
                            completes or fails.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Add role=&quot;status&quot;</b>
                                    <small>Use a status live region for the loading message.</small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Hide decorative motion</b>
                                    <small>
                                        Use aria-hidden on a spinner when a separate status
                                        describes it.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Name the task</b>
                                    <small>Say what is loading, saving, or being submitted.</small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Preserve a useful button name</b>
                                    <small>
                                        Keep the action understandable while its visual spinner is
                                        shown.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Report the outcome</b>
                                    <small>Replace loading with success or error feedback.</small>
                                </span>
                            </div>
                        </div>
                        <div className={styles.accessNote}>
                            <FiShield aria-hidden="true" />
                            <span>
                                <b>One status is enough.</b>
                                <small>
                                    Do not expose several decorative spinners as separate unnamed
                                    status messages. Announce the affected task or region once.
                                </small>
                            </span>
                        </div>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Pick a loading treatment that fits.</h2>
                        </div>
                        <p>Try each question, then expand it for a suggested answer.</p>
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
                            <FiLoader aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Add a spinner to a save button.</h2>
                        <p>
                            Make a button that saves a profile. While saving, show only a small
                            spinner visually, prevent repeat submissions, and announce the task.
                            Then show success or an error.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE ANSWER</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <ol>
                            <li>
                                Track idle, saving, success, and error states in application state.
                            </li>
                            <li>
                                When the user submits, switch to saving and disable the button if
                                duplicate saves would be harmful.
                            </li>
                            <li>
                                Render a small spinner inside the button with
                                aria-hidden=&quot;true&quot; while saving.
                            </li>
                            <li>
                                Provide a concise status such as Saving profile in a
                                role=&quot;status&quot; element.
                            </li>
                            <li>
                                When the request succeeds, replace the spinner with a success label
                                or message.
                            </li>
                            <li>
                                If it fails, stop the spinner, explain the error, and provide a
                                retry path.
                            </li>
                        </ol>
                        <p>
                            Do not display a percentage unless the save operation reports measurable
                            progress.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>A clear signal during a real wait.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> Use spinner-border or spinner-grow for
                            indeterminate loading.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Recolor with text utilities, resize with
                            small modifiers or custom CSS.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Add a task-specific accessible status and
                            hide decorative spinner shapes.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> In buttons, manage duplicate activation
                            and show success or failure afterward.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Prefer progress bars for measured work
                            and skeletons for known content shapes.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Component topic navigation">
                    <NavLink to="/components/scrollspy">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowLeft aria-hidden="true" /> Scrollspy
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/components/toasts">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Toasts <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default SpinnersPage;
