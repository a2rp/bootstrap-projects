import { useState } from "react";
import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiInfo,
    FiLayers,
    FiLock,
    FiRotateCcw,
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
    '<button type="button" class="btn-close"',
    '  aria-label="Close"></button>',
].join("\n");

const disabledCode = [
    '<button type="button" class="btn-close"',
    '  aria-label="Close notification" disabled>',
    "</button>",
].join("\n");

const darkCode = [
    '<div data-bs-theme="dark" class="dark-panel">',
    "  <p>Dark surface content</p>",
    '  <button type="button" class="btn-close"',
    '    aria-label="Close panel"></button>',
    "</div>",
].join("\n");

const dismissCode = [
    '<div class="alert alert-info alert-dismissible fade show"',
    '  role="alert">',
    "  <strong>Saved.</strong> Your changes are ready.",
    '  <button type="button" class="btn-close"',
    '    data-bs-dismiss="alert"',
    '    aria-label="Close"></button>',
    "</div>",
].join("\n");

const variableCode = [
    ".custom-close {",
    "  --bs-btn-close-color: #533e21;",
    "  --bs-btn-close-opacity: 0.7;",
    "  --bs-btn-close-hover-opacity: 1;",
    "  --bs-btn-close-focus-shadow: 0 0 0 0.2rem #edc77a;",
    "}",
].join("\n");

const exercises = [
    {
        title: "Why does a close button need an accessible name?",
        answer: "The icon is visual and usually has no readable text. Add an aria-label such as Close notification so assistive technology can announce the button's purpose.",
    },
    {
        title: "What does the disabled attribute do?",
        answer: "It prevents the button from receiving normal interaction and communicates the disabled state to browsers and assistive technology. Use it only while the close action is genuinely unavailable.",
    },
    {
        title: "How do you create a close icon that works on a dark panel in Bootstrap 5.3?",
        answer: 'Apply data-bs-theme="dark" to the close button or one of its parent elements. The older btn-close-white class is deprecated in Bootstrap 5.3.',
    },
    {
        title: "Does btn-close remove an alert by itself?",
        answer: 'No. The class styles a close button. To dismiss an alert using Bootstrap\'s JavaScript, add data-bs-dismiss="alert" and ensure the Bootstrap JavaScript component is loaded. In React, you can instead conditionally render the alert from state.',
    },
    {
        title: "When should a close button be used instead of a back or cancel action?",
        answer: "Use a close button to dismiss or remove the current surface, such as a dialog or alert. Use a labeled Cancel or Back action when the user needs to reject a change or navigate to a previous step.",
    },
];

