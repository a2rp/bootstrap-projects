import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiDroplet,
    FiInfo,
    FiLayers,
    FiMoon,
    FiShield,
    FiSliders,
    FiSun,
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

const backgrounds = [
    {
        name: "Primary",
        key: "primary",
        rgb: "13 110 253",
        text: "#ffffff",
        subtleRgb: "207 226 255",
        subtleText: "#084298",
    },
    {
        name: "Success",
        key: "success",
        rgb: "25 135 84",
        text: "#ffffff",
        subtleRgb: "209 231 221",
        subtleText: "#0a3622",
    },
    {
        name: "Warning",
        key: "warning",
        rgb: "255 193 7",
        text: "#212529",
        subtleRgb: "255 243 205",
        subtleText: "#664d03",
    },
    {
        name: "Danger",
        key: "danger",
        rgb: "220 53 69",
        text: "#ffffff",
        subtleRgb: "248 215 218",
        subtleText: "#58151c",
    },
    {
        name: "Dark",
        key: "dark",
        rgb: "33 37 41",
        text: "#ffffff",
        subtleRgb: "206 212 218",
        subtleText: "#495057",
    },
    {
        name: "Info",
        key: "info",
        rgb: "13 202 240",
        text: "#212529",
        subtleRgb: "207 244 252",
        subtleText: "#055160",
    },
];

const colorCode = [
    '<div class="bg-primary text-white p-3">',
    "  A primary surface with readable light text.",
    "</div>",
    "",
    '<div class="bg-warning text-dark p-3">',
    "  A warning surface paired with dark text.",
    "</div>",
].join("\n");

const opacityCode = [
    '<div class="bg-success p-3 text-dark"',
    '     style="--bs-bg-opacity: .5;">',
    "  The background is half transparent.",
    "</div>",
    "",
    '<div class="bg-success bg-opacity-25 p-3">',
    "  A background opacity utility sets the same variable.",
    "</div>",
].join("\n");

const gradientCode = [
    '<div class="bg-primary bg-gradient text-white p-3">',
    "  A subtle top-to-bottom white fade.",
    "</div>",
    "",
    "/* For a custom gradient, define your own background-image. */",
].join("\n");

const bodyCode = [
    '<main class="bg-body-tertiary">',
    '  <section class="bg-body p-4">',
    "    A surface that uses the theme body colors.",
    "  </section>",
    "</main>",
].join("\n");

const exercises = [
    {
        question: "Do bg-primary and bg-success set the text color too?",
        answer: "No. Background utilities set background-color. Pair them with a suitable text color utility such as text-white, text-dark, or a theme emphasis color, and check the actual contrast.",
    },
    {
        question: "How does Bootstrap background opacity work?",
        answer: "Background color utilities use a local CSS variable named --bs-bg-opacity in the generated color value. You can change that variable inline or with a bg-opacity utility without making the element's text transparent.",
    },
    {
        question: "Why is changing --bs-bg-opacity different from applying opacity: .5?",
        answer: "The background variable changes the alpha channel of the background color only. The opacity property fades the entire element, including its text, children, borders, and icons.",
    },
    {
        question: "What does bg-gradient add?",
        answer: "It adds Bootstrap's configured gradient as a background image on top of the background color. The standard gradient fades a semi-transparent white overlay toward the bottom.",
    },
    {
        question: "Are all theme background colors automatically adjusted in dark mode?",
        answer: "No. In Bootstrap 5.3, the standard theme bg-* utilities do not all respond to color modes. The bg-*-subtle utilities are designed to respond to color modes. Check the current docs and test your theme.",
    },
    {
        question: "Can color alone communicate that a message is an error?",
        answer: "No. Include a text label, icon with an accessible name when appropriate, or other content that communicates the error. Color should reinforce the message, not carry its only meaning.",
    },
    {
        question: "When should you use bg-body-secondary or bg-body-tertiary?",
        answer: "Use body background utilities for surfaces related to Bootstrap's body color system, such as subtle page or panel backgrounds. They can adapt with color modes when the relevant theme variables change.",
    },
];

