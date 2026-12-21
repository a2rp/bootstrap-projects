import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiEye,
    FiInfo,
    FiMousePointer,
    FiSearch,
    FiShield,
    FiVolume2,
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

const hiddenTextCode = [
    '<h2 class="visually-hidden">Account settings</h2>',
    "<p>These preferences control your profile.</p>",
].join("\n");

const iconButtonCode = [
    '<button type="button" class="btn btn-primary">',
    '  <svg aria-hidden="true"><!-- search icon --></svg>',
    '  <span class="visually-hidden">Search</span>',
    "</button>",
].join("\n");

const skipLinkCode = [
    '<a class="visually-hidden-focusable" href="#main-content">',
    "  Skip to main content",
    "</a>",
    '<main id="main-content">...</main>',
].join("\n");

const containerCode = [
    '<div class="visually-hidden-focusable">',
    '  <a href="#first">Skip to first section</a>',
    '  <a href="#second">Skip to second section</a>',
    "</div>",
].join("\n");

const exercises = [
    {
        question: "What does visually-hidden do?",
        answer: "It hides an element visually while keeping it available to assistive technologies such as screen readers. It is useful for text that adds meaning to an interface but does not need to appear on screen.",
    },
    {
        question: "How is visually-hidden-focusable different?",
        answer: "It hides content by default and makes it visible when it receives keyboard focus. This is useful for skip links that should appear when a keyboard user reaches them.",
    },
    {
        question: "When should an icon-only button use visually-hidden text?",
        answer: "When the button has no visible label, add text such as Search inside visually-hidden so its accessible name is clear. Hide the icon from assistive technology if the text already names the action.",
    },
    {
        question: "Should visually-hidden be used to hide a button users are expected to click?",
        answer: "No. The normal helper removes content from the visual interface. Use visually-hidden-focusable for keyboard-reachable skip controls, or use a visible button if the action is meant for everyone.",
    },
    {
        question: "Does visually-hidden replace aria-label everywhere?",
        answer: "No. Both can provide an accessible name in the right context. Hidden text is often easy to maintain and localize with the button content, while aria-label can be useful when no text node fits. Choose one clear name and avoid duplicate announcements.",
    },
    {
        question: "Can an entire container use visually-hidden-focusable?",
        answer: "Yes. Bootstrap supports the focusable helper on a container. The container becomes visible when it or a child receives focus, using focus-within behavior.",
    },
];

