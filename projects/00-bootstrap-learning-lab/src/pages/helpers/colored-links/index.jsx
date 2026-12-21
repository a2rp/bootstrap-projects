import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiEye,
    FiInfo,
    FiLayers,
    FiMousePointer,
    FiShield,
    FiType,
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

const linkVariants = [
    { name: "Primary", slug: "primary", className: "primary", color: "#0d6efd", dark: "#7fb0ff" },
    {
        name: "Secondary",
        slug: "secondary",
        className: "secondary",
        color: "#6c757d",
        dark: "#bbc1c8",
    },
    { name: "Success", slug: "success", className: "success", color: "#198754", dark: "#70d7a4" },
    { name: "Danger", slug: "danger", className: "danger", color: "#dc3545", dark: "#ff9da7" },
    { name: "Warning", slug: "warning", className: "warning", color: "#a96a00", dark: "#ffda75" },
    { name: "Info", slug: "info", className: "info", color: "#087990", dark: "#72d6e8" },
    { name: "Light", slug: "light", className: "light", color: "#f8f9fa", dark: "#f8f9fa" },
    { name: "Dark", slug: "dark", className: "dark", color: "#212529", dark: "#dedede" },
    {
        name: "Body emphasis",
        slug: "body-emphasis",
        className: "bodyEmphasis",
        color: "#212529",
        dark: "#f8f9fa",
    },
];

const basicCode = [
    '<p><a class="link-primary" href="/docs">Read the guide</a></p>',
    '<p><a class="link-success" href="/status">All checks passed</a></p>',
    '<p><a class="link-danger" href="/help">View the error details</a></p>',
].join("\n");

const utilityCode = [
    '<a class="link-primary link-offset-2',
    "  link-underline-opacity-25",
    '  link-underline-opacity-100-hover" href="/guide">',
    "  Read the guide",
    "</a>",
    "",
    '<a class="link-body-emphasis link-offset-2',
    "  link-underline-opacity-25",
    '  link-underline-opacity-75-hover" href="/account">',
    "  Open account settings",
    "</a>",
].join("\n");

const exercises = [
    {
        question: "What does a link-primary class do?",
        answer: "It applies Bootstrap's primary link color and link-specific hover and focus states. The anchor remains a link and should still point to a meaningful destination.",
    },
    {
        question: "How are link-* helpers different from text-* utilities?",
        answer: "Colored link helpers include hover and focus states designed for links. A text color utility only changes text color, so when you use it on an anchor you must ensure hover and focus are still clear and usable.",
    },
    {
        question: "What does link-offset-2 change?",
        answer: "It moves the underline away from the text by a chosen offset. The value is a utility scale, so the exact offset comes from Bootstrap's generated utility styles.",
    },
    {
        question: "How can the underline become more visible on hover?",
        answer: "Use an underline opacity utility such as link-underline-opacity-25 with link-underline-opacity-100-hover. This keeps a subtle underline at rest and makes it stronger on hover.",
    },
    {
        question: "Does link-warning always work on a white background?",
        answer: "Not necessarily. Some colors are light and need a darker surface to maintain enough contrast. Test the actual foreground and background, especially with warning and light variants.",
    },
    {
        question: "What is special about link-body-emphasis?",
        answer: "In Bootstrap 5.3 it is the colored link helper that adapts to color modes. It is designed as a high-contrast emphasis color and has custom hover and focus styles.",
    },
    {
        question: "Why should the link meaning not rely on its color?",
        answer: "Color may not be distinguishable to everyone and may not be conveyed to screen readers. Give links descriptive text, keep a visible interaction cue such as an underline, and make the destination clear.",
    },
    {
        question: "Should every colored link have a unique color?",
        answer: "No. Use a consistent color system that supports hierarchy and states. Choose color for a reason, then make sure links remain recognizable and readable in the surrounding content.",
    },
    {
        question: "What should you do if a link color fails contrast?",
        answer: "Choose a stronger theme color or adjust the surface, then retest the pair. Do not rely on hover to fix low contrast at rest because people need to read the link before interacting with it.",
    },
];

