import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiInfo,
    FiLink,
    FiShield,
    FiSliders,
    FiType,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const palette = [
    { label: "Primary", key: "primary", color: "#0b5ed7", emphasis: "#084298" },
    { label: "Success", key: "success", color: "#198754", emphasis: "#0f5132" },
    { label: "Danger", key: "danger", color: "#dc3545", emphasis: "#842029" },
    { label: "Warning", key: "warning", color: "#997404", emphasis: "#664d03" },
    { label: "Info", key: "info", color: "#087990", emphasis: "#055160" },
    { label: "Secondary", key: "secondary", color: "#6c757d", emphasis: "#41464b" },
];

const examples = [
    {
        title: "Theme colors",
        description: "Use a contextual color when it supports the meaning of the message.",
        code: '<p class="text-primary">A primary message</p>\n<p class="text-success">Changes saved</p>\n<p class="text-danger">Review the highlighted field</p>',
    },
    {
        title: "Body colors",
        description:
            "Use body variants to build a readable text hierarchy that follows the current theme.",
        code: '<p class="text-body-emphasis">The main point</p>\n<p class="text-body">Regular supporting text</p>\n<p class="text-body-secondary">Additional context</p>\n<p class="text-body-tertiary">Quiet metadata</p>',
    },
    {
        title: "Color-aware emphasis",
        description:
            "The emphasis variants are designed to adapt when Bootstrap color modes change.",
        code: '<p class="text-success-emphasis">A color-mode-aware success message</p>\n<p class="text-danger-emphasis">A color-mode-aware warning</p>',
    },
    {
        title: "Colored links",
        description:
            "Link utilities include hover and focus color states. Keep the link recognizable as an action.",
        code: '<a class="link-primary" href="/account">Manage your account</a>\n<a class="link-success" href="/reports">Open the report</a>',
    },
];