const BackgroundPage = () => {
    const [colorKey, setColorKey] = useState("primary");
    const [opacity, setOpacity] = useState(100);
    const [subtle, setSubtle] = useState(false);
    const [gradient, setGradient] = useState(false);
    const chosen = backgrounds.find((item) => item.key === colorKey) ?? backgrounds[0];
    const backgroundClass = subtle ? `bg-${colorKey}-subtle` : `bg-${colorKey}`;
    const textColor = subtle || opacity < 100 ? chosen.subtleText : chosen.text;

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/utilities">Utilities</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Background</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiDroplet aria-hidden="true" /> UTILITIES / BACKGROUND
                        </p>
                        <h1>Set a surface color, then make the text work with it.</h1>
                        <p className={styles.heroText}>
                            Bootstrap background utilities give elements contextual colors, subtle
                            theme surfaces, gradients, and adjustable alpha. Learn how to pair
                            background and text classes without making color carry the whole
                            message.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#background-playground">
                                Try the playground <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/utilities/background/"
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
                                <i /> SURFACE + READABLE CONTENT
                            </span>
                            <FiLayers aria-hidden="true" />
                        </div>
                        <div className={styles.heroSwatches}>
                            <div>
                                <small>CONTEXTUAL SURFACE</small>
                                <b>bg-primary</b>
                                <span>Use text-white</span>
                            </div>
                            <div>
                                <small>SUBTLE SURFACE</small>
                                <b>bg-success-subtle</b>
                                <span>Use text-success-emphasis</span>
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>COLOR IS SUPPORTING INFORMATION</span>
                            <b>Keep meaning in text</b>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Background color decorates a surface. Text tells the story.</h2>
                    </div>
                    <p className={styles.introText}>
                        Use <code>bg-*</code> utilities to set contextual backgrounds. They do not
                        choose a foreground text color for you, so pair the surface with a readable{" "}
                        <code>text-*</code> utility. Background opacity changes the color alpha
                        without fading the content inside the element.
                    </p>
                </section>

                <section className={styles.playgroundSection} id="background-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INTERACTIVE PLAYGROUND</p>
                            <h2>Adjust the surface and its alpha.</h2>
                        </div>
                        <p>
                            Choose a contextual color, use a subtle background variant, adjust
                            opacity, and add Bootstrap's gradient overlay. The preview updates its
                            text color to keep the sample readable.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controls}>
                            <div className={styles.controlHeading}>
                                <FiSliders aria-hidden="true" />
                                <b>Background controls</b>
                                <span>LIVE</span>
                            </div>
                            <label className={styles.selectControl}>
                                <span>Contextual color</span>
                                <select
                                    value={colorKey}
                                    onChange={(event) => setColorKey(event.target.value)}
                                >
                                    {backgrounds.map((item) => (
                                        <option value={item.key} key={item.key}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <label className={styles.rangeControl}>
                                <span>
                                    <b>Background opacity</b>
                                    <output>{opacity}%</output>
                                </span>
                                <input
                                    type="range"
                                    min="10"
                                    max="100"
                                    step="5"
                                    value={opacity}
                                    onChange={(event) => setOpacity(Number(event.target.value))}
                                />
                                <small>Opacity affects the background color only.</small>
                            </label>
                            <label className={styles.toggleControl}>
                                <input
                                    type="checkbox"
                                    checked={subtle}
                                    onChange={(event) => setSubtle(event.target.checked)}
                                />
                                <span>
                                    <b>Use a subtle background variant</b>
                                    <small>Try a theme-aware bg-color-subtle surface.</small>
                                </span>
                            </label>
                            <label className={styles.toggleControl}>
                                <input
                                    type="checkbox"
                                    checked={gradient}
                                    onChange={(event) => setGradient(event.target.checked)}
                                />
                                <span>
                                    <b>Add the Bootstrap gradient</b>
                                    <small>Simulates the white fade added by bg-gradient.</small>
                                </span>
                            </label>
                            <div className={styles.focusHint}>
                                <FiInfo aria-hidden="true" />
                                <p>
                                    Always check contrast after changing a background. This sample's
                                    suggested text color is a starting point, not an automatic
                                    contrast audit.
                                </p>
                            </div>
                        </div>
                        <div className={styles.previewColumn}>
                            <div className={styles.previewHeader}>
                                <span>LIVE SURFACE</span>
                                <span>
                                    {backgroundClass}
                                    {gradient ? " bg-gradient" : ""}
                                </span>
                            </div>
                            <div className={styles.previewSurface}>
                                <div className={styles.previewMeta}>
                                    <span>STATUS CARD</span>
                                    <span>{opacity}% ALPHA</span>
                                </div>
                                <div
                                    className={`${styles.colorDemo} ${gradient ? styles.gradientDemo : ""}`}
                                    style={{
                                        "--demo-rgb": subtle ? chosen.subtle : chosen.rgb,
                                        "--demo-opacity": opacity / 100,
                                        "--demo-text-color": textColor,
                                    }}
                                >
                                    <small>
                                        {subtle ? "SUBTLE THEME SURFACE" : "CONTEXTUAL BACKGROUND"}
                                    </small>
                                    <b>{chosen.name} update</b>
                                    <p>
                                        Background color can help group related information. This
                                        message also explains its purpose in words.
                                    </p>
                                    <code>
                                        {backgroundClass} + text-
                                        {subtle
                                            ? `${colorKey}-emphasis`
                                            : chosen.text === "#ffffff"
                                              ? "white"
                                              : "dark"}
                                    </code>
                                </div>
                                <div className={styles.previewFoot}>
                                    <span>CSS VARIABLE</span>
                                    <b>--bs-bg-opacity: {opacity / 100}</b>
                                </div>
                            </div>
                            <div className={styles.previewCaption}>
                                <FiInfo aria-hidden="true" /> Foreground text is separate from the
                                background utility.
                            </div>
                        </div>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Bootstrap's bg-* rules use a local --bs-bg-opacity variable. Lowering
                            this value blends the background with what is behind it while leaving
                            the text at full opacity.
                        </p>
                    </div>
                </section>

                <section className={styles.colorsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / CONTEXTUAL BACKGROUND COLORS</p>
                            <h2>Pair each background with a deliberate foreground color.</h2>
                        </div>
                        <p>
                            Bootstrap includes theme color, subtle, body, black, white, and
                            transparent background utilities. The background itself does not set
                            text color.
                        </p>
                    </div>
                    <div className={styles.paletteGrid}>
                        {backgrounds.map((item) => (
                            <article className={styles.paletteCard} key={item.key}>
                                <span
                                    style={{
                                        "--palette-rgb": item.rgb,
                                        "--palette-text": item.text,
                                    }}
                                    className={styles.paletteSwatch}
                                >
                                    <b>.bg-{item.key}</b>
                                    <small>Background only</small>
                                </span>
                                <div>
                                    <b>{item.name}</b>
                                    <small>Pair with a readable text color</small>
                                </div>
                            </article>
                        ))}
                    </div>
                    <CodeBlock label="Contextual backgrounds with explicit text colors">
                        {colorCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Bootstrap 5.3 includes subtle variants such as{" "}
                            <code>bg-primary-subtle</code>. These are designed to work with color
                            modes. Standard theme <code>bg-primary</code> style classes do not all
                            adapt to color modes in this release, so check the docs when building a
                            dark theme.
                        </p>
                    </div>
                </section>

                <section className={styles.opacitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / BACKGROUND OPACITY</p>
                            <h2>Fade the surface without fading its contents.</h2>
                        </div>
                        <p>
                            Background opacity utilities set the background's alpha channel. They
                            are different from the general opacity utility, which fades the entire
                            element and everything inside it.
                        </p>
                    </div>
                    <div className={styles.opacityComparison}>
                        <article>
                            <span>BACKGROUND ALPHA</span>
                            <div className={styles.opacityBgDemo}>
                                <b>Readable text stays solid</b>
                                <small>Only the background color becomes transparent.</small>
                            </div>
                            <small>Adjust --bs-bg-opacity or use a bg-opacity utility.</small>
                        </article>
                        <article>
                            <span>ELEMENT OPACITY</span>
                            <div className={styles.opacityElementDemo}>
                                <b>Text and surface both fade</b>
                                <small>Opacity changes the whole element.</small>
                            </div>
                            <small>Use only when all child content should fade too.</small>
                        </article>
                    </div>
                    <CodeBlock label="Change only the background alpha">{opacityCode}</CodeBlock>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            For a translucent surface, inspect the page content behind it too. The
                            blended result can change contrast, so test the real background layers.
                        </p>
                    </div>
                </section>

                <section className={styles.decorationSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / GRADIENT AND BODY SURFACES</p>
                            <h2>Add decoration or use the theme's body colors.</h2>
                        </div>
                        <p>
                            Use bg-gradient to add Bootstrap's configured fade to a background
                            color. Body background utilities can create softer page and panel
                            surfaces that follow theme variables.
                        </p>
                    </div>
                    <div className={styles.decorationGrid}>
                        <article className={styles.gradientCard}>
                            <span>BG-GRADIENT</span>
                            <div className={styles.gradientTile}>
                                <b>Gradient surface</b>
                                <small>A subtle white overlay fades toward the bottom.</small>
                            </div>
                            <small>It layers a background image over the base color.</small>
                        </article>
                        <article className={styles.bodyCard}>
                            <span>BODY THEME SURFACES</span>
                            <div className={styles.bodyTiles}>
                                <div>
                                    <FiSun aria-hidden="true" />
                                    <b>bg-body-secondary</b>
                                </div>
                                <div>
                                    <FiMoon aria-hidden="true" />
                                    <b>bg-body-tertiary</b>
                                </div>
                            </div>
                            <small>Use body background variables for themed surfaces.</small>
                        </article>
                    </div>
                    <CodeBlock label="Combine a contextual background with a gradient">
                        {gradientCode}
                    </CodeBlock>
                    <CodeBlock label="Use a body theme background inside a page">
                        {bodyCode}
                    </CodeBlock>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / ACCESSIBILITY AND COLOR MODES</p>
                            <h2>Do not make color carry meaning alone.</h2>
                        </div>
                        <p>
                            Color can reinforce a success, warning, or error message, but users need
                            words or other cues too. A decorative gradient does not replace a clear
                            visual hierarchy.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Pair background and text utilities deliberately</b>
                                    <small>
                                        Check the foreground color on the exact surface and opacity.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Keep status meaning in visible content</b>
                                    <small>
                                        Use a short label and explanation with success or error
                                        colors.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Test translucent backgrounds over their real content</b>
                                    <small>Underlying colors change the final contrast.</small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Check subtle colors in each color mode</b>
                                    <small>
                                        Theme variables can vary between light and dark modes.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Keep gradients decorative</b>
                                    <small>
                                        Make sure text remains readable across the full gradient.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <aside className={styles.accessNote}>
                            <FiShield aria-hidden="true" />
                            <b>Color is one cue, not the whole message.</b>
                            <p>
                                Add text or another meaningful indicator so assistive technology
                                users receive the same status information.
                            </p>
                        </aside>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your background utility choices.</h2>
                        </div>
                        <p>Try each question before opening its answer.</p>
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
                            <FiDroplet aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Make a readable announcement card.</h2>
                        <p>
                            Create a success or warning card with an adjustable translucent
                            background, a visible status label, and text that stays legible on the
                            chosen surface.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE SOLUTION</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <ol>
                            <li>
                                Choose a semantic wrapper for the announcement and add a contextual
                                background utility.
                            </li>
                            <li>
                                Set a matching text utility such as <code>text-white</code> or{" "}
                                <code>text-dark</code>, then verify contrast.
                            </li>
                            <li>
                                Use <code>--bs-bg-opacity</code> or a <code>bg-opacity-*</code>{" "}
                                utility to adjust only the background transparency.
                            </li>
                            <li>
                                Include a visible word such as Success or Warning and a short
                                explanation.
                            </li>
                            <li>
                                Keep any icon decorative or give it a useful accessible label when
                                it conveys unique information.
                            </li>
                            <li>
                                Test light and dark mode surfaces and the content behind any
                                translucent layer.
                            </li>
                        </ol>
                        <p>
                            Do not use a background color as the only signal that the announcement
                            is important.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Choose a background, then verify the whole surface.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> Background utilities set the surface, not
                            its text color.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Use subtle, body, black, white, and
                            transparent variants for different surfaces.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Change alpha with{" "}
                            <code>--bs-bg-opacity</code> or bg-opacity utilities.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Add bg-gradient for Bootstrap's soft
                            gradient overlay.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Keep meaning in text and verify contrast
                            in every theme.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Utility topic navigation">
                    <NavLink to="/utilities/api">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowLeft aria-hidden="true" /> Utility API
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/utilities/borders">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Borders <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default BackgroundPage;
