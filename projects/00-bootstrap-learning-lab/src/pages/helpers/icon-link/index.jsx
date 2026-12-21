import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiDownload,
    FiExternalLink,
    FiFileText,
    FiInfo,
    FiLayers,
    FiMail,
    FiPackage,
    FiSettings,
    FiShield,
    FiShoppingBag,
    FiSliders,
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

const iconExamples = [
    {
        title: "Read the guide",
        detail: "Open an article or documentation page",
        icon: FiFileText,
        kind: "Read",
    },
    {
        title: "Download the starter",
        detail: "Get a file or resource",
        icon: FiDownload,
        kind: "Download",
    },
    {
        title: "Contact support",
        detail: "Start an email conversation",
        icon: FiMail,
        kind: "Contact",
    },
    {
        title: "View the repository",
        detail: "Open a project on another site",
        icon: FiExternalLink,
        kind: "External",
    },
];

const basicCode = [
    '<a class="icon-link" href="/guide">',
    "  Read the guide",
    '  <svg aria-hidden="true" focusable="false" viewBox="0 0 16 16">',
    "    <!-- decorative arrow icon -->",
    "  </svg>",
    "</a>",
].join("\n");

const hoverCode = [
    '<a class="icon-link icon-link-hover" href="/downloads">',
    "  Download the starter",
    '  <svg aria-hidden="true" focusable="false" viewBox="0 0 16 16">',
    "    <!-- decorative download icon -->",
    "  </svg>",
    "</a>",
].join("\n");

const customizeCode = [
    '<a class="icon-link icon-link-hover link-success"',
    '   href="/account"',
    '   style="--bs-icon-link-transform: translate3d(0, -.125rem, 0);">',
    "  Open account settings",
    '  <svg aria-hidden="true" focusable="false" viewBox="0 0 16 16">',
    "    <!-- decorative settings icon -->",
    "  </svg>",
    "</a>",
].join("\n");

const exercises = [
    {
        question: "What does Bootstrap's icon-link helper do?",
        answer: "It styles an anchor as an inline-flex link, aligns its text and icon, adds a consistent gap, and adjusts underline styling. The icon is sized relative to the text so the pair feels balanced.",
    },
    {
        question: "Which element should usually wrap an icon and a destination?",
        answer: "Use an anchor when the control navigates to a URL or resource. Use a button when it performs an action in the current page, such as opening a dialog or changing a setting.",
    },
    {
        question: "What does icon-link-hover add?",
        answer: "It animates the icon when the link is hovered. The helper uses a transform so the icon can shift without changing the text or destination.",
    },
    {
        question: "Can I use React Icons with Bootstrap's icon-link class?",
        answer: "Yes. React Icons render SVG elements, and the helper accepts any suitable icon or image. Bootstrap's helper does not require the Bootstrap Icons package.",
    },
    {
        question: "When should an icon be hidden from assistive technology?",
        answer: "Hide it when it is decorative and the visible link text already explains the destination. If the icon alone carries meaning, give it an accessible name or provide equivalent text.",
    },
    {
        question: "Is an icon-only link clear enough?",
        answer: "Often it is ambiguous. Give the link descriptive visible text or an accessible name that explains its destination. Do not rely on a tooltip as the only label.",
    },
    {
        question: "Can an icon link open a new tab?",
        answer: 'It can, but only when that behavior is useful and expected. If it opens a new tab, make that behavior clear to users, and include rel="noreferrer" with target="_blank" for external links.',
    },
    {
        question: "Why is a link different from a button even when both have icons?",
        answer: "The icon does not determine the control's role. A link navigates to a destination, while a button performs an action. Choose the element based on what happens when it is activated.",
    },
];

