import { useState } from "react";
import {
    FiArrowDown,
    FiArrowRight,
    FiBell,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiInfo,
    FiLayers,
    FiMinus,
    FiPlus,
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

const variants = [
    { name: "Primary", className: "primary", detail: "New feature" },
    { name: "Secondary", className: "secondary", detail: "Draft" },
    { name: "Success", className: "success", detail: "Complete" },
    { name: "Danger", className: "danger", detail: "Blocked" },
    { name: "Warning", className: "warning", detail: "Needs review" },
    { name: "Info", className: "info", detail: "Tip" },
    { name: "Light", className: "light", detail: "Optional" },
    { name: "Dark", className: "dark", detail: "Archived" },
];

const variantCode = [
    '<span class="badge text-bg-primary">New</span>',
    '<span class="badge text-bg-success">Complete</span>',
    '<span class="badge text-bg-warning">Needs review</span>',
    '<span class="badge text-bg-danger">Blocked</span>',
    "",
    "<!-- Also available: secondary, info, light, dark -->",
].join("\n");

const headingCode = [
    '<h2 class="h4">Release notes',
    '  <span class="badge text-bg-primary">New</span>',
    "</h2>",
].join("\n");

const buttonCode = [
    '<button type="button" class="btn btn-primary">',
    "  Notifications",
    '  <span class="badge text-bg-light">4</span>',
    '  <span class="visually-hidden">unread notifications</span>',
    "</button>",
].join("\n");

const positionedCode = [
    '<button type="button" class="btn btn-outline-primary position-relative">',
    "  Inbox",
    '  <span class="position-absolute top-0 start-100 translate-middle',
    '    badge rounded-pill text-bg-danger">',
    "    99+",
    '    <span class="visually-hidden">unread messages</span>',
    "  </span>",
    "</button>",
].join("\n");

const dotCode = [
    '<button type="button" class="btn btn-outline-secondary position-relative">',
    "  Account",
    '  <span class="position-absolute top-0 start-100 translate-middle',
    '    p-2 bg-danger border border-light rounded-circle">',
    '    <span class="visually-hidden">New alerts</span>',
    "  </span>",
    "</button>",
].join("\n");

const exercises = [
    {
        title: "Label a new feature beside a heading",
        answer: 'Put a span with class="badge text-bg-primary" inside the heading, after the heading text. Badges use relative sizing, so they scale with the parent text.',
    },
    {
        title: "Show three unread notifications on a button",
        answer: "Place a badge with the number 3 inside the Notifications button. Add visually hidden text such as unread notifications so assistive technology has the count meaning in context.",
    },
    {
        title: "Put an unread count at the top corner of Inbox",
        answer: "Set position-relative on the Inbox button. Put a badge inside it with position-absolute, top-0, start-100, translate-middle, and rounded-pill. Include visually hidden text that explains what the number counts.",
    },
    {
        title: "Choose a status color without depending on color alone",
        answer: "Use a contextual class that supports the state, then write the state in the badge itself. For example, show the word Blocked in a danger badge instead of showing only a red dot.",
    },
    {
        title: "Make a rounded status label",
        answer: "Add rounded-pill to the badge and keep a short label such as In progress. The pill shape changes the appearance, while the label still explains its meaning.",
    },
];

const Badge = () => {
    const [unreadCount, setUnreadCount] = useState(4);

    const addUnread = () => setUnreadCount((count) => Math.min(count + 1, 99));
    const removeUnread = () => setUnreadCount((count) => Math.max(count - 1, 0));

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/components">Components</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Badge</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiTag aria-hidden="true" /> COMPONENTS / 03
                        </p>
                        <h1>Small labels. Clear context.</h1>
                        <p className={styles.heroText}>
                            Bootstrap badges add compact labels and counts to nearby content. Learn
                            how contextual colors, parent text sizing, pills, and positioned
                            counters help people scan a page without hiding the meaning behind color
                            or decoration.
                        </p>
                        <div className={styles.heroActions}>
                            <a href="#badge-basics" className={styles.primaryAction}>
                                Explore badges <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/components/badge/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="A new label and an unread count badge"
                    >
                        <div className={styles.visualTop}>
                            <span>AT A GLANCE</span>
                            <span>LABEL + COUNT</span>
                        </div>
                        <div className={styles.releaseCard}>
                            <span className={`${styles.badge} ${styles.primary}`}>NEW</span>
                            <div>
                                <small>PRODUCT UPDATE</small>
                                <b>Workspace notes</b>
                                <p>Shared folders are ready to use.</p>
                            </div>
                            <span className={`${styles.countBadge} ${styles.danger}`}>4</span>
                        </div>
                        <div className={styles.heroFoot}>
                            <FiInfo aria-hidden="true" />
                            <span>Keep the text meaningful even when colors are unavailable.</span>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection} id="badge-basics">
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>A badge is a small label attached to nearby content.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            Start with <code>.badge</code>, then add a background and foreground
                            color utility such as <code>.text-bg-success</code>. Badges are inline
                            elements and use relative sizing, so a badge beside a large heading
                            becomes larger than the same badge beside body text.
                        </p>
                        <p>
                            Common uses include status labels, category names, counts, and short
                            release markers. A badge is a visual treatment, not a control by itself.
                            Use a real button or link when the person needs to take an action.
                        </p>
                    </div>
                    <div className={styles.anatomy}>
                        <span>
                            <b>.badge</b>
                            <small>base component</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>.text-bg-*</b>
                            <small>contextual colors</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>short text</b>
                            <small>meaning stays clear</small>
                        </span>
                    </div>
                </section>

                <section className={styles.variantsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / CONTEXTUAL COLORS</p>
                            <h2>Use a color that supports the label.</h2>
                        </div>
                        <p>
                            Bootstrap includes eight background color combinations. The visible
                            label should still communicate the status on its own. A green badge that
                            only says 1 does not explain whether that means success, quantity, or a
                            category.
                        </p>
                    </div>
                    <div className={styles.variantGrid}>
                        {variants.map((variant) => (
                            <article className={styles.variantCard} key={variant.className}>
                                <span>{variant.name}</span>
                                <span className={`${styles.badge} ${styles[variant.className]}`}>
                                    {variant.detail}
                                </span>
                            </article>
                        ))}
                    </div>
                    <CodeBlock label="Contextual badge classes">{variantCode}</CodeBlock>
                </section>

                <section className={styles.scaleSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / TEXT SIZING</p>
                            <h2>Let the badge follow its parent text.</h2>
                        </div>
                        <p>
                            Badge text and padding use relative units. The same badge can sit beside
                            a page heading or body text and scale with that nearby type size.
                        </p>
                    </div>
                    <div className={styles.scaleGrid}>
                        <article className={styles.scaleCard}>
                            <small>PAGE TITLE</small>
                            <h2>
                                Release notes{" "}
                                <span className={`${styles.badge} ${styles.primary}`}>New</span>
                            </h2>
                            <p>
                                At heading size, the badge grows with the title and remains
                                secondary.
                            </p>
                        </article>
                        <article className={styles.scaleCard}>
                            <small>BODY TEXT</small>
                            <p>
                                Export status{" "}
                                <span className={`${styles.badge} ${styles.success}`}>Ready</span>
                            </p>
                            <p>
                                At body size, it is compact enough to scan alongside regular text.
                            </p>
                        </article>
                    </div>
                    <CodeBlock label="Badge inside a heading">{headingCode}</CodeBlock>
                </section>

                <section className={styles.counterSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / COUNTERS IN CONTROLS</p>
                            <h2>Explain what the number is counting.</h2>
                        </div>
                        <p>
                            A count badge inside a button can be clear when its label gives the
                            count context. Add visually hidden wording when the number alone could
                            be unclear to someone using a screen reader.
                        </p>
                    </div>
                    <div className={styles.counterGrid}>
                        <div className={styles.counterDemo}>
                            <span className={styles.previewLabel}>LIVE COUNTER</span>
                            <button
                                className={styles.notificationButton}
                                type="button"
                                aria-label={`Notifications, ${unreadCount} unread`}
                            >
                                <FiBell aria-hidden="true" /> Notifications
                                <span className={`${styles.badge} ${styles.counterBadge}`}>
                                    {unreadCount}
                                </span>
                                <span className={styles.visuallyHidden}>unread notifications</span>
                            </button>
                            <div className={styles.counterControls}>
                                <button
                                    type="button"
                                    onClick={removeUnread}
                                    disabled={unreadCount === 0}
                                    aria-label="Remove one unread notification"
                                >
                                    <FiMinus aria-hidden="true" /> One less
                                </button>
                                <button
                                    type="button"
                                    onClick={addUnread}
                                    disabled={unreadCount === 99}
                                    aria-label="Add one unread notification"
                                >
                                    <FiPlus aria-hidden="true" /> One more
                                </button>
                            </div>
                            <p className={styles.demoHint}>
                                The number updates from real component state. Try either control.
                            </p>
                        </div>
                        <CodeBlock label="Count with accessible context">{buttonCode}</CodeBlock>
                    </div>
                </section>

                <section className={styles.positionSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / POSITIONED BADGES</p>
                            <h2>Pin a count to a button corner.</h2>
                        </div>
                        <p>
                            Combine a positioned parent with Bootstrap's position utilities. The
                            translated badge sits over the button corner while remaining part of the
                            button's accessible name.
                        </p>
                    </div>
                    <div className={styles.positionGrid}>
                        <div className={styles.positionPreview}>
                            <span className={styles.previewLabel}>INBOX STATUS</span>
                            <button
                                className={styles.inboxButton}
                                type="button"
                                aria-label="Inbox, 12 unread messages"
                            >
                                Inbox
                                <span className={`${styles.positionedBadge} ${styles.danger}`}>
                                    12
                                    <span className={styles.visuallyHidden}> unread messages</span>
                                </span>
                            </button>
                            <p>12 unread messages</p>
                        </div>
                        <CodeBlock label="Position a count badge">{positionedCode}</CodeBlock>
                    </div>
                    <div className={styles.dotExample}>
                        <div>
                            <span className={styles.dotIndicator} aria-hidden="true" />
                            <span>New activity</span>
                        </div>
                        <p>
                            A dot can show that something changed, but pair it with explanatory text
                            or hidden text such as “New alerts”.
                        </p>
                    </div>
                    <CodeBlock label="A dot indicator with hidden meaning">{dotCode}</CodeBlock>
                </section>

                <section className={styles.pillsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / PILL SHAPES</p>
                            <h2>Use rounded pills for compact status tags.</h2>
                        </div>
                        <p>
                            Add <code>.rounded-pill</code> for a more rounded shape. It changes the
                            badge silhouette, not its meaning or behavior.
                        </p>
                    </div>
                    <div className={styles.pillPanel}>
                        <div className={styles.pillRow}>
                            <span>Default</span>
                            <span className={`${styles.badge} ${styles.info}`}>In progress</span>
                        </div>
                        <div className={styles.pillRow}>
                            <span>Rounded</span>
                            <span className={`${styles.badge} ${styles.pill} ${styles.info}`}>
                                In progress
                            </span>
                        </div>
                        <div className={styles.pillRow}>
                            <span>Category</span>
                            <span className={`${styles.badge} ${styles.pill} ${styles.purple}`}>
                                Design system
                            </span>
                        </div>
                        <div className={styles.pillRow}>
                            <span>Compact count</span>
                            <span className={`${styles.badge} ${styles.pill} ${styles.success}`}>
                                8 complete
                            </span>
                        </div>
                    </div>
                    <CodeBlock label="Add the rounded pill utility">
                        {'<span class="badge rounded-pill text-bg-info">In progress</span>'}
                    </CodeBlock>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.accessIcon}>
                        <FiLayers aria-hidden="true" />
                    </div>
                    <div className={styles.accessCopy}>
                        <p className={styles.eyebrow}>ACCESSIBILITY CHECK</p>
                        <h2>Make each badge understandable without seeing its color.</h2>
                        <p>
                            Keep the label meaningful, check foreground and background contrast, and
                            give numbers useful context. For an icon-only dot, add visually hidden
                            text. Avoid using a badge as the only way to communicate an important
                            state.
                        </p>
                    </div>
                    <div className={styles.accessList}>
                        <span>
                            <FiCheck aria-hidden="true" /> Say what the state is
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Explain what a count measures
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Keep controls as buttons or links
                        </span>
                    </div>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.practiceHeader}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check what each badge needs.</h2>
                            <p>Try to answer first, then expand a row to compare your solution.</p>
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
                            <p className={styles.eyebrow}>CHALLENGE / BUILD A STATUS SUMMARY</p>
                            <h2>Show an upload that is waiting for review.</h2>
                            <p>
                                Create a file row with the file name, a Waiting for review badge,
                                and a separate action button. Make the status understandable in
                                plain text. Do not make the badge itself look interactive unless it
                                has a real action.
                            </p>
                        </div>
                        <span className={styles.challengeIcon}>
                            <FiTag aria-hidden="true" />
                        </span>
                    </div>
                    <div className={styles.challengeLayout}>
                        <div className={styles.filePreview}>
                            <span className={styles.fileIcon}>
                                <FiLayers aria-hidden="true" />
                            </span>
                            <div>
                                <b>brand-guidelines.pdf</b>
                                <small>Uploaded just now</small>
                            </div>
                            <span className={`${styles.badge} ${styles.pill} ${styles.warning}`}>
                                Waiting for review
                            </span>
                            <button type="button">Open file</button>
                        </div>
                        <CodeBlock label="Challenge solution">
                            {[
                                '<div class="d-flex align-items-center gap-3">',
                                "  <div>",
                                "    <strong>brand-guidelines.pdf</strong>",
                                '    <span class="badge rounded-pill text-bg-warning">',
                                "      Waiting for review",
                                "    </span>",
                                "  </div>",
                                '  <button type="button" class="btn btn-outline-primary">',
                                "    Open file",
                                "  </button>",
                                "</div>",
                            ].join("\n")}
                        </CodeBlock>
                    </div>
                    <p className={styles.challengeNote}>
                        <FiCheck aria-hidden="true" /> The status is written in the badge, and Open
                        file remains a separate button action.
                    </p>
                </section>

                <section className={styles.referenceSection}>
                    <div>
                        <p className={styles.eyebrow}>KEEP LEARNING</p>
                        <h2>Explore badge examples and accessible names.</h2>
                        <p>
                            Bootstrap's guide covers heading badges, button counts, positioned
                            indicators, color variants, pills, and CSS variables.
                        </p>
                    </div>
                    <div className={styles.referenceLinks}>
                        <a
                            href="https://getbootstrap.com/docs/5.3/components/badge/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Badge documentation <FiExternalLink aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/utilities/colors/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Color utilities <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </section>

                <nav className={styles.pageNavigation} aria-label="Components topic navigation">
                    <NavLink to="/components/alerts" className={styles.previousLink}>
                        <span>PREVIOUS TOPIC</span>
                        <b>
                            <FiArrowRight aria-hidden="true" /> Alerts
                        </b>
                    </NavLink>
                    <NavLink to="/components/breadcrumb" className={styles.nextLink}>
                        <span>NEXT TOPIC</span>
                        <b>
                            Breadcrumb <FiArrowRight aria-hidden="true" />
                        </b>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default Badge;