const exercises = [
    {
        question: "Which class sets an element's text to the primary theme color?",
        answer: 'Use text-primary. For example: <p className="text-primary">A primary message</p>. In HTML markup, write class instead of className.',
    },
    {
        question: "How can you make supporting copy follow Bootstrap's body text color?",
        answer: "Use text-body for regular body copy, text-body-secondary for lower emphasis, or text-body-tertiary for quieter details. Check the actual contrast on the surface you use.",
    },
    {
        question: "What is the difference between text-success and text-success-emphasis?",
        answer: "text-success uses the standard theme color. text-success-emphasis uses an emphasis color designed to adapt to Bootstrap color modes. Verify the Bootstrap version and theme variables in your project.",
    },
    {
        question: "How do you change just the text's color transparency?",
        answer: "Bootstrap provides text-opacity utilities such as text-opacity-50 alongside a text color class. This adjusts text color alpha. The opacity utility fades the whole element, including its children.",
    },
    {
        question: "Do link-primary and link-danger provide hover and focus states?",
        answer: "Yes. Bootstrap's link color utilities set the link color and its hover and focus colors. Still retain a visible keyboard focus indicator and make sure users can identify the link as interactive.",
    },
    {
        question: "Can color by itself communicate that a form field is invalid?",
        answer: "No. Pair color with a text message, a programmatic error description, and a clear association to the field. The status should remain understandable without color.",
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

const ColorsPage = () => {
    const [colorKey, setColorKey] = useState("primary");
    const [opacity, setOpacity] = useState(100);
    const [emphasis, setEmphasis] = useState(false);
    const [surface, setSurface] = useState("light");
    const selected = palette.find((item) => item.key === colorKey) ?? palette[0];

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/utilities">Utilities</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Colors</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiType aria-hidden="true" /> UTILITIES / COLORS
                        </p>
                        <h1>Give text a clear role with color.</h1>
                        <p className={styles.heroText}>
                            Bootstrap color utilities apply theme colors to text and links. Learn
                            the difference between contextual colors, body text levels, opacity, and
                            color-mode-aware emphasis so every color choice helps people understand
                            the interface.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#color-playground">
                                Try the color playground <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/utilities/colors/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official Bootstrap guide <FiArrowRight aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div className={styles.heroVisual} aria-label="Text color examples">
                        <div className={styles.visualTop}>
                            <span>
                                <i /> TEXT / LINKS / EMPHASIS
                            </span>
                            <FiType aria-hidden="true" />
                        </div>
                        <div className={styles.heroSamples}>
                            <b>Readable by design.</b>
                            <span>text-body-secondary</span>
                            <a href="#color-playground">
                                A link with a clear action <FiArrowRight aria-hidden="true" />
                            </a>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>COLOR SUPPORTS MEANING</span>
                            <b>Contrast still matters</b>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Pick a color role, then verify the result.</h2>
                    </div>
                    <p className={styles.introText}>
                        A text color utility changes the foreground color of an element. Bootstrap's
                        theme colors give common states a shared vocabulary, while body color
                        helpers establish levels of emphasis. Color is a visual cue, so keep the
                        words, structure, and contrast strong enough to carry the message too.
                    </p>
                </section>

                <section className={styles.playgroundSection} id="color-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INTERACTIVE COLOR PLAYGROUND</p>
                            <h2>Compare color, opacity, and emphasis.</h2>
                        </div>
                        <p>
                            Change the controls to see how a text color choice changes the sample.
                            The class label updates with your selection; it demonstrates the
                            Bootstrap class to use in your markup.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controls}>
                            <div className={styles.controlHeading}>
                                <FiSliders aria-hidden="true" />
                                <b>Text controls</b>
                                <span>LIVE</span>
                            </div>
                            <label className={styles.selectControl}>
                                <span>Theme color</span>
                                <select
                                    value={colorKey}
                                    onChange={(event) => setColorKey(event.target.value)}
                                >
                                    {palette.map((item) => (
                                        <option value={item.key} key={item.key}>
                                            {item.label}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <label className={styles.rangeControl}>
                                <span>
                                    <b>Text opacity</b>
                                    <output>{opacity}%</output>
                                </span>
                                <input
                                    type="range"
                                    min="25"
                                    max="100"
                                    step="5"
                                    value={opacity}
                                    onChange={(event) => setOpacity(Number(event.target.value))}
                                />
                                <small>Adjust only the text color alpha.</small>
                            </label>
                            <label className={styles.toggleControl}>
                                <input
                                    type="checkbox"
                                    checked={emphasis}
                                    onChange={(event) => setEmphasis(event.target.checked)}
                                />
                                <span>
                                    <b>Use emphasis variant</b>
                                    <small>Use the color-mode-aware emphasis color.</small>
                                </span>
                            </label>
                            <label className={styles.toggleControl}>
                                <input
                                    type="checkbox"
                                    checked={surface === "dark"}
                                    onChange={(event) =>
                                        setSurface(event.target.checked ? "dark" : "light")
                                    }
                                />
                                <span>
                                    <b>Preview on dark surface</b>
                                    <small>Check the color against a different background.</small>
                                </span>
                            </label>
                        </div>
                        <div className={styles.previewColumn}>
                            <div className={styles.previewHeader}>
                                <span>LIVE TEXT PREVIEW</span>
                                <span>
                                    {emphasis ? `text-${colorKey}-emphasis` : `text-${colorKey}`}{" "}
                                    text-opacity-{opacity}
                                </span>
                            </div>
                            <div
                                className={`${styles.previewSurface} ${surface === "dark" ? styles.darkSurface : ""}`}
                            >
                                <div className={styles.previewMeta}>
                                    <span>COLOR ROLE / {surface.toUpperCase()} SURFACE</span>
                                    <FiType aria-hidden="true" />
                                </div>
                                <div
                                    className={styles.previewMessage}
                                    style={{
                                        "--sample-color": emphasis
                                            ? selected.emphasis
                                            : selected.color,
                                        "--sample-opacity": opacity / 100,
                                    }}
                                >
                                    <span className={styles.messageLabel}>ACCOUNT STATUS</span>
                                    <b>Your changes are saved.</b>
                                    <p>
                                        Use a short sentence as well as color so the message remains
                                        clear.
                                    </p>
                                    <a
                                        href="#link-colors"
                                        style={{
                                            "--sample-color": emphasis
                                                ? selected.emphasis
                                                : selected.color,
                                        }}
                                    >
                                        Review account details <FiArrowRight aria-hidden="true" />
                                    </a>
                                </div>
                                <div className={styles.previewFoot}>
                                    <span>CLASS TO TRY</span>
                                    <b>
                                        {emphasis
                                            ? `text-${colorKey}-emphasis`
                                            : `text-${colorKey}`}
                                    </b>
                                </div>
                            </div>
                            <div className={styles.previewCaption}>
                                <FiInfo aria-hidden="true" /> This preview is a teaching example,
                                not an automatic contrast checker. Test the exact foreground and
                                background colors in your app.
                            </div>
                        </div>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            The playground changes its sample with local styles to stay visible in
                            both preview surfaces. In your Bootstrap page, use the class shown above
                            and check the actual theme and color mode.
                        </p>
                    </div>
                </section>

                <section className={styles.themeSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / THEME TEXT COLORS</p>
                            <h2>Use contextual colors with a readable message.</h2>
                        </div>
                        <p>
                            Classes such as text-primary, text-success, and text-danger come from
                            the theme palette. Their names communicate intent to developers, but the
                            visible text should still explain the actual status to users.
                        </p>
                    </div>
                    <div className={styles.themeGrid}>
                        {palette.map((item) => (
                            <article className={styles.themeCard} key={item.key}>
                                <div className={styles.themeCardTop}>
                                    <span>{item.label.toUpperCase()}</span>
                                    <i style={{ "--theme-color": item.color }} />
                                </div>
                                <b style={{ color: item.color }}>
                                    {item.key === "success"
                                        ? "Saved successfully"
                                        : item.key === "danger"
                                          ? "Action needs attention"
                                          : `${item.label} example text`}
                                </b>
                                <code>.text-{item.key}</code>
                            </article>
                        ))}
                    </div>
                    <CodeBlock label="Theme text color examples">{examples[0].code}</CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            A contextual class changes color; it does not add an icon, message,
                            validation behavior, or accessible status announcement. Add those when
                            the interface needs them.
                        </p>
                    </div>
                </section>

                <section className={styles.bodySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / BODY TEXT HIERARCHY</p>
                            <h2>Set emphasis without inventing a new palette.</h2>
                        </div>
                        <p>
                            Body color helpers are useful for normal copy, supporting descriptions,
                            and quieter metadata. They use the current Bootstrap theme's body color
                            variables and help maintain consistency as surfaces change.
                        </p>
                    </div>
                    <div className={styles.bodyDemo}>
                        <div className={styles.bodySample}>
                            <span>TEXT HIERARCHY</span>
                            <b className={styles.bodyEmphasis}>Your next payment is ready</b>
                            <p className={styles.bodyDefault}>
                                Review the amount and billing date before confirming.
                            </p>
                            <small className={styles.bodySecondary}>
                                Supporting description · visible in the current theme
                            </small>
                            <small className={styles.bodyTertiary}>Updated a few minutes ago</small>
                        </div>
                        <div className={styles.bodyLabels}>
                            <div>
                                <code>text-body-emphasis</code>
                                <span>High emphasis</span>
                            </div>
                            <div>
                                <code>text-body</code>
                                <span>Default body copy</span>
                            </div>
                            <div>
                                <code>text-body-secondary</code>
                                <span>Supporting information</span>
                            </div>
                            <div>
                                <code>text-body-tertiary</code>
                                <span>Quiet detail</span>
                            </div>
                            <div>
                                <code>text-reset</code>
                                <span>Inherit color from parent</span>
                            </div>
                        </div>
                    </div>
                    <CodeBlock label="Build a small text hierarchy">{examples[1].code}</CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Use text-reset when a child, such as a link inside a colored heading,
                            should inherit its parent's color. Use body emphasis variants when the
                            surrounding color mode should influence the result.
                        </p>
                    </div>
                </section>

                <section className={styles.emphasisSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / COLOR MODES AND EMPHASIS</p>
                            <h2>Choose variants that follow light and dark themes.</h2>
                        </div>
                        <p>
                            In Bootstrap 5.3, standard theme text colors and emphasis text colors
                            have different color-mode behavior. The text-*-emphasis family is
                            designed to change with color modes; still check your own customized
                            theme.
                        </p>
                    </div>
                    <div className={styles.modeCompare}>
                        <article>
                            <span>STANDARD THEME COLOR</span>
                            <b className={styles.standardSuccess}>text-success</b>
                            <p>
                                Use when you want the standard theme color. Check whether it works
                                on every surface in your chosen theme.
                            </p>
                            <code>.text-success</code>
                        </article>
                        <article>
                            <span>EMPHASIS COLOR</span>
                            <b className={styles.emphasisSuccess}>text-success-emphasis</b>
                            <p>
                                Use when the emphasis text should adapt with Bootstrap's color mode
                                variables.
                            </p>
                            <code>.text-success-emphasis</code>
                        </article>
                    </div>
                    <CodeBlock label="Prefer emphasis variants for mode-aware text">
                        {examples[2].code}
                    </CodeBlock>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Utilities only help if their generated CSS and theme variables are
                            included. Confirm the installed Bootstrap version, color mode
                            configuration, and custom overrides before relying on a class.
                        </p>
                    </div>
                </section>

                <section className={styles.opacitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / TEXT OPACITY</p>
                            <h2>Fade the color without fading the whole component.</h2>
                        </div>
                        <p>
                            Text opacity utilities adjust the alpha used by text color utilities.
                            This is different from opacity-50, which makes the entire element and
                            its children translucent.
                        </p>
                    </div>
                    <div className={styles.opacityCompare}>
                        <article>
                            <span>TEXT COLOR OPACITY</span>
                            <b className={styles.opacityText}>Supporting copy at 50%</b>
                            <small>
                                The text becomes translucent; nearby controls stay fully opaque.
                            </small>
                            <code>text-secondary text-opacity-50</code>
                        </article>
                        <article>
                            <span>WHOLE ELEMENT OPACITY</span>
                            <div className={styles.fadedBox}>
                                <b>Disabled-looking group</b>
                                <small>Both text and descendants fade together.</small>
                            </div>
                            <small>Use with care: low opacity can make content hard to read.</small>
                            <code>opacity-50</code>
                        </article>
                    </div>
                    <CodeBlock label="Compare text opacity and element opacity">
                        {[
                            '<p class="text-secondary text-opacity-50">',
                            "  Only this text color uses 50% alpha.",
                            "</p>",
                            "",
                            '<div class="opacity-50">',
                            "  This element and its children are faded.",
                            "</div>",
                        ].join("\\n")}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Opacity is not a substitute for selecting an accessible foreground
                            color. Test the final rendered contrast, especially for small text and
                            important instructions.
                        </p>
                    </div>
                </section>

                <section className={styles.linksSection} id="link-colors">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>06 / LINK COLORS</p>
                            <h2>Style links and preserve their interaction cues.</h2>
                        </div>
                        <p>
                            Use link-primary, link-success, and related classes for colored links.
                            Bootstrap provides hover and focus color states, while your design
                            should keep focus visible and the link's purpose clear.
                        </p>
                    </div>
                    <div className={styles.linkDemo}>
                        <div>
                            <span>LINK EXAMPLES</span>
                            <a className={styles.linkPrimary} href="#accessibility">
                                <FiLink aria-hidden="true" /> Account settings
                            </a>
                            <a className={styles.linkSuccess} href="#accessibility">
                                <FiLink aria-hidden="true" /> Download report
                            </a>
                            <a className={styles.linkDanger} href="#accessibility">
                                <FiLink aria-hidden="true" /> Review security alert
                            </a>
                        </div>
                        <p>
                            Hover or keyboard-focus a link. In a real interface, use a meaningful
                            destination and keep a visible focus indicator.
                        </p>
                    </div>
                    <CodeBlock label="Use a link color utility">{examples[3].code}</CodeBlock>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Do not remove link underlines or focus outlines without providing
                            another strong, perceivable cue. Check the contrast of normal, hover,
                            focus, and visited states.
                        </p>
                    </div>
                </section>

                <section className={styles.accessibilitySection} id="accessibility">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>07 / ACCESSIBILITY CHECK</p>
                            <h2>Color can reinforce meaning; it cannot carry it alone.</h2>
                        </div>
                        <p>
                            Check text against its actual background, including hover states, focus
                            states, overlays, and both color modes. A color name does not guarantee
                            sufficient contrast for every customized palette.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Pair status colors with words</b>
                                    <small>
                                        Say “Saved” or “Payment failed” instead of relying on green
                                        or red alone.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Check foreground and background together</b>
                                    <small>
                                        Contrast depends on the rendered pair, the font size, and
                                        the theme.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Keep link interaction cues visible</b>
                                    <small>
                                        Check hover, keyboard focus, and visited states on the real
                                        surface.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Use semantic status markup where needed</b>
                                    <small>
                                        For dynamic feedback, expose the message to assistive
                                        technology.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Test customized and color-mode themes</b>
                                    <small>
                                        Theme colors and variables may differ from Bootstrap
                                        defaults.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <aside className={styles.accessNote}>
                            <FiShield aria-hidden="true" />
                            <b>Readable text is the goal.</b>
                            <p>
                                Use color as one part of a clear interface. Preserve text labels,
                                semantic relationships, and visible focus.
                            </p>
                        </aside>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your understanding.</h2>
                        </div>
                        <p>Answer each question first, then expand the explanation.</p>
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
                        <h2>Create a clear account notice.</h2>
                        <p>
                            Build a success notice with a strong title, supporting detail, one
                            colored link, and a visible status word. Make sure the message still
                            makes sense if its color is removed.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE SOLUTION</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <CodeBlock label="Accessible success notice">
                            {
                                '<section class="border rounded p-3">\n  <h2 class="text-success-emphasis">Saved successfully</h2>\n  <p class="text-body-secondary">Your profile changes are now active.</p>\n  <a class="link-primary" href="/profile">View your profile</a>\n</section>'
                            }
                        </CodeBlock>
                        <p>
                            The visible words communicate the status. Check the text, surface, link
                            states, and focus outline against the project's actual theme.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Use text color with a clear purpose.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>Use text-* theme classes for contextual text color.</span>
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>
                                Use body color helpers to establish a consistent text hierarchy.
                            </span>
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>
                                Use emphasis variants when the text should adapt to Bootstrap color
                                modes.
                            </span>
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>
                                Use link-* classes for links, then verify hover, focus, and
                                contrast.
                            </span>
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>
                                Communicate meaning with words and semantics, not color alone.
                            </span>
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Utilities topic navigation">
                    <NavLink to="/utilities/borders">
                        <span>
                            <small>
                                <FiArrowLeft aria-hidden="true" /> PREVIOUS TOPIC
                            </small>
                            <b>Borders</b>
                        </span>
                        <FiArrowLeft aria-hidden="true" />
                    </NavLink>
                    <NavLink to="/utilities/display">
                        <span>
                            <small>
                                NEXT TOPIC <FiArrowRight aria-hidden="true" />
                            </small>
                            <b>Display</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default ColorsPage;