const IconLinkPage = () => {
    const [iconSide, setIconSide] = useState("right");
    const [hoverMotion, setHoverMotion] = useState(true);
    const [accent, setAccent] = useState("terracotta");
    const accentClass =
        accent === "green"
            ? styles.accentGreen
            : accent === "blue"
              ? styles.accentBlue
              : styles.accentTerracotta;
    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/helpers">Helpers</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Icon link</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> HELPERS / ICON LINK
                        </p>
                        <h1>Pair a clear destination with a helpful icon.</h1>
                        <p className={styles.heroText}>
                            Bootstrap's <code>icon-link</code> helper neatly aligns an icon and link
                            text, adds breathing room, and styles the underline. Use it to make a
                            useful destination easier to scan without letting the icon replace the
                            link's meaning.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#icon-link-playground">
                                Try the playground <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/helpers/icon-link/"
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
                                <i /> LINK PREVIEW
                            </span>
                            <FiPackage aria-hidden="true" />
                        </div>
                        <div className={styles.heroLinkCard}>
                            <span className={styles.heroIcon}>
                                <FiFileText aria-hidden="true" />
                            </span>
                            <span>
                                <b>Bootstrap layout guide</b>
                                <small>Learn grid, containers, and breakpoints</small>
                            </span>
                            <FiArrowRight className={styles.heroArrow} aria-hidden="true" />
                        </div>
                        <div className={styles.visualFoot}>
                            <span>TEXT + ICON</span>
                            <b>One clear destination</b>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>An icon supports the link. It does not explain it.</h2>
                    </div>
                    <p className={styles.introText}>
                        An icon link is still a normal anchor. Bootstrap handles the inline
                        alignment, icon size, spacing, and underline details. The text should tell
                        people where the link goes, while the icon gives a small visual cue.
                        Bootstrap Icons are not required: any suitable SVG, including a React Icon,
                        can be used.
                    </p>
                </section>

                <section className={styles.exampleSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / EVERYDAY EXAMPLES</p>
                            <h2>Choose icons that reinforce the destination.</h2>
                        </div>
                        <p>
                            These examples use clear link labels and decorative icons. The icon does
                            not add meaning that is missing from the text.
                        </p>
                    </div>
                    <div className={styles.exampleGrid}>
                        {iconExamples.map(({ title, detail, icon: Icon, kind }) => (
                            <article className={styles.exampleCard} key={kind}>
                                <span className={styles.exampleKind}>{kind.toUpperCase()}</span>
                                <a
                                    className={styles.exampleLink}
                                    href="#icon-link-playground"
                                    onClick={(event) => event.preventDefault()}
                                >
                                    {title}
                                    <Icon aria-hidden="true" />
                                </a>
                                <p>{detail}</p>
                            </article>
                        ))}
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Use an anchor for navigation, such as opening a guide or downloading a
                            file. If clicking should perform an in-page action, use a button and
                            style it as a button instead.
                        </p>
                    </div>
                </section>

                <section className={styles.playgroundSection} id="icon-link-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / INTERACTIVE PLAYGROUND</p>
                            <h2>Place the icon and tune its motion.</h2>
                        </div>
                        <p>
                            Change the icon side, hover motion, and accent color. Hover with a
                            pointer or focus the links with your keyboard.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controls}>
                            <div className={styles.controlHeading}>
                                <FiSliders aria-hidden="true" />
                                <b>Link settings</b>
                                <span>LIVE</span>
                            </div>
                            <fieldset className={styles.settingGroup}>
                                <legend>Icon position</legend>
                                <div>
                                    <label
                                        className={
                                            iconSide === "left"
                                                ? styles.choiceActive
                                                : styles.choice
                                        }
                                    >
                                        <input
                                            type="radio"
                                            name="icon-position"
                                            value="left"
                                            checked={iconSide === "left"}
                                            onChange={() => setIconSide("left")}
                                        />
                                        Before text
                                    </label>
                                    <label
                                        className={
                                            iconSide === "right"
                                                ? styles.choiceActive
                                                : styles.choice
                                        }
                                    >
                                        <input
                                            type="radio"
                                            name="icon-position"
                                            value="right"
                                            checked={iconSide === "right"}
                                            onChange={() => setIconSide("right")}
                                        />
                                        After text
                                    </label>
                                </div>
                            </fieldset>
                            <fieldset className={styles.settingGroup}>
                                <legend>Link color</legend>
                                <div>
                                    <label
                                        className={
                                            accent === "terracotta"
                                                ? styles.colorChoiceActive
                                                : styles.colorChoice
                                        }
                                    >
                                        <input
                                            type="radio"
                                            name="link-color"
                                            value="terracotta"
                                            checked={accent === "terracotta"}
                                            onChange={() => setAccent("terracotta")}
                                        />
                                        <i className={styles.swatchTerracotta} />
                                        Terracotta
                                    </label>
                                    <label
                                        className={
                                            accent === "green"
                                                ? styles.colorChoiceActive
                                                : styles.colorChoice
                                        }
                                    >
                                        <input
                                            type="radio"
                                            name="link-color"
                                            value="green"
                                            checked={accent === "green"}
                                            onChange={() => setAccent("green")}
                                        />
                                        <i className={styles.swatchGreen} />
                                        Green
                                    </label>
                                    <label
                                        className={
                                            accent === "blue"
                                                ? styles.colorChoiceActive
                                                : styles.colorChoice
                                        }
                                    >
                                        <input
                                            type="radio"
                                            name="link-color"
                                            value="blue"
                                            checked={accent === "blue"}
                                            onChange={() => setAccent("blue")}
                                        />
                                        <i className={styles.swatchBlue} />
                                        Blue
                                    </label>
                                </div>
                            </fieldset>
                            <label className={styles.motionToggle}>
                                <input
                                    type="checkbox"
                                    checked={hoverMotion}
                                    onChange={(event) => setHoverMotion(event.target.checked)}
                                />
                                <span>
                                    <b>Move icon on hover</b>
                                    <small>Try hover, then Tab to the link.</small>
                                </span>
                            </label>
                            <p className={styles.keyboardHint}>
                                <FiSettings aria-hidden="true" /> Focus an example with{" "}
                                <kbd>Tab</kbd> to check its keyboard state.
                            </p>
                        </div>
                        <div className={`${styles.preview} ${accentClass}`}>
                            <div className={styles.previewHeader}>
                                <span>LIVE PREVIEW</span>
                                <span className={styles.previewStatus}>
                                    <i /> {accent.toUpperCase()}
                                </span>
                            </div>
                            <div className={styles.previewBody}>
                                <div className={styles.previewTitle}>
                                    <span>
                                        <FiShoppingBag aria-hidden="true" />
                                    </span>
                                    <div>
                                        <small>RESOURCE CENTER</small>
                                        <h3>Pick up where you left off</h3>
                                    </div>
                                </div>
                                <p className={styles.previewDescription}>
                                    Open the lesson notes or download the companion files for this
                                    module.
                                </p>
                                <div className={styles.previewLinks}>
                                    <a
                                        className={
                                            hoverMotion ? styles.iconLinkHover : styles.iconLink
                                        }
                                        href="#icon-link-playground"
                                        onClick={(event) => event.preventDefault()}
                                    >
                                        {iconSide === "left" && <FiFileText aria-hidden="true" />}
                                        Read the lesson notes
                                        {iconSide === "right" && <FiFileText aria-hidden="true" />}
                                    </a>
                                    <a
                                        className={
                                            hoverMotion ? styles.iconLinkHover : styles.iconLink
                                        }
                                        href="#icon-link-playground"
                                        onClick={(event) => event.preventDefault()}
                                    >
                                        {iconSide === "left" && <FiDownload aria-hidden="true" />}
                                        Download the files
                                        {iconSide === "right" && <FiDownload aria-hidden="true" />}
                                    </a>
                                </div>
                            </div>
                            <div className={styles.previewFooter}>
                                <FiInfo aria-hidden="true" /> Each link says where it goes, even
                                without its icon.
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.conceptSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / APPLY THE HELPER</p>
                            <h2>Start with an anchor and add the icon-link class.</h2>
                        </div>
                        <p>
                            The icon can sit before or after the words. Use{" "}
                            <code>aria-hidden="true"</code> when the icon is decorative and the
                            visible link label already communicates the destination.
                        </p>
                    </div>
                    <div className={styles.conceptGrid}>
                        <article className={styles.conceptCard}>
                            <span>01</span>
                            <FiLayers aria-hidden="true" />
                            <h3>Keep the anchor</h3>
                            <p>
                                The <code>icon-link</code> helper styles an anchor. Keep a real{" "}
                                <code>href</code> so it works as a link.
                            </p>
                        </article>
                        <article className={styles.conceptCard}>
                            <span>02</span>
                            <FiPackage aria-hidden="true" />
                            <h3>Add a useful icon</h3>
                            <p>
                                Choose an SVG, Bootstrap Icon, React Icon, or image that supports
                                the link's purpose.
                            </p>
                        </article>
                        <article className={styles.conceptCard}>
                            <span>03</span>
                            <FiSliders aria-hidden="true" />
                            <h3>Enhance hover carefully</h3>
                            <p>
                                Add <code>icon-link-hover</code> for a small icon movement that
                                helps signal interaction.
                            </p>
                        </article>
                    </div>
                    <CodeBlock label="Basic icon link with the icon after the text">
                        {basicCode}
                    </CodeBlock>
                    <CodeBlock label="Add the icon movement on hover">{hoverCode}</CodeBlock>
                    <CodeBlock label="Combine with color utilities and a custom movement">
                        {customizeCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Bootstrap's helper uses inline flexbox, a default icon-to-text gap, and
                            icon sizing based on <code>1em</code>. The hover variant moves the icon.
                            Bootstrap's docs use Bootstrap Icons in examples, but the helper can
                            work with any appropriate icon or image.
                        </p>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / ACCESSIBILITY AND LINK SEMANTICS</p>
                            <h2>Make the destination clear in words.</h2>
                        </div>
                        <p>
                            Icons are helpful visual cues, but people use links in different ways.
                            Keep text meaningful, preserve keyboard focus, and use the right HTML
                            element for the job.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Use descriptive link text</b>
                                    <small>
                                        Say “Read the setup guide” instead of “Click here.”
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Hide decorative icons</b>
                                    <small>
                                        Use <code>aria-hidden="true"</code> when the text already
                                        names the destination.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Give icon-only links an accessible name</b>
                                    <small>
                                        Provide visible text when possible, or a concise accessible
                                        label.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Keep a visible keyboard focus style</b>
                                    <small>
                                        Users should be able to find the link with Tab and Shift +
                                        Tab.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Use links for destinations and buttons for actions</b>
                                    <small>
                                        Choose semantics by behavior, not by how the control looks.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <aside className={styles.accessNote}>
                            <FiShield aria-hidden="true" />
                            <b>The text carries the destination.</b>
                            <p>
                                A decorative arrow should not be the only clue that the link opens
                                another page. Write labels that make sense when read by themselves.
                            </p>
                        </aside>
                    </div>
                    <div className={styles.stateCompare}>
                        <div>
                            <span>GOOD / DESCRIPTIVE</span>
                            <a
                                href="#icon-link-playground"
                                onClick={(event) => event.preventDefault()}
                            >
                                Read the installation guide <FiArrowRight aria-hidden="true" />
                            </a>
                            <small>Text names the destination</small>
                        </div>
                        <div>
                            <span>UNCLEAR / VAGUE</span>
                            <a
                                href="#icon-link-playground"
                                onClick={(event) => event.preventDefault()}
                            >
                                Click here <FiArrowRight aria-hidden="true" />
                            </a>
                            <small>Destination is not clear</small>
                        </div>
                        <div>
                            <span>ICON ONLY</span>
                            <a
                                aria-label="Open account settings"
                                href="#icon-link-playground"
                                onClick={(event) => event.preventDefault()}
                            >
                                <FiSettings aria-hidden="true" />
                            </a>
                            <small>Needs an accessible name</small>
                        </div>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check what makes an icon link useful.</h2>
                        </div>
                        <p>Try each question, then open it to compare your answer.</p>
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
                            <FiPackage aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Create a small resource list.</h2>
                        <p>
                            Build three links for reading a guide, downloading a sample, and
                            contacting support. Add an icon to each link, then check that every link
                            still makes sense if you hide its icon.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE SOLUTION</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <ol>
                            <li>
                                Use anchors with meaningful destinations such as <code>/guide</code>
                                , <code>/sample.zip</code>, and{" "}
                                <code>mailto:support@example.com</code>.
                            </li>
                            <li>
                                Write descriptive labels: “Read the setup guide,” “Download the
                                sample project,” and “Email support.”
                            </li>
                            <li>
                                Add <code>icon-link</code> to each anchor and optionally{" "}
                                <code>icon-link-hover</code> when the small movement improves
                                feedback.
                            </li>
                            <li>
                                Place an SVG icon beside each label and mark it{" "}
                                <code>aria-hidden="true"</code> if decorative.
                            </li>
                            <li>
                                Check link color contrast, underline visibility, hover behavior, and
                                keyboard focus.
                            </li>
                            <li>
                                Open the page with a screen reader or inspect its accessible names
                                to confirm each destination is announced clearly.
                            </li>
                        </ol>
                        <p>
                            If a control changes the page without navigating, use a button instead
                            of pretending it is a link.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Good icon links stay clear with or without the icon.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> Add <code>icon-link</code> to a real
                            anchor with a useful <code>href</code>.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> The helper aligns and spaces the icon
                            with its label.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Add <code>icon-link-hover</code> for a
                            small hover movement.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Decorative icons should be hidden from
                            assistive technology.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Make the text name the destination and
                            preserve focus styles.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Helper topic navigation">
                    <NavLink to="/helpers/focus-ring">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowLeft aria-hidden="true" /> Focus ring
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/helpers/position">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Position <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default IconLinkPage;
