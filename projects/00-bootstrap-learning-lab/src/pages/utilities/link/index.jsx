import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiInfo,
    FiLink,
    FiShield,
    FiSliders,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const linkColors = [
    "primary",
    "secondary",
    "success",
    "danger",
    "warning",
    "info",
    "dark",
    "emphasis",
];
const opacityValues = [10, 25, 50, 75, 100];
const underlineValues = [0, 25, 50, 75, 100];

const exercises = [
    {
        question: "Which class changes the space between link text and its underline?",
        answer: "Use link-offset-1, link-offset-2, or link-offset-3. The offset is measured in em units, so it scales with the current font size.",
    },
    {
        question: "How do you set the underline color separately from the link text color?",
        answer: "Use a link-underline color utility such as link-underline-primary. This lets the decoration use a different theme color from the anchor text.",
    },
    {
        question: "What does link-underline-opacity-0 do?",
        answer: "It makes the underline transparent while leaving the link text visible. Consider adding a hover or focus underline so people can still recognize the link as interactive.",
    },
    {
        question: "How can a link show a stronger underline on hover?",
        answer: "Combine link-underline with an underline opacity such as link-underline-opacity-25 and a hover variant such as link-underline-opacity-100-hover. You can also use link-offset-3-hover to adjust the offset on hover.",
    },
    {
        question: "Why can link-opacity-25 reduce accessibility?",
        answer: "Reducing opacity blends the link color with its background and can lower contrast. Check every link state on the actual surface, and avoid low-opacity text for important links.",
    },
    {
        question: "Are these link utilities included in every Bootstrap 5 release?",
        answer: "The Link utilities documented here were added in Bootstrap 5.3. Confirm your installed version includes them before using these classes.",
    },
    {
        question: "Should a link's meaning be communicated only by its color?",
        answer: "No. Use meaningful link text, preserve sufficient contrast, and provide a visible cue such as an underline. A color alone can be difficult to perceive and is not announced as meaning by itself.",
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

const LinkPage = () => {
    const [color, setColor] = useState("primary");
    const [opacity, setOpacity] = useState(100);
    const [underlineOpacity, setUnderlineOpacity] = useState(25);
    const [offset, setOffset] = useState(2);
    const [hoverUnderline, setHoverUnderline] = useState(true);
    const colorClass = color === "emphasis" ? "link-body-emphasis" : `link-${color}`;
    const underlineClass = `link-underline-opacity-${underlineOpacity}`;
    const offsetClass = `link-offset-${offset}`;
    const utilityClasses = [
        colorClass,
        `link-opacity-${opacity}`,
        "link-underline",
        `link-underline-${color === "emphasis" ? "dark" : color}`,
        underlineClass,
        offsetClass,
        ...(hoverUnderline ? ["link-underline-opacity-100-hover", "link-offset-3-hover"] : []),
    ].join(" ");
    const demoColorClass = styles[`demoColor${color[0].toUpperCase()}${color.slice(1)}`];

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/utilities">Utilities</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Link</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLink aria-hidden="true" /> UTILITIES / LINK
                        </p>
                        <h1>Make links clear, readable, and easy to follow.</h1>
                        <p className={styles.heroText}>
                            Bootstrap link utilities help style link color, opacity, underline
                            color, underline opacity, and underline offset. Combine these small
                            pieces to create clear interaction states while keeping the link
                            readable and recognizable.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#link-playground">
                                Try the link builder <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/utilities/link/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official Bootstrap guide <FiArrowRight aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Example of a link with a clear underline"
                    >
                        <div className={styles.visualTop}>
                            <span>
                                <i /> COLOR / UNDERLINE / HOVER
                            </span>
                            <FiExternalLink aria-hidden="true" />
                        </div>
                        <div className={styles.heroLinkCard}>
                            <span>RESOURCE LINK</span>
                            <a href="#link-playground">
                                Read the component guide <FiArrowRight aria-hidden="true" />
                            </a>
                            <small>Visible text + underline + focus</small>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>INTERACTION CUE</span>
                            <b>Color is only one part</b>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Style the anchor and its text decoration.</h2>
                    </div>
                    <p className={styles.introText}>
                        Link utilities target anchors. They can adjust the link color and opacity,
                        then control underline color, opacity, and offset. Many opacity, offset, and
                        underline-opacity options also have hover variants. These classes style a
                        link; your HTML still needs a useful destination and meaningful link text.
                    </p>
                </section>

                <section className={styles.playgroundSection} id="link-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INTERACTIVE LINK BUILDER</p>
                            <h2>Mix color, opacity, underline, and offset.</h2>
                        </div>
                        <p>
                            Choose a theme color, opacity, underline strength, and offset. Hover or
                            keyboard-focus the preview to see the optional underline emphasis.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controls}>
                            <div className={styles.controlHeading}>
                                <FiSliders aria-hidden="true" />
                                <b>Link controls</b>
                                <span>LIVE</span>
                            </div>
                            <label className={styles.selectControl}>
                                <span>Link color</span>
                                <select
                                    value={color}
                                    onChange={(event) => setColor(event.target.value)}
                                >
                                    {linkColors.map((item) => (
                                        <option value={item} key={item}>
                                            {item === "emphasis"
                                                ? "Body emphasis"
                                                : item[0].toUpperCase() + item.slice(1)}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <label className={styles.selectControl}>
                                <span>Link opacity</span>
                                <select
                                    value={opacity}
                                    onChange={(event) => setOpacity(Number(event.target.value))}
                                >
                                    {opacityValues.map((value) => (
                                        <option value={value} key={value}>
                                            {value}%
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <label className={styles.selectControl}>
                                <span>Underline opacity</span>
                                <select
                                    value={underlineOpacity}
                                    onChange={(event) =>
                                        setUnderlineOpacity(Number(event.target.value))
                                    }
                                >
                                    {underlineValues.map((value) => (
                                        <option value={value} key={value}>
                                            {value}%
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <label className={styles.selectControl}>
                                <span>Underline offset</span>
                                <select
                                    value={offset}
                                    onChange={(event) => setOffset(Number(event.target.value))}
                                >
                                    <option value="1">Offset 1</option>
                                    <option value="2">Offset 2</option>
                                    <option value="3">Offset 3</option>
                                </select>
                            </label>
                            <label className={styles.toggleControl}>
                                <input
                                    type="checkbox"
                                    checked={hoverUnderline}
                                    onChange={(event) => setHoverUnderline(event.target.checked)}
                                />
                                <span>
                                    <b>Emphasize underline on hover</b>
                                    <small>Also increase the offset on hover.</small>
                                </span>
                            </label>
                        </div>
                        <div className={styles.previewColumn}>
                            <div className={styles.previewHeader}>
                                <span>LIVE LINK PREVIEW</span>
                                <span>
                                    {color.toUpperCase()} / {opacity}%
                                </span>
                            </div>
                            <div className={styles.previewSurface}>
                                <div className={styles.previewMeta}>
                                    <span>ACCOUNT RESOURCE</span>
                                    <span>Hover or focus the link</span>
                                </div>
                                <div className={styles.linkCard}>
                                    <span>HELP CENTER</span>
                                    <a
                                        className={`${styles.demoLink} ${demoColorClass} ${hoverUnderline ? styles.hoverUnderline : ""}`}
                                        href="#link-patterns"
                                        style={{
                                            "--link-opacity": opacity / 100,
                                            "--underline-opacity": underlineOpacity / 100,
                                            "--underline-offset": `${offset * 0.125}em`,
                                        }}
                                    >
                                        Open the billing guide <FiExternalLink aria-hidden="true" />
                                    </a>
                                    <p>
                                        Specific link text tells people where this action will take
                                        them.
                                    </p>
                                </div>
                                <div className={styles.previewFoot}>
                                    <span>BOOTSTRAP CLASSES</span>
                                    <code>{utilityClasses}</code>
                                </div>
                            </div>
                            <div className={styles.previewCaption}>
                                <FiInfo aria-hidden="true" /> Low opacity can weaken contrast. Check
                                the actual text and underline against the background in each state.
                            </div>
                        </div>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            This playground previews the CSS behavior locally and prints the
                            corresponding Bootstrap utility classes. The classes documented here are
                            available in Bootstrap 5.3 and later.
                        </p>
                    </div>
                </section>

                <section className={styles.opacitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / LINK OPACITY</p>
                            <h2>Adjust link color opacity with care.</h2>
                        </div>
                        <p>
                            Link opacity utilities set the alpha of the link color. Available steps
                            are 10, 25, 50, 75, and 100. Hover variants use the suffix -hover.
                        </p>
                    </div>
                    <div className={styles.opacityDemo}>
                        {opacityValues.map((value) => (
                            <article key={value}>
                                <span>{value}%</span>
                                <a href="#link-playground" style={{ opacity: value / 100 }}>
                                    Open the project details
                                </a>
                                <code>link-opacity-{value}</code>
                            </article>
                        ))}
                    </div>
                    <CodeBlock label="Set opacity by default or on hover">
                        {
                            '<a class="link-primary link-opacity-50" href="/guide">\n  Read the guide\n</a>\n<a class="link-primary link-opacity-50-hover" href="/guide">\n  Opacity changes when hovered\n</a>'
                        }
                    </CodeBlock>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Low opacity can make text hard to distinguish from its background. Keep
                            important links readable in default, hover, focus, and visited states.
                        </p>
                    </div>
                </section>

                <section className={styles.underlineSection} id="link-patterns">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / UNDERLINE COLOR AND OFFSET</p>
                            <h2>Style the underline independently from the text.</h2>
                        </div>
                        <p>
                            Use link-underline-color classes to choose a decoration color. Use
                            link-offset-1 through link-offset-3 to move the underline away from the
                            text. Offsets use em units and scale with text size.
                        </p>
                    </div>
                    <div className={styles.underlineGrid}>
                        <article>
                            <span>UNDERLINE COLOR</span>
                            <div className={styles.underlineSwatches}>
                                <a href="#link-patterns" className={styles.underlinePrimary}>
                                    Primary underline
                                </a>
                                <a href="#link-patterns" className={styles.underlineSuccess}>
                                    Success underline
                                </a>
                                <a href="#link-patterns" className={styles.underlineDanger}>
                                    Danger underline
                                </a>
                            </div>
                            <code>link-underline-primary</code>
                        </article>
                        <article>
                            <span>UNDERLINE OFFSET</span>
                            <div className={styles.offsetSamples}>
                                <a href="#link-patterns" className={styles.offsetOne}>
                                    Offset 1
                                </a>
                                <a href="#link-patterns" className={styles.offsetTwo}>
                                    Offset 2
                                </a>
                                <a href="#link-patterns" className={styles.offsetThree}>
                                    Offset 3
                                </a>
                            </div>
                            <code>link-offset-1 · 2 · 3</code>
                        </article>
                    </div>
                    <CodeBlock label="Change underline color and its distance from text">
                        {
                            '<a class="link-primary link-underline-success link-offset-2"\n   href="/reports">\n  View the report\n</a>'
                        }
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            An underline is a useful visual cue for links in paragraphs. If you
                            remove the default underline, add another clear cue and test how users
                            identify links without relying on color.
                        </p>
                    </div>
                </section>

                <section className={styles.underlineOpacitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / UNDERLINE OPACITY AND HOVER</p>
                            <h2>Make a subtle underline become stronger on hover.</h2>
                        </div>
                        <p>
                            First set the underline with link-underline, then set its opacity. Use
                            hover variants to adjust underline opacity or offset when the pointer
                            hovers over the link.
                        </p>
                    </div>
                    <div className={styles.hoverDemo}>
                        <a href="#link-playground" className={styles.subtleUnderline}>
                            Hover or keyboard-focus to emphasize this underline{" "}
                            <FiArrowRight aria-hidden="true" />
                        </a>
                        <span>Try a mouse or keyboard focus.</span>
                    </div>
                    <CodeBlock label="Start subtle, then emphasize on hover">
                        {
                            '<a class="link-primary link-underline link-offset-2\n       link-underline-opacity-25\n       link-underline-opacity-100-hover\n       link-offset-3-hover" href="/features">\n  Explore the features\n</a>'
                        }
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Hover variants improve pointer feedback, but keyboard users need an
                            equally visible focus state. Preserve the browser focus outline or
                            provide a clear replacement.
                        </p>
                    </div>
                </section>

                <section className={styles.colorsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / COLORED LINKS</p>
                            <h2>Use theme colors with a clear interaction cue.</h2>
                        </div>
                        <p>
                            Colored link helpers use the Bootstrap theme palette. You can pair them
                            with underline opacity and offset utilities to make the link fit the
                            surrounding design.
                        </p>
                    </div>
                    <div className={styles.colorGrid}>
                        {linkColors.map((item) => (
                            <article key={item}>
                                <span>
                                    {item === "emphasis" ? "BODY EMPHASIS" : item.toUpperCase()}
                                </span>
                                <a
                                    href="#link-playground"
                                    className={
                                        styles[`color${item[0].toUpperCase()}${item.slice(1)}`]
                                    }
                                >
                                    Open the {item} resource <FiArrowRight aria-hidden="true" />
                                </a>
                                <code>link-{item === "emphasis" ? "body-emphasis" : item}</code>
                            </article>
                        ))}
                    </div>
                    <CodeBlock label="Mix a theme color with underline helpers">
                        {
                            '<a class="link-success link-offset-2\n       link-underline-opacity-25\n       link-underline-opacity-100-hover"\n   href="/account">\n  Review your account\n</a>'
                        }
                    </CodeBlock>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Do not use color alone to communicate a link's meaning. Use meaningful
                            visible text, sufficient contrast, and a recognizable link treatment.
                        </p>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>06 / ACCESSIBILITY AND LINK QUALITY</p>
                            <h2>Make every destination understandable and visible.</h2>
                        </div>
                        <p>
                            A link should tell users what it does and remain easy to find. Check
                            text contrast, underline visibility, hover, keyboard focus, and visited
                            behavior against the surfaces in your own theme.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Write descriptive link text</b>
                                    <small>
                                        “View the billing guide” is clearer than “click here.”
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Do not rely on color alone</b>
                                    <small>
                                        Keep an underline or another visible cue for links in body
                                        copy.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Keep contrast sufficient</b>
                                    <small>
                                        Test normal, hover, focus, and visited colors on real
                                        backgrounds.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Keep keyboard focus obvious</b>
                                    <small>
                                        Do not remove outlines without providing a strong
                                        replacement.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Use a real destination</b>
                                    <small>
                                        Use anchors for navigation and buttons for actions that
                                        change state.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <aside className={styles.accessNote}>
                            <FiShield aria-hidden="true" />
                            <b>Make the destination clear before the click.</b>
                            <p>
                                Clear link text, a visible interaction cue, and sufficient contrast
                                help people understand where a link leads and how to activate it.
                            </p>
                        </aside>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your link utility knowledge.</h2>
                        </div>
                        <p>Try each question before opening its explanation.</p>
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
                            <FiLink aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Style a useful resource link.</h2>
                        <p>
                            Create an anchor with descriptive text, a theme color, a visible
                            underline, comfortable offset, and stronger hover and focus feedback.
                            Keep its contrast readable.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE SOLUTION</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <CodeBlock label="Readable resource link">
                            {
                                '<a class="link-primary link-offset-2 link-underline\n       link-underline-opacity-50\n       link-underline-opacity-100-hover\n       link-offset-3-hover" href="/docs/billing">\n  Read the billing documentation\n</a>'
                            }
                        </CodeBlock>
                        <p>
                            Verify the text and decoration contrast, keyboard focus outline, hover
                            behavior, and actual destination in your project's theme.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Use link utilities to support a clear destination.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>
                                Use <code>link-*</code> classes for theme color and opacity.
                            </span>
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>
                                Use underline color, opacity, and offset utilities to style text
                                decoration.
                            </span>
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>
                                Use hover variants for pointer feedback, and keep keyboard focus
                                visible.
                            </span>
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>Check contrast in every state and on each background.</span>
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>Use descriptive anchor text and a meaningful destination.</span>
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Utilities topic navigation">
                    <NavLink to="/utilities/interactions">
                        <span>
                            <small>
                                <FiArrowLeft aria-hidden="true" /> PREVIOUS TOPIC
                            </small>
                            <b>Interactions</b>
                        </span>
                        <FiArrowLeft aria-hidden="true" />
                    </NavLink>
                    <NavLink to="/utilities/object-fit">
                        <span>
                            <small>
                                NEXT TOPIC <FiArrowRight aria-hidden="true" />
                            </small>
                            <b>Object fit</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default LinkPage;
