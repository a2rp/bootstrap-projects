import { useEffect, useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiBell,
    FiCheck,
    FiClock,
    FiCode,
    FiExternalLink,
    FiInfo,
    FiLayers,
    FiMessageSquare,
    FiPlus,
    FiShield,
    FiX,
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

const basicCode = [
    '<div class="toast" role="status" aria-live="polite" aria-atomic="true">',
    '  <div class="toast-header">',
    '    <strong class="me-auto">Saved</strong>',
    "    <small>just now</small>",
    '    <button type="button" class="btn-close"',
    '      data-bs-dismiss="toast" aria-label="Close"></button>',
    "  </div>",
    '  <div class="toast-body">Your changes are ready.</div>',
    "</div>",
].join("\n");

const triggerCode = [
    'const toastElement = document.querySelector("#saveToast")',
    "const toast = bootstrap.Toast.getOrCreateInstance(toastElement, {",
    "  delay: 5000,",
    "  autohide: true",
    "})",
    "",
    'saveButton.addEventListener("click", async () => {',
    "  await saveChanges()",
    "  toast.show()",
    "})",
].join("\n");

const stackCode = [
    '<div class="toast-container position-fixed bottom-0 end-0 p-3">',
    '  <div class="toast" role="status" aria-live="polite"',
    '    aria-atomic="true">',
    '    <div class="toast-body">Profile saved.</div>',
    "  </div>",
    '  <div class="toast" role="status" aria-live="polite"',
    '    aria-atomic="true">',
    '    <div class="toast-body">Preferences updated.</div>',
    "  </div>",
    "</div>",
].join("\n");

const exercises = [
    {
        question: "What is a toast useful for?",
        answer: "A toast is a compact, temporary notification that reports an event without taking the user away from the current page. Examples include a saved preference or a completed background action.",
    },
    {
        question: "Does a Bootstrap toast show itself automatically?",
        answer: "No. Toasts are opt-in. Initialize the toast and call its show method when the related event happens. The React demo on this page uses React state and timers for its own preview.",
    },
    {
        question: "What does autohide do?",
        answer: "When enabled, the toast hides after its delay. Bootstrap uses autohide by default. Set autohide to false when users need enough time to read or act, and include a clear close control.",
    },
    {
        question: "Should every toast use role=alert?",
        answer: "No. Use a polite status for routine updates that should not interrupt. Reserve assertive announcements for urgent information that needs immediate attention, and avoid flooding the screen reader with repeated alerts.",
    },
    {
        question: "Why add aria-atomic=true?",
        answer: "It asks assistive technology to announce the complete changed message instead of only the changed fragment. This is useful when the toast contains a label and a body that together explain the event.",
    },
    {
        question: "How can several notifications be displayed?",
        answer: "Place them in a toast container and stack them with spacing. Keep the stack near a predictable viewport edge, limit how many appear at once, and avoid covering important controls.",
    },
    {
        question: "When should a message be persistent instead?",
        answer: "Use an inline message or dialog for errors that block progress, decisions requiring a response, or information users must not miss. A brief toast can disappear before someone has time to resolve a serious issue.",
    },
    {
        question: "How should a toast be dismissed?",
        answer: "Provide a button with a clear accessible name such as Close notification. A toast may also hide after its configured delay, but time should not be the only way to dismiss important content.",
    },
];

const notificationSamples = {
    success: {
        label: "SUCCESS",
        title: "Changes saved",
        message: "Your workspace preferences are up to date.",
        icon: FiCheck,
    },
    info: {
        label: "INFORMATION",
        title: "Export is ready",
        message: "Your report has been prepared for download.",
        icon: FiInfo,
    },
    warning: {
        label: "REMINDER",
        title: "Session ending soon",
        message: "Save your work before signing out.",
        icon: FiClock,
    },
};

const ToastsPage = () => {
    const [activeToasts, setActiveToasts] = useState([]);
    const [autoHide, setAutoHide] = useState(true);
    const [tone, setTone] = useState("success");
    const [announcement, setAnnouncement] = useState("");

    useEffect(() => {
        if (!autoHide || activeToasts.length === 0) return undefined;
        const timers = activeToasts.map((toast) =>
            window.setTimeout(() => {
                setActiveToasts((current) => current.filter((item) => item.id !== toast.id));
            }, 6000),
        );
        return () => timers.forEach((timer) => window.clearTimeout(timer));
    }, [activeToasts, autoHide]);

    const showToast = (variant = tone) => {
        const sample = notificationSamples[variant];
        setActiveToasts((current) =>
            [...current, { ...sample, variant, id: Date.now() + Math.random() }].slice(-3),
        );
        setAnnouncement(`${sample.title}. ${sample.message}`);
    };

    const dismissToast = (id) =>
        setActiveToasts((current) => current.filter((toast) => toast.id !== id));

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/components">Components</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Toasts</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> COMPONENTS / TOASTS
                        </p>
                        <h1>Share a quick update without stopping the flow.</h1>
                        <p className={styles.heroText}>
                            Toasts are lightweight notifications for brief, non-blocking feedback.
                            Learn when to use them, how to trigger and dismiss them, choose a
                            sensible timeout, place a stack, and announce messages accessibly.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#toast-playground">
                                Open the toast lab <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/components/toasts/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Illustration of a stacked notification tray"
                    >
                        <div className={styles.visualTop}>
                            <span>
                                <i /> NOTIFICATION CENTER
                            </span>
                            <FiBell aria-hidden="true" />
                        </div>
                        <div className={`${styles.visualToast} ${styles.visualSuccess}`}>
                            <span>
                                <FiCheck aria-hidden="true" />
                            </span>
                            <div>
                                <small>JUST NOW / SAVED</small>
                                <b>Changes are up to date</b>
                                <p>Your settings were saved.</p>
                            </div>
                            <FiX aria-hidden="true" />
                        </div>
                        <div className={`${styles.visualToast} ${styles.visualInfo}`}>
                            <span>
                                <FiInfo aria-hidden="true" />
                            </span>
                            <div>
                                <small>BACKGROUND TASK</small>
                                <b>Export is ready</b>
                                <p>Your report is available.</p>
                            </div>
                            <FiX aria-hidden="true" />
                        </div>
                        <div className={styles.visualFoot}>
                            <span>SHORT / CLEAR / DISMISSIBLE</span>
                            <FiMessageSquare aria-hidden="true" />
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Feedback that lets the current task continue.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            A toast briefly reports the result of an action or an event. It appears
                            near an edge of the screen, stays out of the way, and usually disappears
                            after a short time.
                        </p>
                        <p>
                            Use one for non-blocking updates such as “Profile saved.” Use an inline
                            message when the information belongs to a specific form field. Use a
                            dialog when the person must make a decision. A toast should never be the
                            only place to put a critical error or an action that cannot be missed.
                        </p>
                    </div>
                    <div className={styles.anatomy}>
                        <span>
                            <b>An event happens</b>
                            <small>Save, upload, or update</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>A short message appears</b>
                            <small>Explain the result</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>It closes or times out</b>
                            <small>Keep the page in context</small>
                        </span>
                    </div>
                </section>

                <section className={styles.playgroundSection} id="toast-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>INTERACTIVE / TOAST PLAYGROUND</p>
                            <h2>Trigger a message and watch the stack.</h2>
                        </div>
                        <p>
                            This preview is controlled by React state. Bootstrap's own toast
                            component is initialized and shown through its JavaScript API.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controlPanel}>
                            <div className={styles.panelHeader}>
                                <span>
                                    <FiBell aria-hidden="true" /> SEND A NOTIFICATION
                                </span>
                                <small>PREVIEW SETTINGS</small>
                            </div>
                            <label htmlFor="toast-tone">
                                Message type
                                <select
                                    id="toast-tone"
                                    value={tone}
                                    onChange={(event) => setTone(event.target.value)}
                                >
                                    <option value="success">Success</option>
                                    <option value="info">Information</option>
                                    <option value="warning">Reminder</option>
                                </select>
                            </label>
                            <label className={styles.toggleLabel} htmlFor="toast-autohide">
                                <span>
                                    <b>Auto dismiss</b>
                                    <small>Hide the preview after 6 seconds</small>
                                </span>
                                <input
                                    id="toast-autohide"
                                    type="checkbox"
                                    checked={autoHide}
                                    onChange={(event) => setAutoHide(event.target.checked)}
                                />
                            </label>
                            <button
                                className={styles.sendButton}
                                type="button"
                                onClick={() => showToast()}
                            >
                                <FiPlus aria-hidden="true" /> Show selected toast
                            </button>
                            <div className={styles.quickButtons}>
                                <button type="button" onClick={() => showToast("success")}>
                                    <FiCheck aria-hidden="true" /> Success
                                </button>
                                <button type="button" onClick={() => showToast("info")}>
                                    <FiInfo aria-hidden="true" /> Info
                                </button>
                                <button type="button" onClick={() => showToast("warning")}>
                                    <FiClock aria-hidden="true" /> Reminder
                                </button>
                            </div>
                            <p className={styles.controlHint}>
                                <FiInfo aria-hidden="true" /> The sample keeps a maximum of three
                                visible notices. Close any message using its close button.
                            </p>
                        </div>
                        <div className={styles.previewPanel}>
                            <div className={styles.previewTop}>
                                <span>
                                    <i /> WORKSPACE / ACTIVITY
                                </span>
                                <span>
                                    {activeToasts.length}{" "}
                                    {activeToasts.length === 1 ? "NOTICE" : "NOTICES"}
                                </span>
                            </div>
                            <div className={styles.activityCard}>
                                <span className={styles.activityIcon}>
                                    <FiLayers aria-hidden="true" />
                                </span>
                                <div>
                                    <small>PROJECT SETTINGS</small>
                                    <b>Autosave is active</b>
                                    <p>Changes sync to your workspace when you save.</p>
                                </div>
                                <span className={styles.readyBadge}>
                                    <FiCheck aria-hidden="true" /> READY
                                </span>
                            </div>
                            <div className={styles.toastViewport} aria-label="Toast preview stack">
                                {activeToasts.length === 0 ? (
                                    <div className={styles.emptyState}>
                                        <span>
                                            <FiMessageSquare aria-hidden="true" />
                                        </span>
                                        <b>No notifications yet</b>
                                        <small>Choose a message type and trigger a toast.</small>
                                    </div>
                                ) : (
                                    activeToasts.map((toast) => {
                                        const Icon = toast.icon;
                                        return (
                                            <article
                                                className={`${styles.toastCard} ${styles[toast.variant]}`}
                                                key={toast.id}
                                            >
                                                <span className={styles.toastIcon}>
                                                    <Icon aria-hidden="true" />
                                                </span>
                                                <div className={styles.toastCopy}>
                                                    <small>{toast.label} / JUST NOW</small>
                                                    <b>{toast.title}</b>
                                                    <p>{toast.message}</p>
                                                </div>
                                                <button
                                                    type="button"
                                                    aria-label={`Close notification: ${toast.title}`}
                                                    onClick={() => dismissToast(toast.id)}
                                                >
                                                    <FiX aria-hidden="true" />
                                                </button>
                                            </article>
                                        );
                                    })
                                )}
                            </div>
                            <div className={styles.previewBottom}>
                                <span>NOTIFICATIONS SHOULD BE BRIEF AND USEFUL</span>
                                <span>
                                    <FiShield aria-hidden="true" /> ACCESSIBLE
                                </span>
                            </div>
                        </div>
                    </div>
                    <CodeBlock label="Bootstrap toast markup with a polite status">
                        {basicCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            The Bootstrap component is opt-in. Create or get a toast instance and
                            call show when the associated event finishes. This page's interactive
                            preview uses React state and timers, not the Bootstrap JavaScript
                            plugin.
                        </p>
                    </div>
                </section>

                <section className={styles.structureSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / STRUCTURE AND TRIGGER</p>
                            <h2>Build a message people can scan.</h2>
                        </div>
                        <p>
                            A header can identify the source or time. The body gives the useful
                            detail. A close button offers control. Keep text short and specific to
                            the action that just happened.
                        </p>
                    </div>
                    <div className={styles.structureGrid}>
                        <article>
                            <span className={styles.structureNumber}>01</span>
                            <span className={styles.structureIcon}>
                                <FiMessageSquare aria-hidden="true" />
                            </span>
                            <b>Header</b>
                            <p>
                                Use it for a source, category, or useful timestamp. Omit it when the
                                body alone is clear.
                            </p>
                            <code>.toast-header</code>
                        </article>
                        <article>
                            <span className={styles.structureNumber}>02</span>
                            <span className={styles.structureIcon}>
                                <FiInfo aria-hidden="true" />
                            </span>
                            <b>Body</b>
                            <p>Say what happened and, if helpful, what the person can do next.</p>
                            <code>.toast-body</code>
                        </article>
                        <article>
                            <span className={styles.structureNumber}>03</span>
                            <span className={styles.structureIcon}>
                                <FiX aria-hidden="true" />
                            </span>
                            <b>Dismiss button</b>
                            <p>
                                Provide a close button with an accessible name. Do not make users
                                hunt for a tiny target.
                            </p>
                            <code>.btn-close</code>
                        </article>
                    </div>
                    <CodeBlock label="Initialize a toast and show it after the task completes">
                        {triggerCode}
                    </CodeBlock>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Bootstrap toast markup is not displayed by calling show on an
                            uninitialized element. Initialize it with bootstrap.Toast or use
                            getOrCreateInstance, then call show after the event you want to report.
                        </p>
                    </div>
                </section>

                <section className={styles.behaviorSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / TIMING AND CONTROL</p>
                            <h2>Choose a timeout people can live with.</h2>
                        </div>
                        <p>
                            Auto-hide is convenient for routine feedback, but it should not race a
                            person who is reading. Choose the delay for the message and preserve a
                            way to dismiss it.
                        </p>
                    </div>
                    <div className={styles.behaviorGrid}>
                        <article>
                            <span className={styles.behaviorIcon}>
                                <FiClock aria-hidden="true" />
                            </span>
                            <b>Auto-hide</b>
                            <p>
                                Use a short delay for a simple confirmation. Bootstrap hides a toast
                                automatically unless autohide is disabled.
                            </p>
                            <code>delay: 5000</code>
                        </article>
                        <article>
                            <span className={styles.behaviorIcon}>
                                <FiShield aria-hidden="true" />
                            </span>
                            <b>Manual close</b>
                            <p>
                                Turn auto-hide off when someone needs time to read or act, and make
                                the close button easy to find.
                            </p>
                            <code>autohide: false</code>
                        </article>
                        <article>
                            <span className={styles.behaviorIcon}>
                                <FiLayers aria-hidden="true" />
                            </span>
                            <b>Small stack</b>
                            <p>
                                Group related notices and limit the number shown. Avoid covering
                                navigation, dialogs, or important actions.
                            </p>
                            <code>.toast-container</code>
                        </article>
                    </div>
                    <div className={styles.timingBar}>
                        <span>
                            <i />
                        </span>
                        <small>NOW</small>
                        <b>Message appears</b>
                        <span>
                            <i />
                        </span>
                        <small>AFTER THE DELAY</small>
                        <b>It hides automatically</b>
                    </div>
                </section>

                <section className={styles.stackingSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / PLACEMENT AND STACKING</p>
                            <h2>Keep notifications together and out of the way.</h2>
                        </div>
                        <p>
                            A toast container gives a group a consistent position and spacing. Use
                            Bootstrap position utilities to anchor it, then check narrow screens and
                            the page's other overlays.
                        </p>
                    </div>
                    <div className={styles.stackDemo}>
                        <div className={styles.stackLabel}>
                            <FiLayers aria-hidden="true" />
                            <span>
                                <b>ACTIVITY / RECENT</b>
                                <small>Positioned as one group</small>
                            </span>
                        </div>
                        <div className={`${styles.stackItem} ${styles.stackSuccess}`}>
                            <FiCheck aria-hidden="true" />
                            <span>
                                <b>Profile saved</b>
                                <small>Your changes are up to date.</small>
                            </span>
                            <small>NOW</small>
                        </div>
                        <div className={`${styles.stackItem} ${styles.stackInfo}`}>
                            <FiInfo aria-hidden="true" />
                            <span>
                                <b>Export is ready</b>
                                <small>Your report was prepared.</small>
                            </span>
                            <small>1 MIN</small>
                        </div>
                        <div className={styles.stackItemMuted}>
                            <span />
                            <span />
                            <span />
                        </div>
                    </div>
                    <CodeBlock label="A positioned container can hold multiple toasts">
                        {stackCode}
                    </CodeBlock>
                    <div className={styles.placementNotes}>
                        <div>
                            <FiCheck aria-hidden="true" />
                            <span>
                                <b>Pick a predictable corner</b>
                                <small>
                                    Keep the notification near a screen edge without blocking
                                    essential controls.
                                </small>
                            </span>
                        </div>
                        <div>
                            <FiCheck aria-hidden="true" />
                            <span>
                                <b>Account for small screens</b>
                                <small>
                                    Let the container fit the viewport and keep a comfortable inset.
                                </small>
                            </span>
                        </div>
                        <div>
                            <FiCheck aria-hidden="true" />
                            <span>
                                <b>Respect other overlays</b>
                                <small>
                                    Review z-index and placement with modals, menus, and fixed
                                    navigation.
                                </small>
                            </span>
                        </div>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / ACCESSIBILITY</p>
                            <h2>Announce a useful message without interrupting everything.</h2>
                        </div>
                        <p>
                            Assistive technology needs to know when a notification arrives. Choose a
                            live region based on urgency and label the message so its meaning is
                            clear without the visual styling.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Use polite status for routine updates</b>
                                    <small>
                                        role=&quot;status&quot; with aria-live=&quot;polite&quot; is
                                        a good default for saved or completed messages.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Reserve assertive alerts for urgent updates</b>
                                    <small>
                                        Do not use assertive announcements for every toast or users
                                        can be interrupted repeatedly.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Include atomic message context</b>
                                    <small>
                                        aria-atomic=&quot;true&quot; asks assistive technology to
                                        announce the complete changed message.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Give the close button a name</b>
                                    <small>
                                        For example, aria-label=&quot;Close notification&quot;.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Do not rely only on color</b>
                                    <small>
                                        Use clear words or an icon with text to identify success,
                                        warning, or failure.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <div className={styles.accessNote}>
                            <FiShield aria-hidden="true" />
                            <span>
                                <b>Keep the message meaningful.</b>
                                <small>
                                    A toast should explain what happened. A green check by itself
                                    does not tell someone whether a save succeeded, an upload
                                    finished, or a setting changed.
                                </small>
                            </span>
                        </div>
                    </div>
                    <div className={styles.liveRegionExample}>
                        <span>SCREEN READER FRIENDLY PATTERN</span>
                        <code>
                            &lt;div role=&quot;status&quot; aria-live=&quot;polite&quot;
                            aria-atomic=&quot;true&quot;&gt;
                            <br />
                            &nbsp;&nbsp;Profile saved successfully.
                            <br />
                            &lt;/div&gt;
                        </code>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Decide whether a toast is the right choice.</h2>
                        </div>
                        <p>Think through each situation, then open its suggested answer.</p>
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
                            <FiBell aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Notify people after a profile save.</h2>
                        <p>
                            Create a save button that reports success without navigating away. Add a
                            dismiss button, a polite live region, and a sensible timeout. Show a
                            useful error if the save fails.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE ANSWER</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <ol>
                            <li>Run the save request when the user submits the form.</li>
                            <li>
                                Wait for the request result instead of showing success immediately.
                            </li>
                            <li>
                                When it succeeds, create or get the Bootstrap toast instance and
                                call show.
                            </li>
                            <li>
                                Give the toast role=&quot;status&quot;,
                                aria-live=&quot;polite&quot;, and aria-atomic=&quot;true&quot;.
                            </li>
                            <li>
                                Use a clear message such as Profile saved successfully and provide a
                                labeled close button.
                            </li>
                            <li>
                                When saving fails, show a persistent inline error near the form if
                                the person must fix something. Do not hide a blocking error after a
                                short toast delay.
                            </li>
                        </ol>
                        <p>
                            In React, keep the notification state in a component or shared
                            notification provider so it remains consistent across screens.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>A useful interruption that stays lightweight.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> Use toasts for short, non-blocking
                            updates.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Initialize the Bootstrap toast and call
                            show after the relevant event.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Choose an appropriate delay and offer a
                            clear close button.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Use polite status announcements for
                            routine messages and assertive alerts sparingly.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Place and stack notices where they do not
                            cover important controls.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Component topic navigation">
                    <NavLink to="/components/spinners">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowLeft aria-hidden="true" /> Spinners
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/components/tooltips">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Tooltips <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
            <div
                className={styles.toastLiveRegion}
                role="status"
                aria-live="polite"
                aria-atomic="true"
            >
                {announcement}
            </div>
        </article>
    );
};

export default ToastsPage;
