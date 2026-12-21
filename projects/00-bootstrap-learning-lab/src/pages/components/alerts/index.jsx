import { useRef, useState } from "react";
import {
    FiAlertCircle,
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiInfo,
    FiLink,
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

const variants = [
    { name: "Primary", className: "primary", message: "A general notice about a new feature." },
    { name: "Secondary", className: "secondary", message: "A quiet note with supporting context." },
    { name: "Success", className: "success", message: "Your profile changes have been saved." },
    { name: "Danger", className: "danger", message: "The payment could not be processed." },
    { name: "Warning", className: "warning", message: "Your session will expire soon." },
    { name: "Info", className: "info", message: "A new export format is available." },
    { name: "Light", className: "light", message: "A low emphasis note for this page." },
    { name: "Dark", className: "dark", message: "A high contrast message for emphasis." },
];

const variantsCode = [
    '<div class="alert alert-primary" role="alert">',
    "  A general notice about a new feature.",
    "</div>",
    '<div class="alert alert-success" role="alert">',
    "  Your profile changes have been saved.",
    "</div>",
    '<div class="alert alert-danger" role="alert">',
    "  The payment could not be processed.",
    "</div>",
    "",
    "<!-- Other variants: secondary, warning, info, light, dark -->",
].join("\n");

const contentCode = [
    '<div class="alert alert-success" role="alert">',
    '  <h4 class="alert-heading">Changes saved</h4>',
    "  <p>Your settings are up to date. You can review them",
    "     from your account page at any time.</p>",
    "  <hr>",
    '  <p class="mb-0">Last saved just now.</p>',
    "</div>",
].join("\n");

const dismissCode = [
    '<div class="alert alert-warning alert-dismissible fade show"',
    '     role="alert">',
    "  <strong>Session ending soon.</strong> Save your work now.",
    '  <button type="button" class="btn-close"',
    '          data-bs-dismiss="alert" aria-label="Close">',
    "  </button>",
    "</div>",
].join("\n");

const exercises = [
    {
        title: "Show a success message after saving settings",
        answer: "Use alert together with alert-success. Write a plain-language message that describes what happened. If it appears dynamically and should be announced right away, use an appropriate live-region role such as status for a non-urgent update.",
    },
    {
        title: "Give a danger alert a related link",
        answer: "Add alert-link to the anchor inside an alert-danger. Make the link text describe its destination or action instead of using vague text such as click here.",
    },
    {
        title: "Add a heading, paragraph, and divider",
        answer: "Place alert-heading on a heading element inside the alert, follow it with a paragraph, then add an hr and a final paragraph with mb-0 to remove its bottom margin.",
    },
    {
        title: "Make an alert dismissible with Bootstrap",
        answer: 'Add alert-dismissible, fade, and show to the alert. Add a button with type="button", class btn-close, data-bs-dismiss="alert", and an accessible label such as aria-label="Close". Load the Bootstrap Alert plugin for dismissal to work.',
    },
    {
        title: "What should happen to focus after dismissal?",
        answer: "Removing the focused close button can leave keyboard focus in an unclear place. Move focus to a sensible nearby control or heading after dismissal, and test the behavior with a keyboard and screen reader.",
    },
];

const Alerts = () => {
    const [liveAlertVisible, setLiveAlertVisible] = useState(false);
    const [dismissibleVisible, setDismissibleVisible] = useState(true);
    const showAlertRef = useRef(null);
    const restoreDismissibleRef = useRef(null);

    const dismissLiveAlert = () => {
        setLiveAlertVisible(false);
        window.requestAnimationFrame(() => showAlertRef.current?.focus());
    };

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/components">Components</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Alerts</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiAlertCircle aria-hidden="true" /> COMPONENTS / 02
                        </p>
                        <h1>Give useful feedback at the right moment.</h1>
                        <p className={styles.heroText}>
                            Alerts are short messages that tell people what happened or what they
                            should do next. Bootstrap provides contextual styles for notices,
                            success messages, warnings, and errors, plus an optional dismissal
                            plugin.
                        </p>
                        <div className={styles.heroActions}>
                            <a href="#alerts-basics" className={styles.primaryAction}>
                                Explore alerts <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/components/alerts/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="A success alert with a clear message and action"
                    >
                        <div className={styles.visualTop}>
                            <span>MESSAGE DESIGN</span>
                            <span>CONTEXT + ACTION</span>
                        </div>
                        <div className={styles.heroAlert}>
                            <span>
                                <FiCheck aria-hidden="true" />
                            </span>
                            <div>
                                <b>Profile updated</b>
                                <p>Your changes are saved and ready to view.</p>
                            </div>
                        </div>
                        <div className={styles.alertAnatomy}>
                            <span>what happened</span>
                            <FiArrowRight aria-hidden="true" />
                            <span>what comes next</span>
                        </div>
                        <p>
                            <FiInfo aria-hidden="true" /> Color supports the message. The words must
                            still carry its meaning.
                        </p>
                    </div>
                </header>

                <section className={styles.introSection} id="alerts-basics">
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Make the message clear before choosing its color.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            An alert is a flexible container for contextual feedback. Add
                            <code> .alert</code> and one variant class such as
                            <code> .alert-success</code>. It can contain a sentence, a link, or more
                            structured content.
                        </p>
                        <p>
                            The styles in this page are custom live previews because this learning
                            app does not load Bootstrap's CSS or JavaScript bundle. The code panels
                            show Bootstrap markup. In a Bootstrap project, include its CSS and load
                            the Alert plugin for dismissal behavior.
                        </p>
                    </div>
                    <div className={styles.anatomy}>
                        <span>
                            <b>alert</b>
                            <small>base component class</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>alert-variant</b>
                            <small>contextual appearance</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>message</b>
                            <small>meaning and next step</small>
                        </span>
                    </div>
                </section>

                <section className={styles.variantsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / CONTEXTUAL VARIANTS</p>
                            <h2>Pick a variant that supports the words.</h2>
                        </div>
                        <p>
                            Bootstrap includes eight variants. Do not rely on color alone to
                            communicate status. Include a clear label or sentence so the message
                            still makes sense without color perception.
                        </p>
                    </div>
                    <div className={styles.variantGrid}>
                        {variants.map((variant) => (
                            <article
                                className={`${styles.variantCard} ${styles[variant.className]}`}
                                key={variant.className}
                            >
                                <span>{variant.name}</span>
                                <p>{variant.message}</p>
                            </article>
                        ))}
                    </div>
                    <CodeBlock label="Bootstrap variant classes">{variantsCode}</CodeBlock>
                </section>

                <section className={styles.liveSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / CREATE AND DISMISS</p>
                            <h2>Try a message that appears after an action.</h2>
                        </div>
                        <p>
                            A dynamically inserted message can use a live region so assistive
                            technology announces it. This preview uses React state and restores
                            keyboard focus to the trigger after closing.
                        </p>
                    </div>
                    <div className={styles.liveGrid}>
                        <div className={styles.livePreview}>
                            <span className={styles.previewLabel}>LIVE ALERT</span>
                            <div
                                className={styles.liveAlertSlot}
                                aria-live="polite"
                                aria-atomic="true"
                            >
                                {liveAlertVisible && (
                                    <div className={styles.successAlert} role="status">
                                        <FiCheck aria-hidden="true" />
                                        <p>
                                            <strong>Nice work.</strong> You triggered this alert
                                            message.
                                        </p>
                                        <button
                                            type="button"
                                            onClick={dismissLiveAlert}
                                            aria-label="Dismiss success alert"
                                        >
                                            <FiX aria-hidden="true" />
                                        </button>
                                    </div>
                                )}
                            </div>
                            <button
                                className={styles.showAlertButton}
                                type="button"
                                ref={showAlertRef}
                                onClick={() => setLiveAlertVisible(true)}
                            >
                                Show success alert
                            </button>
                            {!liveAlertVisible && (
                                <small>Activate the button to add a status message.</small>
                            )}
                        </div>
                        <CodeBlock label="Bootstrap live alert structure">
                            {[
                                '<div id="alertPlaceholder"></div>',
                                '<button type="button" class="btn btn-primary"',
                                '        id="showAlert">Show success alert</button>',
                                "",
                                '<div class="alert alert-success alert-dismissible"',
                                '     role="alert">',
                                "  <strong>Nice work.</strong> You triggered this alert.",
                                '  <button type="button" class="btn-close"',
                                '          data-bs-dismiss="alert" aria-label="Close">',
                                "  </button>",
                                "</div>",
                            ].join("\n")}
                        </CodeBlock>
                    </div>
                    <div className={styles.infoStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Use <code>role="status"</code> for a polite, non-urgent update. An
                            assertive <code>role="alert"</code> is for important, time-sensitive
                            content. Avoid making every static paragraph an alert, since frequent
                            announcements interrupt reading.
                        </p>
                    </div>
                </section>

                <section className={styles.linksSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / LINKS INSIDE AN ALERT</p>
                            <h2>Make any next action obvious and easy to find.</h2>
                        </div>
                        <p>
                            The alert-link class adjusts a link to match the alert variant. Keep the
                            link text descriptive and let the message explain why it matters.
                        </p>
                    </div>
                    <div className={styles.linkPreview}>
                        <div className={`${styles.variantCard} ${styles.warning}`}>
                            <span>Payment needs attention</span>
                            <p>
                                Your card expired.{" "}
                                <span className={styles.alertLinkVisual}>
                                    Update billing details <FiArrowRight aria-hidden="true" />
                                </span>{" "}
                                to keep the subscription active.
                            </p>
                        </div>
                        <div className={styles.linkRationale}>
                            <FiLink aria-hidden="true" />
                            <p>
                                The action is described in the link text, so a person can understand
                                it out of context.
                            </p>
                        </div>
                    </div>
                    <CodeBlock label="Use alert-link for a contextual action">
                        {[
                            '<div class="alert alert-warning" role="alert">',
                            "  Your card expired.",
                            '  <a href="/billing" class="alert-link">',
                            "    Update billing details",
                            "  </a>",
                            "  to keep the subscription active.",
                            "</div>",
                        ].join("\n")}
                    </CodeBlock>
                </section>

                <section className={styles.contentSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / HEADINGS AND EXTRA CONTENT</p>
                            <h2>Use more structure when the message needs explanation.</h2>
                        </div>
                        <p>
                            Alerts can contain headings, paragraphs, dividers, and other HTML. Keep
                            them concise and avoid turning the component into a whole page section.
                        </p>
                    </div>
                    <div className={styles.contentGrid}>
                        <article className={styles.detailAlert}>
                            <span className={styles.previewLabel}>ACCOUNT UPDATE</span>
                            <div className={styles.detailBox}>
                                <h3>Well done!</h3>
                                <p>
                                    Your profile details were saved. Your updated public page is
                                    ready to review.
                                </p>
                                <hr />
                                <p className={styles.detailFooter}>Last saved just now.</p>
                            </div>
                        </article>
                        <CodeBlock label="Alert with a heading and divider">
                            {contentCode}
                        </CodeBlock>
                    </div>
                </section>

                <section className={styles.iconsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / ICONS WITH TEXT</p>
                            <h2>Add an icon as a quick visual cue.</h2>
                        </div>
                        <p>
                            Use React icons in this project or Bootstrap Icons in a Bootstrap app.
                            Give any icon that carries meaning an accessible name. Hide decorative
                            icons from assistive technology.
                        </p>
                    </div>
                    <div className={styles.iconGrid}>
                        <article className={styles.infoAlert}>
                            <FiInfo aria-hidden="true" />
                            <div>
                                <b>New report ready</b>
                                <p>Your export is available in the reports section.</p>
                            </div>
                        </article>
                        <article className={styles.dangerAlert}>
                            <FiAlertCircle aria-hidden="true" />
                            <div>
                                <b>Upload did not finish</b>
                                <p>Check your connection and try again.</p>
                            </div>
                        </article>
                        <article className={styles.successAlert}>
                            <FiCheck aria-hidden="true" />
                            <div>
                                <b>Changes saved</b>
                                <p>Your latest edits are up to date.</p>
                            </div>
                        </article>
                    </div>
                    <CodeBlock label="Pair an icon with a clear message">
                        {[
                            '<div class="alert alert-info d-flex align-items-center"',
                            '     role="status">',
                            '  <svg aria-hidden="true" focusable="false">...</svg>',
                            "  <div><strong>New report ready.</strong>",
                            "    Your export is available in reports.</div>",
                            "</div>",
                        ].join("\n")}
                    </CodeBlock>
                </section>

                <section className={styles.dismissSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>06 / DISMISSIBLE ALERTS</p>
                            <h2>Let people close messages they have read.</h2>
                        </div>
                        <p>
                            Add alert-dismissible and a close button. Bootstrap's Alert plugin
                            removes the alert when clicked. The close control needs an accessible
                            name.
                        </p>
                    </div>
                    <div className={styles.dismissGrid}>
                        <div className={styles.dismissPreview}>
                            <span className={styles.previewLabel}>CLOSE BUTTON EXAMPLE</span>
                            {dismissibleVisible ? (
                                <div className={styles.warningAlert} role="status">
                                    <FiInfo aria-hidden="true" />
                                    <p>
                                        <strong>Draft saved.</strong> You can keep editing or leave
                                        this page.
                                    </p>
                                    <button
                                        type="button"
                                        aria-label="Close draft saved alert"
                                        onClick={() => {
                                            setDismissibleVisible(false);
                                            window.requestAnimationFrame(() =>
                                                restoreDismissibleRef.current?.focus(),
                                            );
                                        }}
                                    >
                                        <FiX aria-hidden="true" />
                                    </button>
                                </div>
                            ) : (
                                <button
                                    className={styles.restoreAlertButton}
                                    type="button"
                                    ref={restoreDismissibleRef}
                                    onClick={() => setDismissibleVisible(true)}
                                >
                                    Show the alert again
                                </button>
                            )}
                            <small>Use dismissal when the message can be safely cleared.</small>
                        </div>
                        <CodeBlock label="Bootstrap dismissible alert">{dismissCode}</CodeBlock>
                    </div>
                    <div className={styles.warningStrip}>
                        <FiAlertCircle aria-hidden="true" />
                        <p>
                            When dismissal removes the focused close button, keyboard focus can be
                            lost. Bootstrap recommends handling its closed event and moving focus to
                            the most useful nearby control or heading.
                        </p>
                    </div>
                </section>

                <section className={styles.guidanceSection}>
                    <div className={styles.guidanceIcon}>
                        <FiInfo aria-hidden="true" />
                    </div>
                    <div className={styles.guidanceCopy}>
                        <p className={styles.eyebrow}>WHEN TO USE AN ALERT</p>
                        <h2>Use alerts for concise feedback that deserves attention.</h2>
                        <p>
                            Alerts are useful for form results, account changes, service notices,
                            and important next steps. For brief temporary confirmations that should
                            not take up page space, consider a toast. For errors tied to a specific
                            field, put the message next to that field instead.
                        </p>
                    </div>
                    <div className={styles.guidanceChecklist}>
                        <span>
                            <FiCheck aria-hidden="true" /> State the outcome
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Explain the next step
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Use color as support
                        </span>
                    </div>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.practiceHeader}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your alert decisions.</h2>
                            <p>
                                Think about the message, semantics, and next step before revealing
                                the answer.
                            </p>
                        </div>
                        <span className={styles.practiceCount}>05 EXERCISES</span>
                    </div>
                    <div className={styles.exerciseList}>
                        {exercises.map((exercise, index) => (
                            <details key={exercise.title}>
                                <summary>
                                    <span>{String(index + 1).padStart(2, "0")}</span>
                                    {exercise.title}
                                </summary>
                                <p>
                                    <strong>Answer:</strong> {exercise.answer}
                                </p>
                            </details>
                        ))}
                    </div>
                </section>

                <section className={styles.challengeSection}>
                    <div className={styles.challengeHeader}>
                        <div>
                            <p className={styles.eyebrow}>
                                CHALLENGE / BUILD A COMPLETE NOTIFICATION
                            </p>
                            <h2>Design a message for an interrupted upload.</h2>
                            <p>
                                Write a warning with a concise title, explain that the upload
                                paused, and add a retry button. Choose whether the alert is
                                dismissible. Include an icon that is decorative or give it an
                                accessible name, and make sure the words still explain the problem
                                without relying on color.
                            </p>
                        </div>
                        <span className={styles.challengeIcon}>
                            <FiCode aria-hidden="true" />
                        </span>
                    </div>
                    <CodeBlock label="Challenge solution: upload warning">
                        {[
                            '<div class="alert alert-warning d-flex align-items-start"',
                            '     role="status">',
                            '  <svg aria-hidden="true" focusable="false">...</svg>',
                            "  <div>",
                            '    <h2 class="alert-heading">Upload paused</h2>',
                            "    <p>Your connection dropped before the file finished.</p>",
                            '    <button type="button" class="btn btn-warning">',
                            "      Retry upload",
                            "    </button>",
                            "  </div>",
                            "</div>",
                        ].join("\n")}
                    </CodeBlock>
                    <p className={styles.challengeNote}>
                        <FiCheck aria-hidden="true" /> In a real app, connect Retry upload to the
                        upload state and announce the result.
                    </p>
                </section>

                <section className={styles.referenceSection}>
                    <div>
                        <p className={styles.eyebrow}>KEEP LEARNING</p>
                        <h2>Read about variants, dismissal, and the plugin.</h2>
                        <p>
                            Bootstrap's guide documents contextual alerts, links, additional
                            content, icons, dismissible alerts, and JavaScript events.
                        </p>
                    </div>
                    <div className={styles.referenceLinks}>
                        <a
                            href="https://getbootstrap.com/docs/5.3/components/alerts/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Alerts docs <FiExternalLink aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/components/toasts/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Toast docs <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </section>

                <nav className={styles.pageNavigation} aria-label="Components topic navigation">
                    <NavLink to="/components/accordion" className={styles.previousLink}>
                        <span>PREVIOUS TOPIC</span>
                        <b>
                            <FiArrowRight aria-hidden="true" /> Accordion
                        </b>
                    </NavLink>
                    <NavLink to="/components/badge" className={styles.nextLink}>
                        <span>NEXT TOPIC</span>
                        <b>
                            Badge <FiArrowRight aria-hidden="true" />
                        </b>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default Alerts;
