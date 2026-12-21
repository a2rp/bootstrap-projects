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
    FiMoon,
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

const variants = [
    {
        id: "primary",
        label: "Primary",
        className: "text-bg-primary",
        tone: "primary",
        text: "Primary",
    },
    {
        id: "secondary",
        label: "Secondary",
        className: "text-bg-secondary",
        tone: "secondary",
        text: "Secondary",
    },
    {
        id: "success",
        label: "Success",
        className: "text-bg-success",
        tone: "success",
        text: "Saved successfully",
    },
    {
        id: "warning",
        label: "Warning",
        className: "text-bg-warning",
        tone: "warning",
        text: "Review required",
    },
    {
        id: "danger",
        label: "Danger",
        className: "text-bg-danger",
        tone: "danger",
        text: "Action needed",
    },
    { id: "info", label: "Info", className: "text-bg-info", tone: "info", text: "New information" },
    { id: "dark", label: "Dark", className: "text-bg-dark", tone: "dark", text: "Dark surface" },
    {
        id: "light",
        label: "Light",
        className: "text-bg-light",
        tone: "light",
        text: "Light surface",
    },
];

const sampleCode = [
    '<span class="badge text-bg-primary">New</span>',
    "",
    '<div class="card text-bg-success">',
    '  <div class="card-header">Status</div>',
    '  <div class="card-body">',
    '    <p class="card-text">Saved successfully</p>',
    "  </div>",
    "</div>",
].join("\n");

