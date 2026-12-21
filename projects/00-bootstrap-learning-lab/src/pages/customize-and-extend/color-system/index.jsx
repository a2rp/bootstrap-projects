import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiDroplet,
    FiExternalLink,
    FiEye,
    FiInfo,
    FiMoon,
    FiSun,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const palettes = [
    {
        name: "Violet",
        primary: "#6f42c1",
        dark: "#432874",
        subtle: "#eee6f8",
        border: "#cdb9eb",
        emphasis: "#432874",
    },
    {
        name: "Teal",
        primary: "#087f79",
        dark: "#07524f",
        subtle: "#d8f0ed",
        border: "#a6d9d3",
        emphasis: "#07524f",
    },
    {
        name: "Coral",
        primary: "#c6533d",
        dark: "#7f3025",
        subtle: "#fbe5df",
        border: "#edb5a8",
        emphasis: "#7f3025",
    },
    {
        name: "Ocean",
        primary: "#1769aa",
        dark: "#104775",
        subtle: "#deeffb",
        border: "#a8d1ed",
        emphasis: "#104775",
    },
];

const semanticColors = [
    {
        name: "Primary",
        role: "Brand actions, links, and active controls",
        color: "#0d6efd",
        text: "#ffffff",
        token: "primary",
    },
    {
        name: "Secondary",
        role: "Supporting actions and less prominent UI",
        color: "#6c757d",
        text: "#ffffff",
        token: "secondary",
    },
    {
        name: "Success",
        role: "A completed or positive outcome",
        color: "#198754",
        text: "#ffffff",
        token: "success",
    },
    {
        name: "Danger",
        role: "An error, destructive action, or urgent issue",
        color: "#dc3545",
        text: "#ffffff",
        token: "danger",
    },
    {
        name: "Warning",
        role: "A caution that needs attention",
        color: "#ffc107",
        text: "#212529",
        token: "warning",
    },
    {
        name: "Info",
        role: "Neutral information or helpful context",
        color: "#0dcaf0",
        text: "#212529",
        token: "info",
    },
    {
        name: "Light",
        role: "A pale surface or low contrast theme option",
        color: "#f8f9fa",
        text: "#212529",
        token: "light",
    },
    {
        name: "Dark",
        role: "A deep surface or high contrast theme option",
        color: "#212529",
        text: "#ffffff",
        token: "dark",
    },
];

const questions = [
    {
        question: "What is the difference between a base color and a theme color?",
        answer: "A base color is a palette value such as blue or purple. A theme color gives a color a semantic role, such as primary, success, or danger, so components can use it consistently.",
    },
    {
        question: "What do bg-primary-subtle and text-primary-emphasis communicate?",
        answer: "The subtle background is a lighter surface associated with the primary theme color. The emphasis text is a higher-contrast text color for that theme role. Together they create a calmer highlighted panel than white text on a saturated primary background.",
    },
    {
        question: "Will every .text-primary utility automatically change in dark mode?",
        answer: "No. Bootstrap 5.3 documents that the original .text-* utilities do not yet adapt to color modes, while the emphasis utilities are designed to respond. Check each utility and test both modes.",
    },
    {
        question: "Why does Bootstrap provide RGB color variables?",
        answer: "An RGB variable stores the red, green, and blue channels so a declaration can add its own alpha transparency, for example rgba(var(--bs-primary-rgb), .5).",
    },
    {
        question:
            "If I add a custom key to $theme-colors, will Bootstrap generate every dark-mode token automatically?",
        answer: "No. In Bootstrap 5.3, adding a theme color to the main map alone does not create every related emphasis, subtle background, and subtle border value for both light and dark modes. Define the related maps as the docs require.",
    },
    {
        question: "Can color alone explain that a form field has an error?",
        answer: "No. Include a clear text message and suitable programmatic association. Color can reinforce the meaning, but the message must remain understandable without relying on color.",
    },
];