const CloseButton = () => {
    const [noticeVisible, setNoticeVisible] = useState(true);
    const [panelVisible, setPanelVisible] = useState(true);
    const [panelTheme, setPanelTheme] = useState("light");

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/components">Components</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Close button</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> COMPONENTS / 09
                        </p>
                        <h1>Give people a clear way to dismiss content.</h1>
                        <p className={styles.heroText}>
                            Bootstrap's close button is a small, reusable control for dismissing
                            alerts, dialogs, and other temporary surfaces. Its icon is decorative,
                            so every close button needs a useful accessible name.
                        </p>
                        <div className={styles.heroActions}>
                            <a href="#close-preview" className={styles.primaryAction}>
                                Try the close button <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/components/close-button/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div className={styles.heroVisual} aria-hidden="true">
                        <div className={styles.heroHalo}>
                            <span />
                            <span />
                            <span />
                        </div>
                        <div className={styles.heroPanel}>
                            <div>
                                <span className={styles.liveDot} /> TEMPORARY SURFACE{" "}
                                <span>03 / 03</span>
                            </div>
                            <b>
                                Clear exit.
                                <br />
                                Clear purpose.
                            </b>
                            <p>Dismiss a notice when you are done with it.</p>
                            <span className={styles.heroRule} />
                        </div>
                        <span className={styles.heroX}>
                            <FiX />
                        </span>
                        <small className={styles.heroLabel}>DISMISS / CLOSE</small>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>A close icon is still a button.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            The <code>.btn-close</code> class gives a button Bootstrap's compact
                            cross icon and interaction styling. Use it in a place where dismissing
                            content is expected, such as an alert, toast, modal, or removable chip.
                        </p>
                        <p>
                            The class handles appearance. It does not decide what disappears.
                            Connect the button to Bootstrap's dismissal data API, a component state
                            update, or another clear action.
                        </p>
                    </div>
                    <div className={styles.anatomy}>
                        <span>
                            <b>button</b>
                            <small>native control</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>btn-close</b>
                            <small>Bootstrap appearance</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>aria-label</b>
                            <small>accessible purpose</small>
                        </span>
                    </div>
                </section>

                <section className={styles.previewSection} id="close-preview">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>LIVE PREVIEW / DISMISSIBLE NOTICE</p>
                            <h2>Close the notice, then bring it back.</h2>
                        </div>
                        <p>
                            This working example uses React state to show and hide a notice. The
                            icon is a React icon here, while Bootstrap's btn-close normally draws
                            its own background icon.
                        </p>
                    </div>
                    <div className={styles.previewSurface}>
                        <div className={styles.previewHeader}>
                            <span>INTERACTIVE EXAMPLE</span>
                            <span>STATE CONTROLLED</span>
                        </div>
                        {noticeVisible ? (
                            <div className={styles.notice}>
                                <span className={styles.noticeIcon}>
                                    <FiInfo aria-hidden="true" />
                                </span>
                                <div>
                                    <b>Your reading list is up to date.</b>
                                    <p>
                                        This notice is temporary. Close it whenever you are ready.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    aria-label="Close reading list notice"
                                    onClick={() => setNoticeVisible(false)}
                                >
                                    <FiX aria-hidden="true" />
                                </button>
                            </div>
                        ) : (
                            <div className={styles.restoreNotice}>
                                <FiCheck aria-hidden="true" />
                                <span>The notice is dismissed.</span>
                                <button type="button" onClick={() => setNoticeVisible(true)}>
                                    <FiRotateCcw aria-hidden="true" /> Restore notice
                                </button>
                            </div>
                        )}
                        <div className={styles.previewFooter}>
                            <span>
                                Accessible label: <code>Close reading list notice</code>
                            </span>
                            <span>Dismissal belongs to the parent component.</span>
                        </div>
                    </div>
                    <CodeBlock label="Basic close button">{basicCode}</CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Use type="button" so a close control inside a form does not submit the
                            form by accident. Give the label context when several close buttons
                            appear on one screen.
                        </p>
                    </div>
                </section>

                <section className={styles.placementSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / PLACEMENT AND CONTEXT</p>
                            <h2>Put the control beside the thing it dismisses.</h2>
                        </div>
                        <p>
                            A close control should be easy to locate and should only dismiss the
                            nearby surface. Avoid using a lone X as a replacement for a meaningful
                            decision like Cancel or Delete.
                        </p>
                    </div>
                    <div className={styles.placementGrid}>
                        <article className={styles.placementCard}>
                            <span className={styles.placementNumber}>01</span>
                            <div>
                                <small>ALERT</small>
                                <b>Dismiss a status message</b>
                                <p>
                                    Use data-bs-dismiss="alert" when Bootstrap JavaScript manages
                                    the alert lifecycle.
                                </p>
                            </div>
                            <span className={styles.placementExample}>
                                <FiInfo aria-hidden="true" />
                                <FiX aria-hidden="true" />
                            </span>
                        </article>
                        <article className={styles.placementCard}>
                            <span className={styles.placementNumber}>02</span>
                            <div>
                                <small>MODAL</small>
                                <b>Close a dialog surface</b>
                                <p>
                                    Use a close action in the dialog header and keep a visible
                                    footer action when a decision is required.
                                </p>
                            </div>
                            <span className={styles.placementExample}>
                                <FiLayers aria-hidden="true" />
                                <FiX aria-hidden="true" />
                            </span>
                        </article>
                        <article className={styles.placementCard}>
                            <span className={styles.placementNumber}>03</span>
                            <div>
                                <small>TAG</small>
                                <b>Remove a selected item</b>
                                <p>
                                    Make its label name the item, such as Remove JavaScript filter.
                                </p>
                            </div>
                            <span className={styles.placementExample}>
                                <span>JavaScript</span>
                                <FiX aria-hidden="true" />
                            </span>
                        </article>
                    </div>
                    <div className={styles.usageCallout}>
                        <FiCheck aria-hidden="true" />
                        <p>
                            Keep the close button's accessible name specific. If a page contains
                            three dismiss controls, label them by the notices or panels they close.
                        </p>
                    </div>
                </section>

                <section className={styles.dismissSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / CONNECT DISMISS BEHAVIOR</p>
                            <h2>Choose one owner for the dismissal.</h2>
                        </div>
                        <p>
                            With Bootstrap JavaScript, data-bs-dismiss="alert" asks the alert plugin
                            to remove its alert. In a React-owned interface, update state and render
                            conditionally instead of asking two systems to remove the same element.
                        </p>
                    </div>
                    <div className={styles.dismissGrid}>
                        <CodeBlock label="Bootstrap alert dismissal">{dismissCode}</CodeBlock>
                        <div className={styles.behaviorNotes}>
                            <article>
                                <span>
                                    <FiLayers aria-hidden="true" />
                                </span>
                                <div>
                                    <b>Bootstrap-managed page</b>
                                    <p>
                                        Load Bootstrap's JavaScript and let its alert plugin handle
                                        the dismissal.
                                    </p>
                                </div>
                            </article>
                            <article>
                                <span>
                                    <FiRotateCcw aria-hidden="true" />
                                </span>
                                <div>
                                    <b>React-managed interface</b>
                                    <p>
                                        Store visibility in React state and conditionally render the
                                        message, as in the live preview above.
                                    </p>
                                </div>
                            </article>
                            <article>
                                <span>
                                    <FiInfo aria-hidden="true" />
                                </span>
                                <div>
                                    <b>Do not mix owners</b>
                                    <p>
                                        Avoid direct DOM removal behind React's back. It can leave
                                        React state and the rendered tree out of sync.
                                    </p>
                                </div>
                            </article>
                        </div>
                    </div>
                </section>

                <section className={styles.disabledSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / DISABLED STATE</p>
                            <h2>Disable only while dismissal is unavailable.</h2>
                        </div>
                        <p>
                            Bootstrap reduces the button opacity and prevents pointer interaction
                            for its disabled state. A native disabled attribute also communicates
                            the state semantically.
                        </p>
                    </div>
                    <div className={styles.disabledGrid}>
                        <div className={styles.disabledDemo}>
                            <div className={styles.enabledExample}>
                                <span>
                                    <b>Can close this panel</b>
                                    <small>Enabled close button</small>
                                </span>
                                <button type="button" aria-label="Close enabled example">
                                    <FiX aria-hidden="true" />
                                </button>
                            </div>
                            <div className={styles.disabledExample}>
                                <span>
                                    <b>Close is unavailable</b>
                                    <small>Disabled close button</small>
                                </span>
                                <button type="button" aria-label="Close disabled example" disabled>
                                    <FiX aria-hidden="true" />
                                </button>
                            </div>
                        </div>
                        <CodeBlock label="Native disabled state">{disabledCode}</CodeBlock>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiLock aria-hidden="true" />
                        <p>
                            If users should be able to dismiss a notice, do not leave the close
                            action disabled without a clear reason. Provide other ways to resolve or
                            leave the state.
                        </p>
                    </div>
                </section>

                <section className={styles.themeSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / COLOR MODES</p>
                            <h2>Use the current Bootstrap color mode.</h2>
                        </div>
                        <p>
                            In Bootstrap 5.3, set data-bs-theme="dark" on the close button or an
                            ancestor to invert its icon for a dark surface. The older
                            btn-close-white class is deprecated.
                        </p>
                    </div>
                    <div className={styles.themeGrid}>
                        <div className={styles.themeDemo}>
                            <div className={styles.themeToolbar}>
                                <span>PREVIEW THE COLOR MODE</span>
                                <div role="group" aria-label="Choose panel color mode">
                                    <button
                                        type="button"
                                        className={
                                            panelTheme === "light" ? styles.themeSelected : ""
                                        }
                                        aria-pressed={panelTheme === "light"}
                                        onClick={() => setPanelTheme("light")}
                                    >
                                        Light
                                    </button>
                                    <button
                                        type="button"
                                        className={
                                            panelTheme === "dark" ? styles.themeSelected : ""
                                        }
                                        aria-pressed={panelTheme === "dark"}
                                        onClick={() => setPanelTheme("dark")}
                                    >
                                        Dark
                                    </button>
                                </div>
                            </div>
                            {panelVisible ? (
                                <div
                                    className={`${styles.themePanel} ${panelTheme === "dark" ? styles.darkPanel : ""}`}
                                    data-bs-theme={panelTheme}
                                >
                                    <div>
                                        <small>{panelTheme.toUpperCase()} PANEL</small>
                                        <button
                                            type="button"
                                            className={styles.themeClose}
                                            aria-label={`Close ${panelTheme} preview panel`}
                                            onClick={() => setPanelVisible(false)}
                                        >
                                            <FiX aria-hidden="true" />
                                        </button>
                                    </div>
                                    <b>Readable icon, clear surface.</b>
                                    <p>The close icon adapts to its background color.</p>
                                </div>
                            ) : (
                                <div className={styles.panelRestored}>
                                    <span>Preview panel closed.</span>
                                    <button type="button" onClick={() => setPanelVisible(true)}>
                                        <FiRotateCcw aria-hidden="true" /> Restore panel
                                    </button>
                                </div>
                            )}
                        </div>
                        <CodeBlock label="Dark color mode">{darkCode}</CodeBlock>
                    </div>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Set the color mode in the HTML with data-bs-theme. Do not rely on the
                            deprecated btn-close-white class for new Bootstrap 5.3 code.
                        </p>
                    </div>
                </section>

                <section className={styles.customSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / CUSTOMIZATION</p>
                            <h2>Adjust the close control with supported variables.</h2>
                        </div>
                        <p>
                            Bootstrap 5.3 exposes local CSS custom properties for the close icon
                            color, opacity, hover state, and focus shadow. Set them on a specific
                            class to scope the change.
                        </p>
                    </div>
                    <div className={styles.customGrid}>
                        <div className={styles.customTokenList}>
                            <article>
                                <span className={styles.tokenSwatch} />
                                <div>
                                    <b>--bs-btn-close-color</b>
                                    <small>Icon color</small>
                                </div>
                            </article>
                            <article>
                                <span className={styles.tokenOpacity}>70%</span>
                                <div>
                                    <b>--bs-btn-close-opacity</b>
                                    <small>Default opacity</small>
                                </div>
                            </article>
                            <article>
                                <span className={styles.tokenFocus}>
                                    <FiX aria-hidden="true" />
                                </span>
                                <div>
                                    <b>--bs-btn-close-focus-shadow</b>
                                    <small>Visible focus ring</small>
                                </div>
                            </article>
                        </div>
                        <CodeBlock label="Scoped close button variables">{variableCode}</CodeBlock>
                    </div>
                    <p className={styles.helperText}>
                        Set the variables in a selector that is applied to the button or its
                        component. Keep focus styling visible and verify contrast against the actual
                        surface.
                    </p>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.accessIcon}>
                        <FiCheck aria-hidden="true" />
                    </div>
                    <div className={styles.accessCopy}>
                        <p className={styles.eyebrow}>ACCESSIBILITY CHECK</p>
                        <h2>Name the action, preserve focus, and explain state.</h2>
                        <p>
                            Use a real button with an accessible name. Keep its hit area usable,
                            show keyboard focus, and ensure the control sits in a logical tab order.
                            After dismissing a large surface, move focus to a sensible remaining
                            control if the removed content contained focus.
                        </p>
                    </div>
                    <div className={styles.accessList}>
                        <span>
                            <FiCheck aria-hidden="true" /> Add a meaningful aria-label
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Use a real button element
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Keep visible focus styling
                        </span>
                    </div>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.practiceHeader}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your close button choices.</h2>
                            <p>Try to answer first, then expand the explanation.</p>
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
                            <p className={styles.eyebrow}>CHALLENGE / DISMISSIBLE RESOURCE CHIP</p>
                            <h2>Build a removable filter chip with a complete label.</h2>
                            <p>
                                Create a topic chip labeled CSS Grid and add a close control. Give
                                the button an accessible name that identifies the chip, remove it
                                when clicked, and include a way to restore it.
                            </p>
                        </div>
                        <span className={styles.challengeIcon}>
                            <FiX aria-hidden="true" />
                        </span>
                    </div>
                    <Challenge />
                    <p className={styles.challengeNote}>
                        <FiCheck aria-hidden="true" /> The chip's close control says what it
                        removes, and the restore action provides a reversible example.
                    </p>
                </section>

                <section className={styles.referenceSection}>
                    <div>
                        <p className={styles.eyebrow}>KEEP LEARNING</p>
                        <h2>Review the component and its dismiss behavior.</h2>
                        <p>
                            Bootstrap documents the close button style, disabled state, color mode,
                            and local CSS variables. The alert guide shows how dismiss controls
                            connect to Bootstrap's JavaScript plugin.
                        </p>
                    </div>
                    <div className={styles.referenceLinks}>
                        <a
                            href="https://getbootstrap.com/docs/5.3/components/close-button/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Close button docs <FiExternalLink aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/components/alerts/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Alert dismissal docs <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </section>

                <nav className={styles.pageNavigation} aria-label="Components topic navigation">
                    <NavLink to="/components/carousel" className={styles.previousLink}>
                        <span>PREVIOUS TOPIC</span>
                        <b>
                            <FiArrowRight aria-hidden="true" /> Carousel
                        </b>
                    </NavLink>
                    <NavLink to="/components/collapse" className={styles.nextLink}>
                        <span>NEXT TOPIC</span>
                        <b>
                            Collapse <FiArrowRight aria-hidden="true" />
                        </b>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

const Challenge = () => {
    const [visible, setVisible] = useState(true);

    return (
        <div className={styles.challengeDemo}>
            <div className={styles.challengeDemoHeader}>
                <span>FILTER PREVIEW</span>
                <span>LIVE ACTION</span>
            </div>
            <div className={styles.challengeDemoBody}>
                {visible ? (
                    <span className={styles.filterChip}>
                        CSS Grid
                        <button
                            type="button"
                            aria-label="Remove CSS Grid filter"
                            onClick={() => setVisible(false)}
                        >
                            <FiX aria-hidden="true" />
                        </button>
                    </span>
                ) : (
                    <div className={styles.removedChip}>
                        <span>CSS Grid filter removed.</span>
                        <button type="button" onClick={() => setVisible(true)}>
                            <FiRotateCcw aria-hidden="true" /> Restore filter
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CloseButton;