const Page = () => {
    const [selected, setSelected] = useState("primary");
    const [surface, setSurface] = useState("badge");
    const activeVariant = variants.find((variant) => variant.id === selected);

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/helpers">Helpers</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Color and background</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> HELPERS / COLOR AND BACKGROUND
                        </p>
                        <h1>Give a surface a color and a contrasting foreground.</h1>
                        <p className={styles.heroText}>
                            Bootstrap's <code>text-bg-*</code> helpers combine a background color
                            with a contrasting text color. Use one class for a badge, card, or
                            status surface, then make sure the message still makes sense without
                            color.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#color-playground">
                                Try the color lab <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/helpers/color-background/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                        <div className={styles.heroFacts}>
                            <span>
                                <b>01</b> helper family
                            </span>
                            <i />
                            <span>
                                <b>08</b> contextual colors
                            </span>
                            <i />
                            <span>
                                <b>AA</b> contrast still matters
                            </span>
                        </div>
                    </div>
                    <div className={styles.heroVisual}>
                        <div className={styles.visualTop}>
                            <span>
                                <i /> STATUS / COLOR + MEANING
                            </span>
                            <b>UTILITY / 01</b>
                        </div>
                        <div className={styles.heroCard}>
                            <div className={styles.heroCardHeader}>
                                <span>
                                    <FiCheck aria-hidden="true" /> DEPLOYMENT STATUS
                                </span>
                                <span className={styles.statusBadge}>READY</span>
                            </div>
                            <div className={styles.heroCardBody}>
                                <small>BUILD COMPLETE</small>
                                <b>Your update is ready to review.</b>
                                <p>
                                    The label and message explain the state, while the surface color
                                    adds a quick visual cue.
                                </p>
                            </div>
                            <div className={styles.heroCardFooter}>
                                <span>SUCCESS / TEXT + BACKGROUND</span>
                                <code>text-bg-success</code>
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <FiEye aria-hidden="true" />
                            <span>COLOR SUPPORTS THE MESSAGE</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Use one class to set both sides of a color pairing.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            Text and background helpers can be combined separately, but{" "}
                            <code>text-bg-primary</code> gives you a concise pair for a common
                            contextual surface. Bootstrap uses its Sass color-contrast function to
                            choose a foreground color for its theme background.
                        </p>
                        <p>
                            That choice is generated from the Sass theme colors. If you override
                            theme colors only through CSS variables, the helper's precomputed text
                            color may no longer contrast well with the changed background. Check
                            customized color pairs in the actual interface.
                        </p>
                    </div>
                    <div className={styles.contrastFlow}>
                        <span>
                            <b>Choose a context</b>
                            <small>Success, warning, info</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>Apply text-bg-*</b>
                            <small>Foreground and background</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>Check contrast</b>
                            <small>At rest and in each mode</small>
                        </span>
                    </div>
                </section>

                <section className={styles.playgroundSection} id="color-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INTERACTIVE COLOR LAB</p>
                            <h2>Explore a contextual surface.</h2>
                        </div>
                        <p>
                            Pick a Bootstrap theme color and a component example. The preview shows
                            how one helper can style a badge or a larger card surface.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controls}>
                            <div className={styles.controlHeading}>
                                <FiSun aria-hidden="true" />
                                <b>Surface settings</b>
                                <span>LIVE</span>
                            </div>
                            <fieldset>
                                <legend>Theme color</legend>
                                <div className={styles.swatchGrid}>
                                    {variants.map((variant) => (
                                        <button
                                            aria-label={`Select ${variant.label}`}
                                            aria-pressed={selected === variant.id}
                                            className={`${styles.swatch} ${styles[variant.tone]}`}
                                            key={variant.id}
                                            onClick={() => setSelected(variant.id)}
                                            type="button"
                                        >
                                            <span>
                                                {selected === variant.id && (
                                                    <FiCheck aria-hidden="true" />
                                                )}
                                            </span>
                                            <small>{variant.label}</small>
                                        </button>
                                    ))}
                                </div>
                            </fieldset>
                            <fieldset>
                                <legend>Example size</legend>
                                <div className={styles.segmentedControl}>
                                    <button
                                        aria-pressed={surface === "badge"}
                                        className={surface === "badge" ? styles.segmentActive : ""}
                                        onClick={() => setSurface("badge")}
                                        type="button"
                                    >
                                        Badge
                                    </button>
                                    <button
                                        aria-pressed={surface === "card"}
                                        className={surface === "card" ? styles.segmentActive : ""}
                                        onClick={() => setSurface("card")}
                                        type="button"
                                    >
                                        Card
                                    </button>
                                </div>
                            </fieldset>
                            <div className={styles.classReadout}>
                                <span>CLASS</span>
                                <code>{activeVariant.className}</code>
                                <FiCode aria-hidden="true" />
                            </div>
                            <p className={styles.controlHint}>
                                <FiInfo aria-hidden="true" /> Bootstrap picks a contrasting
                                foreground from its Sass color values. Recheck contrast if you
                                customize the theme.
                            </p>
                        </div>
                        <div className={styles.previewPanel}>
                            <div className={styles.previewTop}>
                                <span>
                                    <i /> COMPONENT PREVIEW
                                </span>
                                <span>
                                    {surface.toUpperCase()} / {activeVariant.label.toUpperCase()}
                                </span>
                            </div>
                            <div className={styles.previewStage}>
                                {surface === "badge" ? (
                                    <div
                                        className={`${styles.sampleBadge} ${styles[activeVariant.tone]}`}
                                    >
                                        <FiCheck aria-hidden="true" />
                                        <span>{activeVariant.text}</span>
                                        <code>{activeVariant.className}</code>
                                    </div>
                                ) : (
                                    <article
                                        className={`${styles.sampleCard} ${styles[activeVariant.tone]}`}
                                    >
                                        <div className={styles.sampleCardHeader}>
                                            <span>ACCOUNT / STATUS</span>
                                            <FiCheck aria-hidden="true" />
                                        </div>
                                        <div className={styles.sampleCardBody}>
                                            <small>UPDATE</small>
                                            <b>{activeVariant.text}</b>
                                            <p>
                                                This label and supporting copy keep the status clear
                                                without relying on color alone.
                                            </p>
                                            <button type="button">
                                                Review details <FiArrowRight aria-hidden="true" />
                                            </button>
                                        </div>
                                    </article>
                                )}
                            </div>
                            <div className={styles.previewBottom}>
                                <span>
                                    <FiMoon aria-hidden="true" /> CHECK BOTH COLOR MODES
                                </span>
                                <span>{activeVariant.className}</span>
                            </div>
                        </div>
                    </div>
                    <CodeBlock label="Use the combined helper on badges and cards">
                        {sampleCode}
                    </CodeBlock>
                </section>

                <section className={styles.examplesSection}>
                    <div className={styles.examplesHeading}>
                        <div>
                            <p className={styles.eyebrow}>02 / COMPONENT USE</p>
                            <h2>Carry the same color pairing across components.</h2>
                        </div>
                        <p>
                            The helper can replace separate <code>text-*</code> and{" "}
                            <code>bg-*</code> classes when you want a contextual background with its
                            contrasting foreground.
                        </p>
                    </div>
                    <div className={styles.componentExamples}>
                        <article className={styles.exampleCard}>
                            <div className={styles.exampleMeta}>
                                <span>BADGE</span>
                                <FiLayers aria-hidden="true" />
                            </div>
                            <div className={styles.badgeLine}>
                                <span>Inbox</span>
                                <b>4</b>
                                <span>Unread</span>
                            </div>
                            <code>badge text-bg-primary</code>
                            <p>
                                Keep short labels and counts concise. The surrounding content should
                                explain what the status means.
                            </p>
                        </article>
                        <article className={styles.exampleCard}>
                            <div className={styles.exampleMeta}>
                                <span>CARD</span>
                                <FiLayers aria-hidden="true" />
                            </div>
                            <div className={styles.miniCard}>
                                <div>
                                    <small>WORKSPACE</small>
                                    <b>Project status</b>
                                </div>
                                <span>On track</span>
                                <p>Three of four milestones are complete.</p>
                            </div>
                            <code>card text-bg-success</code>
                            <p>
                                Use a contextual surface for a whole component when the foreground
                                remains readable.
                            </p>
                        </article>
                        <article className={styles.exampleCard}>
                            <div className={styles.exampleMeta}>
                                <span>STATUS MESSAGE</span>
                                <FiInfo aria-hidden="true" />
                            </div>
                            <div className={styles.messageSample}>
                                <FiInfo aria-hidden="true" />
                                <div>
                                    <b>Scheduled maintenance</b>
                                    <small>
                                        Some features may be unavailable for a short time.
                                    </small>
                                </div>
                            </div>
                            <code>text-bg-info</code>
                            <p>
                                Pair a color with an icon or label and a plain-language description.
                            </p>
                        </article>
                    </div>
                </section>

                <section className={styles.accessibilityNote}>
                    <span className={styles.noteIcon}>
                        <FiEye aria-hidden="true" />
                    </span>
                    <div>
                        <p className={styles.eyebrow}>ACCESSIBILITY CHECK</p>
                        <h2>Never make color the only way to understand a status.</h2>
                        <p>
                            Use clear visible text, a suitable icon where helpful, and sufficient
                            contrast. A screen reader does not announce a background color, so
                            include the meaning in the content itself.
                        </p>
                    </div>
                    <NavLink to="/helpers/visually-hidden">
                        Learn about visually hidden text <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </section>

                <nav
                    className={styles.nextNavigation}
                    aria-label="Color and background lesson navigation"
                >
                    <NavLink to="/helpers">
                        <span>
                            <small>HELPERS OVERVIEW</small>
                            <b>All helpers</b>
                        </span>
                        <FiArrowLeft aria-hidden="true" />
                    </NavLink>
                    <NavLink to="/helpers/colored-links">
                        <span>
                            <small>NEXT HELPER</small>
                            <b>Colored links</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default Page;