const VisuallyHiddenPage = () => {
    const [showAssistiveText, setShowAssistiveText] = useState(false);
    const [focusDemo, setFocusDemo] = useState(false);

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/helpers">Helpers</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Visually hidden</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiEye aria-hidden="true" /> HELPERS / VISUALLY HIDDEN
                        </p>
                        <h1>Keep helpful words available without showing them.</h1>
                        <p className={styles.heroText}>
                            Bootstrap's <code>visually-hidden</code> helper hides content on screen
                            while keeping it available to assistive technology. The focusable
                            version reveals keyboard navigation links when they receive focus.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#visually-hidden-playground">
                                Try the playground <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/helpers/visually-hidden/"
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
                                <i /> VISUAL / ACCESSIBLE NAME
                            </span>
                            <FiVolume2 aria-hidden="true" />
                        </div>
                        <div className={styles.heroSample}>
                            <button type="button">
                                <FiSearch aria-hidden="true" />
                                <span className={styles.srOnly}>Search</span>
                            </button>
                            <div>
                                <small>ICON-ONLY CONTROL</small>
                                <b>Search</b>
                                <p>
                                    The icon is visible. A text name is available to assistive
                                    technology.
                                </p>
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>HIDDEN VISUALLY</span>
                            <b>Meaning stays available</b>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Hide pixels, not meaning.</h2>
                    </div>
                    <p className={styles.introText}>
                        Some interfaces need extra words for screen readers without adding more
                        visible text. The <code>visually-hidden</code> helper keeps those words in
                        the accessibility tree. Use it for a useful heading, a control's accessible
                        name, or supporting context, and keep interactive controls visible unless
                        they are a keyboard skip link.
                    </p>
                </section>

                <section className={styles.playgroundSection} id="visually-hidden-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INTERACTIVE PLAYGROUND</p>
                            <h2>Compare visible content with its hidden text.</h2>
                        </div>
                        <p>
                            Toggle a learning aid that shows the screen-reader-only label used by
                            the icon button. Then use Tab or the focus buttons to inspect the
                            skip-link behavior.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controls}>
                            <div className={styles.controlHeading}>
                                <FiMousePointer aria-hidden="true" />
                                <b>Accessibility preview</b>
                                <span>LIVE</span>
                            </div>
                            <label className={styles.toggleControl}>
                                <input
                                    type="checkbox"
                                    checked={showAssistiveText}
                                    onChange={(event) => setShowAssistiveText(event.target.checked)}
                                />
                                <span>
                                    <b>Show hidden label in this teaching preview</b>
                                    <small>
                                        This visual aid does not change the button's real accessible
                                        name.
                                    </small>
                                </span>
                            </label>
                            <div className={styles.focusControls}>
                                <button type="button" onClick={() => setFocusDemo(true)}>
                                    Focus the skip link
                                </button>
                                <button type="button" onClick={() => setFocusDemo(false)}>
                                    Reset focus demo
                                </button>
                            </div>
                            <div className={styles.focusHint}>
                                <FiInfo aria-hidden="true" />
                                <p>
                                    A visual simulation cannot replace testing with a screen reader.
                                    Use the helper for real text in the page, not as a substitute
                                    for accessibility checks.
                                </p>
                            </div>
                        </div>
                        <div className={styles.previewColumn}>
                            <div className={styles.previewHeader}>
                                <span>SEARCH CONTROL</span>
                                <span>
                                    {showAssistiveText
                                        ? "LABEL SHOWN FOR LEARNING"
                                        : "LABEL VISUALLY HIDDEN"}
                                </span>
                            </div>
                            <div className={styles.previewSurface}>
                                <div className={styles.previewMeta}>
                                    <span>DEMO TOOLBAR</span>
                                    <FiEye aria-hidden="true" />
                                </div>
                                <div className={styles.demoToolbar}>
                                    <button type="button" className={styles.searchButton}>
                                        <FiSearch aria-hidden="true" />
                                        <span className={styles.srOnly}>Search</span>
                                    </button>
                                    {showAssistiveText && (
                                        <span className={styles.learningLabel}>
                                            Search{" "}
                                            <small>shown only in this teaching preview</small>
                                        </span>
                                    )}
                                    <span className={styles.demoHint}>
                                        This button has a text name even when it is not visible.
                                    </span>
                                </div>
                                <div className={styles.skipDemo}>
                                    <a
                                        href="#main-content-demo"
                                        className={`${styles.skipLink} ${focusDemo ? styles.skipLinkForced : ""}`}
                                        onFocus={() => setFocusDemo(true)}
                                        onBlur={() => setFocusDemo(false)}
                                    >
                                        Skip to main content
                                    </a>
                                    <main id="main-content-demo" tabIndex="-1">
                                        Main content target
                                    </main>
                                </div>
                                <div className={styles.previewFoot}>
                                    <span>TRY KEYBOARD FOCUS</span>
                                    <b>Tab to reveal the skip link</b>
                                </div>
                            </div>
                            <div className={styles.previewCaption}>
                                <FiInfo aria-hidden="true" /> The skip link is hidden until focused,
                                then it becomes visible and usable.
                            </div>
                        </div>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            The checkbox only reveals an extra visual explanation in this demo. The
                            real search button always has the accessible name “Search” from its
                            hidden text.
                        </p>
                    </div>
                </section>

                <section className={styles.conceptSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / HIDDEN SUPPORTING TEXT</p>
                            <h2>Add context that is not repeated visually.</h2>
                        </div>
                        <p>
                            A hidden heading can help organize a section for assistive technology
                            when a visible heading would be redundant or would disrupt the visual
                            design.
                        </p>
                    </div>
                    <div className={styles.exampleGrid}>
                        <article className={styles.exampleCard}>
                            <span>VISIBLE CONTENT</span>
                            <div className={styles.visibleExample}>
                                <h3>Account preferences</h3>
                                <p>Choose how your profile appears to other people.</p>
                            </div>
                            <small>A visible heading fits the layout.</small>
                        </article>
                        <article className={styles.exampleCard}>
                            <span>HIDDEN HEADING</span>
                            <div className={styles.hiddenExample}>
                                <h3 className={styles.srOnly}>Account preferences</h3>
                                <p>Choose how your profile appears to other people.</p>
                                <div className={styles.hiddenHint}>
                                    <FiVolume2 aria-hidden="true" /> Screen readers can still find
                                    the section heading.
                                </div>
                            </div>
                            <small>Use hidden headings only when they add useful structure.</small>
                        </article>
                    </div>
                    <CodeBlock label="Keep a useful heading available to assistive technology">
                        {hiddenTextCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Do not add a hidden heading merely to make the outline look longer. It
                            should describe the content that follows and make navigation clearer.
                        </p>
                    </div>
                </section>

                <section className={styles.controlsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / NAME ICON-ONLY CONTROLS</p>
                            <h2>Give a button a clear accessible name.</h2>
                        </div>
                        <p>
                            An icon can communicate visually, but assistive technology needs a text
                            name. Put a visually hidden label inside the button and hide a
                            decorative icon from the accessibility tree.
                        </p>
                    </div>
                    <div className={styles.iconButtonDemo}>
                        <button type="button" aria-label="Search" className={styles.searchButton}>
                            <FiSearch aria-hidden="true" />
                            <span className={styles.srOnly}>Search</span>
                        </button>
                        <div>
                            <b>Visible: search icon</b>
                            <small>Accessible name: Search</small>
                        </div>
                        <span className={styles.statusPill}>
                            <FiCheck aria-hidden="true" /> Named
                        </span>
                    </div>
                    <CodeBlock label="Add a hidden text label to an icon button">
                        {iconButtonCode}
                    </CodeBlock>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Do not add both an aria-label and hidden text that say the same thing
                            unless you have a specific reason. One concise accessible name is easier
                            to maintain and translate.
                        </p>
                    </div>
                </section>

                <section className={styles.skipSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / FOCUSABLE SKIP LINKS</p>
                            <h2>Reveal navigation help when the keyboard reaches it.</h2>
                        </div>
                        <p>
                            <code>visually-hidden-focusable</code> hides a link by default and
                            displays it on focus. This pattern lets keyboard users skip repeated
                            navigation and jump to the main content.
                        </p>
                    </div>
                    <div className={styles.skipGrid}>
                        <article className={styles.skipCard}>
                            <span>BEFORE FOCUS</span>
                            <div className={styles.skipMock}>
                                The skip link is visually hidden until keyboard focus.
                            </div>
                            <small>Use Tab to reach it.</small>
                        </article>
                        <article className={styles.skipCard}>
                            <span>ON FOCUS</span>
                            <a href="#skip-content-demo" className={styles.skipLink}>
                                Skip to main content <FiArrowRight aria-hidden="true" />
                            </a>
                            <small>The focused link becomes visible and can be activated.</small>
                        </article>
                    </div>
                    <CodeBlock label="Create a keyboard-accessible skip link">
                        {skipLinkCode}
                    </CodeBlock>
                    <CodeBlock label="A focusable container can reveal its children">
                        {containerCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Make sure the link target exists and the destination is useful. After a
                            jump, consider whether focus should move to the main region for a smooth
                            keyboard experience.
                        </p>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / USE IT WITH CARE</p>
                            <h2>Hidden content should help, not surprise.</h2>
                        </div>
                        <p>
                            Keep accessible text concise and connected to the visible interface.
                            Hidden information can be confusing when it changes the meaning of a
                            control without a clear reason.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Use meaningful, concise words</b>
                                    <small>
                                        Labels should describe an action or the content that
                                        follows.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Keep hidden text in the right context</b>
                                    <small>
                                        Place the label inside the button, link, or relevant
                                        section.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Use the focusable variant for skip controls</b>
                                    <small>
                                        Keyboard users must be able to focus and activate the link.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Do not hide information everyone needs</b>
                                    <small>
                                        Important instructions should be visible to all users.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Test with keyboard and assistive technology</b>
                                    <small>
                                        Confirm reading order, accessible names, and focus
                                        visibility.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <aside className={styles.accessNote}>
                            <FiShield aria-hidden="true" />
                            <b>Accessible text still needs good content.</b>
                            <p>
                                The helper controls presentation. It cannot fix a vague label,
                                missing keyboard support, or a confusing interaction.
                            </p>
                        </aside>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Choose the right hidden-text pattern.</h2>
                        </div>
                        <p>
                            Decide whether each case needs always-available hidden content or
                            content that appears on focus.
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
                            <FiMousePointer aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Add a skip link and a labeled icon button.</h2>
                        <p>
                            Make a page with a navigation bar, a skip link that appears on keyboard
                            focus, and a search button that shows only an icon while retaining an
                            accessible name.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE SOLUTION</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <ol>
                            <li>
                                Place a <code>visually-hidden-focusable</code> anchor before the
                                repeated navigation.
                            </li>
                            <li>
                                Point its href to a unique id on the page's main content region.
                            </li>
                            <li>
                                Give the search button a real button type and include a concise{" "}
                                <code>visually-hidden</code> text label.
                            </li>
                            <li>
                                Mark the decorative search icon <code>aria-hidden="true"</code>.
                            </li>
                            <li>
                                Use Tab to verify the skip link appears with a visible focus state.
                            </li>
                            <li>
                                Test the button name and the page's reading order with a screen
                                reader.
                            </li>
                        </ol>
                        <p>
                            Keep the label text and icon meaning consistent so the control is easy
                            to understand for everyone.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Hide a visual element while keeping its purpose clear.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> Use <code>visually-hidden</code> for
                            screen-reader text.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Use{" "}
                            <code>visually-hidden-focusable</code> for focus-revealed skip links.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Give icon-only controls a concise
                            accessible name.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Keep essential information visible to all
                            users.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Test keyboard focus and assistive
                            technology behavior.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Helper topic navigation">
                    <NavLink to="/helpers/vertical-rule">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowLeft aria-hidden="true" /> Vertical rule
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/getting-started/accessibility">
                        <span>
                            <small>REVIEW ACCESSIBILITY</small>
                            <b>
                                Accessibility <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default VisuallyHiddenPage;