const ColoredLinksPage = () => {
    const [selected, setSelected] = useState("primary");
    const [surface, setSurface] = useState("light");
    const selectedVariant = linkVariants.find((variant) => variant.slug === selected);
    const selectedColor = surface === "light" ? selectedVariant.color : selectedVariant.dark;
    const needsDarkSurface = selected === "light" && surface === "light";

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/helpers">Helpers</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Colored links</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> HELPERS / COLORED LINKS
                        </p>
                        <h1>Make links easy to spot and easy to use.</h1>
                        <p className={styles.heroText}>
                            Bootstrap's link color helpers add a themed color with hover and focus
                            states. Explore link variants, underline utilities, light and dark
                            surfaces, and the accessible cues that help people recognize a link.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#link-playground">
                                Try the link lab <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/helpers/colored-links/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        role="img"
                        aria-label="Example colored links showing underline and focus styling"
                    >
                        <div className={styles.visualTop}>
                            <span>
                                <i /> CONTENT / NAVIGATION
                            </span>
                            <FiMousePointer aria-hidden="true" />
                        </div>
                        <div className={styles.articlePreview}>
                            <small>WORKSPACE GUIDE / 4 MIN</small>
                            <b>Build a clear reading path</b>
                            <p>
                                Good links tell people what they will find before they open a page.
                            </p>
                            <span>
                                <a href="#link-playground" tabIndex="-1">
                                    Read the accessibility guide <FiArrowRight aria-hidden="true" />
                                </a>
                                <i>PRIMARY / UNDERLINED</i>
                            </span>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>REST / HOVER / KEYBOARD FOCUS</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Links need a clear color and a clear interaction state.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            Colored link helpers such as link-primary apply a theme color and
                            include hover and focus styles. That is different from simply coloring
                            text, because links need to remain recognizable when people point to
                            them or reach them with a keyboard.
                        </p>
                        <p>
                            A link color does not replace descriptive link text or an underline. A
                            visitor should be able to tell which words are interactive, understand
                            the destination, and see the link against its background before they
                            hover.
                        </p>
                    </div>
                    <div className={styles.flowSteps}>
                        <span>
                            <b>Describe the destination</b>
                            <small>Use meaningful link text</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>Apply a link helper</b>
                            <small>Set theme color and states</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>Check the surface</b>
                            <small>Contrast at rest and on focus</small>
                        </span>
                    </div>
                </section>

                <section className={styles.playgroundSection} id="link-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>INTERACTIVE / COLORED LINK LAB</p>
                            <h2>Choose a link color and a background.</h2>
                        </div>
                        <p>
                            Focus the sample link with Tab or move the pointer over it. The preview
                            demonstrates the hover and focus treatment that link helpers provide.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controlPanel}>
                            <div className={styles.panelHeader}>
                                <span>
                                    <FiType aria-hidden="true" /> LINK STYLE
                                </span>
                                <small>PREVIEW SETTINGS</small>
                            </div>
                            <label htmlFor="link-variant">
                                Link variant
                                <select
                                    id="link-variant"
                                    value={selected}
                                    onChange={(event) => setSelected(event.target.value)}
                                >
                                    {linkVariants.map((variant) => (
                                        <option value={variant.slug} key={variant.slug}>
                                            {variant.name}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <fieldset>
                                <legend>Surface</legend>
                                <div className={styles.surfaceOptions}>
                                    <button
                                        type="button"
                                        aria-pressed={surface === "light"}
                                        className={surface === "light" ? styles.surfaceActive : ""}
                                        onClick={() => setSurface("light")}
                                    >
                                        Light
                                    </button>
                                    <button
                                        type="button"
                                        aria-pressed={surface === "dark"}
                                        className={surface === "dark" ? styles.surfaceActive : ""}
                                        onClick={() => setSurface("dark")}
                                    >
                                        Dark
                                    </button>
                                </div>
                            </fieldset>
                            <div className={styles.colorReadout}>
                                <span style={{ backgroundColor: selectedColor }} />
                                <span>
                                    <b>{selectedVariant.name}</b>
                                    <small>
                                        {surface} surface / {selectedColor}
                                    </small>
                                </span>
                            </div>
                            <p className={styles.controlHint}>
                                <FiInfo aria-hidden="true" /> Some light link colors need dark
                                surfaces. Always check the pair at rest and during interaction.
                            </p>
                        </div>
                        <div className={styles.previewPanel}>
                            <div className={styles.previewTop}>
                                <span>
                                    <i /> ARTICLE / RELATED READING
                                </span>
                                <span>LINK PREVIEW</span>
                            </div>
                            <div
                                className={`${styles.sampleSurface} ${surface === "dark" ? styles.darkSurface : styles.lightSurface}`}
                            >
                                <div className={styles.articleMeta}>
                                    <FiLayers aria-hidden="true" /> DESIGN SYSTEM / 6 MIN READ
                                </div>
                                <h3>Use clear names for every destination</h3>
                                <p>
                                    A good link explains where it goes. Avoid vague labels when you
                                    can use a descriptive phrase.
                                </p>
                                <a
                                    className={`${styles.sampleLink} ${styles[selectedVariant.className]}`}
                                    style={{ "--demo-link-color": selectedColor }}
                                    href="#link-playground"
                                    onClick={(event) => event.preventDefault()}
                                >
                                    Open the link writing guide <FiArrowRight aria-hidden="true" />
                                </a>
                                <small>Try hover and keyboard focus on the link.</small>
                            </div>
                            {needsDarkSurface && (
                                <div className={styles.warningStrip}>
                                    <FiInfo aria-hidden="true" />
                                    <p>
                                        link-light is too light on this surface. Choose Dark surface
                                        or a darker link variant.
                                    </p>
                                </div>
                            )}
                            <div className={styles.previewBottom}>
                                <span>
                                    {selected.toUpperCase()} / {surface.toUpperCase()} SURFACE
                                </span>
                                <span>
                                    <FiEye aria-hidden="true" /> UNDERLINE REMAINS VISIBLE
                                </span>
                            </div>
                        </div>
                    </div>
                    <CodeBlock label="Use a link helper instead of a plain text color">
                        {basicCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            The interactive preview is styled locally to demonstrate the idea. In
                            Bootstrap, link-* helpers supply the color and hover/focus states. Keep
                            a visible underline or another clear link cue in your own design.
                        </p>
                    </div>
                </section>

                <section className={styles.variantsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / LINK COLOR VARIANTS</p>
                            <h2>Use theme colors as link roles.</h2>
                        </div>
                        <p>
                            Bootstrap includes primary, secondary, success, danger, warning, info,
                            light, dark, and body-emphasis link helpers. Check light colors on a
                            dark surface for contrast.
                        </p>
                    </div>
                    <div className={styles.variantGrid}>
                        {linkVariants.map((variant) => (
                            <article className={styles.variantCard} key={variant.slug}>
                                <span
                                    className={styles.variantDot}
                                    style={{ backgroundColor: variant.color }}
                                />
                                <span>
                                    <b>{variant.name}</b>
                                    <small>Theme link color</small>
                                </span>
                                <code>link-{variant.slug}</code>
                                <a
                                    className={`${styles.variantLink} ${styles[variant.className]}`}
                                    style={{ "--demo-link-color": variant.dark }}
                                    href="#link-playground"
                                    onClick={(event) => event.preventDefault()}
                                >
                                    Preview link <FiArrowRight aria-hidden="true" />
                                </a>
                            </article>
                        ))}
                    </div>
                    <div className={styles.variantTip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Bootstrap 5.3's link-body-emphasis is the colored link helper that
                            adapts to color modes. Other variants follow their theme colors and may
                            need a different surface in dark mode.
                        </p>
                    </div>
                </section>

                <section className={styles.underlineSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / LINK UTILITIES</p>
                            <h2>Adjust the underline without removing the affordance.</h2>
                        </div>
                        <p>
                            Bootstrap 5.3 adds link utilities for underline offset and opacity.
                            Combine them with a colored link to tune how the link appears at rest
                            and on hover.
                        </p>
                    </div>
                    <div className={styles.underlineDemo}>
                        <div>
                            <small>DEFAULT</small>
                            <a href="#link-playground" onClick={(event) => event.preventDefault()}>
                                Read the product guide
                            </a>
                            <code>link-primary</code>
                        </div>
                        <div>
                            <small>LOWER UNDERLINE</small>
                            <a
                                className={styles.offsetLink}
                                href="#link-playground"
                                onClick={(event) => event.preventDefault()}
                            >
                                Read the product guide
                            </a>
                            <code>link-offset-2</code>
                        </div>
                        <div>
                            <small>STRONGER ON HOVER</small>
                            <a
                                className={styles.opacityLink}
                                href="#link-playground"
                                onClick={(event) => event.preventDefault()}
                            >
                                Read the product guide
                            </a>
                            <code>link-underline-opacity-25</code>
                        </div>
                    </div>
                    <CodeBlock label="Offset the underline and strengthen it on hover">
                        {utilityCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Underline opacity utilities affect the underline decoration. They do not
                            increase text contrast. Keep the link text readable against its
                            background at all times.
                        </p>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / ACCESSIBILITY</p>
                            <h2>Make the link obvious before anyone interacts with it.</h2>
                        </div>
                        <p>
                            Color alone is not a reliable way to identify a link. Combine clear link
                            text with an underline or another visible cue, and make hover and
                            keyboard focus states easy to notice.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Write descriptive link text</b>
                                    <small>
                                        Say where the link goes instead of using Click here.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Keep a visible link cue</b>
                                    <small>
                                        Use an underline or another consistent visual style at rest.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Show a clear keyboard focus state</b>
                                    <small>
                                        People navigating with a keyboard must see which link is
                                        focused.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Check the color pair</b>
                                    <small>
                                        Verify the link text contrast on light and dark surfaces.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Do not use color as the only status clue</b>
                                    <small>
                                        Include words or another cue when color carries meaning.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <aside className={styles.accessNote}>
                            <FiShield aria-hidden="true" />
                            <b>Keep links recognizable.</b>
                            <p>
                                A link that only changes color on hover can be difficult to
                                discover. Preserve an underline or another clear signal in the
                                normal state.
                            </p>
                        </aside>
                    </div>
                    <div className={styles.stateCompare}>
                        <div>
                            <span>REST</span>
                            <a href="#link-playground" onClick={(event) => event.preventDefault()}>
                                Accessible link text
                            </a>
                            <small>Underline visible</small>
                        </div>
                        <div>
                            <span>KEYBOARD FOCUS</span>
                            <a
                                className={styles.focusSample}
                                href="#link-playground"
                                onClick={(event) => event.preventDefault()}
                            >
                                Accessible link text
                            </a>
                            <small>Outline and underline</small>
                        </div>
                        <div>
                            <span>AVOID</span>
                            <a
                                className={styles.colorOnlySample}
                                href="#link-playground"
                                onClick={(event) => event.preventDefault()}
                            >
                                Accessible link text
                            </a>
                            <small>Color alone</small>
                        </div>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Choose a style and explain its states.</h2>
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
                            <FiType aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Style related links in a help article.</h2>
                        <p>
                            Add three links for setup instructions, troubleshooting, and contacting
                            support. Make the destinations clear, keep an underline, and make
                            keyboard focus easy to see.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE ANSWER</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <ol>
                            <li>
                                Use descriptive anchor text such as Read setup instructions and
                                Troubleshoot a connection.
                            </li>
                            <li>Apply a helper such as link-primary to each anchor.</li>
                            <li>
                                Add link-offset-2 and an underline opacity utility if the design
                                needs more spacing or a quieter default underline.
                            </li>
                            <li>Keep the underline visible at rest and strengthen it on hover.</li>
                            <li>
                                Use :focus-visible styling or Bootstrap's focus behavior so keyboard
                                users can identify the active link.
                            </li>
                            <li>
                                Check foreground contrast over every surface where the links appear.
                            </li>
                        </ol>
                        <p>Do not make the reader hover to discover that text is interactive.</p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Color, underline, and focus all work together.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> link-* helpers include link color plus
                            hover and focus states.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Use link-offset and underline-opacity
                            utilities to tune the underline.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Check light variants on dark surfaces and
                            all links at rest.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> link-body-emphasis adapts to Bootstrap
                            5.3 color modes.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Use descriptive text and a visible cue
                            beyond color alone.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Helper topic navigation">
                    <NavLink to="/helpers/color-background">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowLeft aria-hidden="true" /> Color and background
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/helpers/focus-ring">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Focus ring <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default ColoredLinksPage;