const Page = () => {
    const [paletteIndex, setPaletteIndex] = useState(0);
    const [darkMode, setDarkMode] = useState(false);
    const palette = palettes[paletteIndex];

    return (
        <main className={styles.page}>
            <div className={styles.shell}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/customize-and-extend">Customize and extend</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Color system</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.kicker}>
                            <FiDroplet aria-hidden="true" /> CUSTOMIZE / COLOR SYSTEM
                        </p>
                        <h1>Give every color a clear job.</h1>
                        <p className={styles.heroText}>
                            Bootstrap's color system connects palette values to semantic roles,
                            component states, and theme-aware styles. Learn when to use a strong
                            color, a subtle surface, or an emphasis token, then customize the
                            palette without losing contrast or meaning.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#color-explorer">
                                Explore the color tokens <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                className={styles.secondaryAction}
                                href="https://getbootstrap.com/docs/5.3/customize/color/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official color guide <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Color palette mapped to semantic UI roles"
                    >
                        <div className={styles.visualTop}>
                            <span>
                                <i /> COLOR ROLES
                            </span>
                            <b>PALETTE → PURPOSE</b>
                        </div>
                        <div className={styles.roleStack}>
                            <div>
                                <span className={styles.roleSwatchPrimary}></span>
                                <span>
                                    <b>Primary</b>
                                    <small>brand and action</small>
                                </span>
                                <code>--bs-primary</code>
                            </div>
                            <div>
                                <span className={styles.roleSwatchSuccess}></span>
                                <span>
                                    <b>Success</b>
                                    <small>positive result</small>
                                </span>
                                <code>--bs-success</code>
                            </div>
                            <div>
                                <span className={styles.roleSwatchWarning}></span>
                                <span>
                                    <b>Warning</b>
                                    <small>needs attention</small>
                                </span>
                                <code>--bs-warning</code>
                            </div>
                            <div>
                                <span className={styles.roleSwatchDanger}></span>
                                <span>
                                    <b>Danger</b>
                                    <small>error or removal</small>
                                </span>
                                <code>--bs-danger</code>
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>COLOR SHOULD REINFORCE THE MESSAGE</span>
                            <FiEye aria-hidden="true" />
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.sectionLabel}>THE MENTAL MODEL</p>
                        <h2>A palette is raw material. A role tells people what it means.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            Bootstrap includes named colors, then uses a smaller semantic theme
                            palette for common roles such as primary, success, warning, and danger.
                            Components and utilities can use these roles to stay visually consistent
                            throughout an application.
                        </p>
                        <p>
                            Bootstrap 5.3 adds theme-aware emphasis text, subtle backgrounds, and
                            subtle borders. They help create readable, low-intensity color
                            treatments in both light and dark color modes.
                        </p>
                        <div className={styles.versionCallout}>
                            <FiInfo aria-hidden="true" />
                            <span>
                                This page focuses on Bootstrap 5.3. Color tokens and theming APIs
                                can differ between major versions.
                            </span>
                        </div>
                    </div>
                </section>

                <section className={styles.semanticSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>01 / SEMANTIC THEME COLORS</p>
                            <h2>Use the color name that matches the meaning.</h2>
                        </div>
                        <p>
                            These eight roles form Bootstrap's familiar theme palette. Use them
                            consistently so a status color means the same thing in buttons, alerts,
                            links, and other UI.
                        </p>
                    </div>
                    <div className={styles.semanticGrid}>
                        {semanticColors.map((item) => (
                            <article key={item.token}>
                                <div
                                    className={styles.colorSample}
                                    style={{ backgroundColor: item.color, color: item.text }}
                                >
                                    <span>{item.name}</span>
                                    <code>{item.color}</code>
                                </div>
                                <div className={styles.semanticCopy}>
                                    <b>{item.name}</b>
                                    <p>{item.role}</p>
                                    <small>theme role: {item.token}</small>
                                </div>
                            </article>
                        ))}
                    </div>
                    <p className={styles.semanticNote}>
                        <FiInfo aria-hidden="true" /> A theme role is not a guaranteed contrast pair
                        for every background. Check foreground and background together in your
                        actual interface.
                    </p>
                </section>

                <section className={styles.explorerSection} id="color-explorer">
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>02 / INTERACTIVE TOKEN EXPLORER</p>
                            <h2>Compare strong, subtle, and emphasis colors.</h2>
                        </div>
                        <p>
                            Choose a brand hue and color mode. The preview shows how one semantic
                            role can be used across several UI layers.
                        </p>
                    </div>
                    <div className={styles.explorer}>
                        <aside className={styles.explorerControls}>
                            <p className={styles.miniLabel}>BRAND PALETTE</p>
                            <div className={styles.paletteChoices}>
                                {palettes.map((item, index) => (
                                    <button
                                        aria-pressed={paletteIndex === index}
                                        className={
                                            paletteIndex === index ? styles.paletteActive : ""
                                        }
                                        key={item.name}
                                        onClick={() => setPaletteIndex(index)}
                                        type="button"
                                    >
                                        <i style={{ backgroundColor: item.primary }}></i>
                                        {item.name}
                                    </button>
                                ))}
                            </div>
                            <p className={styles.miniLabel}>COLOR MODE</p>
                            <div className={styles.modeSwitch}>
                                <button
                                    aria-pressed={!darkMode}
                                    onClick={() => setDarkMode(false)}
                                    type="button"
                                >
                                    <FiSun aria-hidden="true" /> Light
                                </button>
                                <button
                                    aria-pressed={darkMode}
                                    onClick={() => setDarkMode(true)}
                                    type="button"
                                >
                                    <FiMoon aria-hidden="true" /> Dark
                                </button>
                            </div>
                            <div className={styles.controlTip}>
                                <FiInfo aria-hidden="true" />
                                <span>
                                    This is a visual token demo. A real app needs Sass or CSS
                                    variable definitions and an applied color mode.
                                </span>
                            </div>
                        </aside>
                        <div
                            className={`${styles.tokenPreview} ${darkMode ? styles.tokenPreviewDark : ""}`}
                            style={{
                                "--preview-primary": palette.primary,
                                "--preview-emphasis": darkMode ? "#eee8f7" : palette.emphasis,
                                "--preview-subtle": darkMode ? "#30283c" : palette.subtle,
                                "--preview-border": darkMode ? "#5c4c70" : palette.border,
                            }}
                        >
                            <div className={styles.previewHeader}>
                                <span>THEME PREVIEW</span>
                                <span>
                                    {palette.name.toUpperCase()} / {darkMode ? "DARK" : "LIGHT"}
                                </span>
                            </div>
                            <div className={styles.tokenCards}>
                                <article className={styles.solidToken}>
                                    <small>PRIMARY SURFACE</small>
                                    <b>Primary action</b>
                                    <span>Strong color for a key action or link.</span>
                                    <button type="button">
                                        Continue <FiArrowRight aria-hidden="true" />
                                    </button>
                                    <code>bg-primary</code>
                                </article>
                                <article className={styles.subtleToken}>
                                    <small>SUBTLE BACKGROUND</small>
                                    <b>Helpful context</b>
                                    <span>Low-intensity surface related to the theme color.</span>
                                    <code>bg-primary-subtle</code>
                                </article>
                                <article className={styles.emphasisToken}>
                                    <small>EMPHASIS TEXT</small>
                                    <b>Readable highlight</b>
                                    <span>
                                        Text color designed for emphasis on subtle backgrounds.
                                    </span>
                                    <code>text-primary-emphasis</code>
                                </article>
                            </div>
                            <div className={styles.tokenVariables}>
                                <span>
                                    <i style={{ backgroundColor: palette.primary }}></i>{" "}
                                    --bs-primary
                                </span>
                                <span>
                                    <i style={{ backgroundColor: palette.subtle }}></i>{" "}
                                    --bs-primary-bg-subtle
                                </span>
                                <span>
                                    <i style={{ backgroundColor: palette.border }}></i>{" "}
                                    --bs-primary-border-subtle
                                </span>
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.tokenSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>03 / BOOTSTRAP 5.3 TOKEN FAMILIES</p>
                            <h2>Each token family handles a different visual job.</h2>
                        </div>
                        <p>
                            Bootstrap publishes related Sass variables, CSS custom properties, and
                            selected utility classes. Prefer the token whose purpose matches the
                            content.
                        </p>
                    </div>
                    <div className={styles.tokenTable}>
                        <div className={styles.tokenTableHead}>
                            <span>FAMILY</span>
                            <span>EXAMPLE</span>
                            <span>GOOD FOR</span>
                        </div>
                        <div>
                            <b>Base theme color</b>
                            <code>--bs-primary</code>
                            <span>Strong fills, links, and brand actions.</span>
                        </div>
                        <div>
                            <b>RGB channels</b>
                            <code>--bs-primary-rgb</code>
                            <span>Applying alpha transparency with rgb() or rgba().</span>
                        </div>
                        <div>
                            <b>Subtle background</b>
                            <code>--bs-primary-bg-subtle</code>
                            <span>Quiet status panels or highlighted areas.</span>
                        </div>
                        <div>
                            <b>Subtle border</b>
                            <code>--bs-primary-border-subtle</code>
                            <span>Gentle outlines that relate to the same status.</span>
                        </div>
                        <div>
                            <b>Emphasis text</b>
                            <code>--bs-primary-text-emphasis</code>
                            <span>Readable text on a matching subtle surface.</span>
                        </div>
                        <div>
                            <b>Body and neutral roles</b>
                            <code>--bs-body-color, --bs-tertiary-bg</code>
                            <span>Page defaults, supporting text, and neutral surfaces.</span>
                        </div>
                    </div>
                    <div className={styles.utilityExample}>
                        <div>
                            <p className={styles.miniLabel}>COMPOSE THE TOKENS</p>
                            <h3>A subtle theme panel</h3>
                            <p>
                                In Bootstrap 5.3, utility classes can combine a subtle background,
                                matching emphasis text, and a related border.
                            </p>
                        </div>
                        <div className={styles.utilitySwatch}>
                            <code>text-primary-emphasis</code>
                            <code>bg-primary-subtle</code>
                            <code>border-primary-subtle</code>
                            <span>Theme-aware supporting message</span>
                        </div>
                    </div>
                </section>

                <section className={styles.mapsSection}>
                    <div className={styles.mapsIntro}>
                        <p className={styles.sectionLabel}>04 / SASS MAPS</p>
                        <h2>Theme maps connect semantic names to actual colors.</h2>
                        <p>
                            The <code>$theme-colors</code> Sass map pairs role names with color
                            values. Bootstrap uses this map to build many component variants and
                            utilities. Change your own variables or extend the map in the correct
                            import order.
                        </p>
                        <NavLink to="/customize-and-extend/sass">
                            Review Sass variables and maps <FiArrowRight aria-hidden="true" />
                        </NavLink>
                    </div>
                    <div className={styles.mapCard}>
                        <div className={styles.mapHeader}>
                            <span>
                                <i />
                                <i />
                                <i />
                            </span>
                            <b>THEME COLOR MAP</b>
                            <small>SIMPLIFIED EXAMPLE</small>
                        </div>
                        <pre>
                            <code>{`$theme-colors: (
  "primary":   $primary,
  "secondary": $secondary,
  "success":   $success,
  "info":      $info,
  "warning":   $warning,
  "danger":    $danger,
  "light":     $light,
  "dark":      $dark
);`}</code>
                        </pre>
                        <div className={styles.mapCaution}>
                            <FiInfo aria-hidden="true" />
                            <span>
                                Replacing a built-in value is generally simpler than removing a key.
                                Bootstrap components may rely on expected theme color names.
                            </span>
                        </div>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.accessibilityHeading}>
                        <FiEye aria-hidden="true" />
                        <div>
                            <p className={styles.sectionLabel}>05 / ACCESSIBLE COLOR</p>
                            <h2>Color should support meaning, not carry it alone.</h2>
                        </div>
                    </div>
                    <div className={styles.accessibilityGrid}>
                        <div>
                            <h3>Pair status color with a message</h3>
                            <p>
                                An error state should include readable text such as “Email address
                                is required,” not only a red border. Connect the message to the
                                field so assistive technology can announce it.
                            </p>
                        </div>
                        <div>
                            <h3>Check foreground and background together</h3>
                            <p>
                                A color that looks strong in a swatch can become hard to read when
                                used for small text or on a tinted surface. Check every text, icon,
                                border, and focus combination in both color modes.
                            </p>
                        </div>
                        <div>
                            <h3>Test theme changes across components</h3>
                            <p>
                                Links, form controls, alerts, tables, charts, and embedded icons can
                                each use different tokens. A palette change needs a full-page
                                review, not just a button check.
                            </p>
                        </div>
                    </div>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>06 / PRACTICE</p>
                            <h2>Exercises with worked answers.</h2>
                        </div>
                        <p>Try the question before opening its answer.</p>
                    </div>
                    <div className={styles.questionList}>
                        {questions.map((item, index) => (
                            <details key={item.question}>
                                <summary>
                                    <span>{String(index + 1).padStart(2, "0")}</span>
                                    <b>{item.question}</b>
                                    <FiArrowDown aria-hidden="true" />
                                </summary>
                                <p>
                                    <strong>Answer:</strong> {item.answer}
                                </p>
                            </details>
                        ))}
                    </div>
                </section>

                <section className={styles.challengeSection}>
                    <div>
                        <p className={styles.sectionLabel}>MINI CHALLENGE</p>
                        <h2>Design a consistent success message.</h2>
                        <p>
                            A settings page needs a saved confirmation that remains readable in
                            light and dark mode. It should not be mistaken for a primary action or
                            error.
                        </p>
                    </div>
                    <div className={styles.challengeSolution}>
                        <span>WORKED SOLUTION</span>
                        <div className={styles.successMessage}>
                            <FiCheck aria-hidden="true" />
                            <p>
                                <b>Changes saved</b>
                                <small>Your preferences have been updated successfully.</small>
                            </p>
                        </div>
                        <ol>
                            <li>Use the semantic success role.</li>
                            <li>
                                Choose a mode-aware subtle background and matching emphasis text.
                            </li>
                            <li>Keep the confirmation words visible and readable.</li>
                            <li>Check the result in both light and dark color modes.</li>
                        </ol>
                    </div>
                </section>

                <nav className={styles.topicNavigation} aria-label="Color system lesson navigation">
                    <NavLink to="/customize-and-extend/options">
                        <FiArrowLeft aria-hidden="true" />
                        <span>
                            <small>PREVIOUS LESSON</small>
                            <b>Sass options</b>
                        </span>
                    </NavLink>
                    <NavLink to="/customize-and-extend/color-modes">
                        <span>
                            <small>NEXT LESSON</small>
                            <b>Color modes</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </main>
    );
};

export default Page;
