import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiEye,
    FiGrid,
    FiInfo,
    FiLayers,
    FiShield,
    FiTag,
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

const variants = [
    {
        name: "Primary",
        slug: "primary",
        hex: "#0d6efd",
        foreground: "#ffffff",
        meaning: "Main brand action",
    },
    {
        name: "Secondary",
        slug: "secondary",
        hex: "#6c757d",
        foreground: "#ffffff",
        meaning: "Supporting or neutral",
    },
    {
        name: "Success",
        slug: "success",
        hex: "#198754",
        foreground: "#ffffff",
        meaning: "Completed successfully",
    },
    {
        name: "Danger",
        slug: "danger",
        hex: "#dc3545",
        foreground: "#ffffff",
        meaning: "Error or destructive state",
    },
    {
        name: "Warning",
        slug: "warning",
        hex: "#ffc107",
        foreground: "#212529",
        meaning: "Needs attention",
    },
    {
        name: "Info",
        slug: "info",
        hex: "#0dcaf0",
        foreground: "#212529",
        meaning: "Additional information",
    },
    {
        name: "Light",
        slug: "light",
        hex: "#f8f9fa",
        foreground: "#212529",
        meaning: "Light surface",
    },
    { name: "Dark", slug: "dark", hex: "#212529", foreground: "#ffffff", meaning: "Dark surface" },
];

const exercises = [
    {
        question: "What does a text-bg helper combine?",
        answer: "It combines a background color utility and a contrasting foreground text color in one class, for example text-bg-primary.",
    },
    {
        question: "Which Bootstrap color and background variants are available?",
        answer: "The documented variants include primary, secondary, success, danger, warning, info, light, and dark. Their exact colors come from the Bootstrap theme.",
    },
    {
        question: "How does Bootstrap choose the text color?",
        answer: "Bootstrap uses its Sass color-contrast function when building the helper styles. It chooses a foreground color intended to contrast with the selected background.",
    },
    {
        question:
            "Will changing a theme color only through CSS variables always update the contrast choice?",
        answer: "No. The contrast choice is calculated by Sass at build time. If you only change a theme color with CSS variables later, the foreground choice may no longer contrast well. Test the rendered pair and provide a matching foreground color in custom styles if needed.",
    },
    {
        question: "Should green be the only way to show success?",
        answer: "No. Color alone does not explain meaning to everyone. Include visible words such as Saved or Complete, and use an icon or other cue as appropriate.",
    },
    {
        question: "Where can a text-bg helper be used?",
        answer: "It can be used on elements such as badges and cards. For example, text-bg-success can style a success badge, or text-bg-dark can provide a dark card surface.",
    },
    {
        question: "When should text-bg utilities replace separate text and background classes?",
        answer: "Use one text-bg-* class when you want Bootstrap's built-in contrasting foreground and background pair. Separate utilities are useful when you deliberately need to control the foreground and background independently.",
    },
    {
        question: "What should you verify before shipping a custom color pair?",
        answer: "Check text contrast, readability in every state, and whether the color meaning is also stated in words. Test the actual final colors, not just the Bootstrap default swatches.",
    },
];

const textBgCode = (variant) =>
    [
        `<div class="text-bg-${variant.slug} p-3">`,
        `  ${variant.name} background with contrasting text`,
        "</div>",
    ].join("\n");

const ColorBackgroundPage = () => {
    const [selected, setSelected] = useState("primary");
    const activeVariant = variants.find((variant) => variant.slug === selected);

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
                        <h1>Pair a surface with text that can be read.</h1>
                        <p className={styles.heroText}>
                            Bootstrap's color and background helpers combine a background color with
                            a contrasting foreground. Explore the theme variants, try them on badges
                            and cards, and learn how to communicate meaning beyond color.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#color-playground">
                                Explore the palette <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/helpers/color-background/"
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
                        aria-label="Examples of Bootstrap color and background pairs"
                    >
                        <div className={styles.visualTop}>
                            <span>
                                <i /> THEME / CONTRAST PAIRS
                            </span>
                            <FiEye aria-hidden="true" />
                        </div>
                        <div className={styles.heroSwatches}>
                            <span className={styles.swatchPrimary}>PRIMARY</span>
                            <span className={styles.swatchSuccess}>SUCCESS</span>
                            <span className={styles.swatchWarning}>WARNING</span>
                            <span className={styles.swatchDark}>DARK</span>
                        </div>
                        <div className={styles.heroCard}>
                            <span>
                                <FiTag aria-hidden="true" /> STATUS LABEL
                            </span>
                            <b>Readable color has a purpose</b>
                            <small>Words carry the meaning. Color supports it.</small>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>BACKGROUND / FOREGROUND / MEANING</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>One helper class sets both sides of the pair.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            Bootstrap's text-bg helpers combine a background color and a contrasting
                            text color. For example, text-bg-primary sets a primary surface and the
                            foreground that Bootstrap calculates for that theme color.
                        </p>
                        <p>
                            These helpers make common combinations quick to apply. They do not
                            replace checking your actual theme, nor do they make color a complete
                            way to communicate status. Keep labels and messages clear in the content
                            itself.
                        </p>
                    </div>
                    <div className={styles.flowSteps}>
                        <span>
                            <b>Choose a theme color</b>
                            <small>Primary, success, warning</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>Apply a text-bg helper</b>
                            <small>Background and text together</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>Check meaning and contrast</b>
                            <small>Use words as well as color</small>
                        </span>
                    </div>
                </section>

                <section className={styles.playgroundSection} id="color-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>INTERACTIVE / COLOR PALETTE</p>
                            <h2>Pick a variant and inspect the pair.</h2>
                        </div>
                        <p>
                            This preview uses colors close to Bootstrap's default theme. The code
                            example shows the Bootstrap helper class you would use in a Bootstrap
                            page.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.palettePanel}>
                            <div className={styles.panelHeader}>
                                <span>
                                    <FiGrid aria-hidden="true" /> THEME VARIANTS
                                </span>
                                <small>SELECT ONE</small>
                            </div>
                            <div className={styles.variantList}>
                                {variants.map((variant) => (
                                    <button
                                        type="button"
                                        key={variant.slug}
                                        aria-pressed={selected === variant.slug}
                                        className={
                                            selected === variant.slug ? styles.variantActive : ""
                                        }
                                        onClick={() => setSelected(variant.slug)}
                                    >
                                        <span
                                            className={styles.colorDot}
                                            style={{ backgroundColor: variant.hex }}
                                        />
                                        <span>
                                            <b>{variant.name}</b>
                                            <small>{variant.meaning}</small>
                                        </span>
                                        <code>{variant.slug}</code>
                                    </button>
                                ))}
                            </div>
                            <div className={styles.colorLegend}>
                                <span>
                                    <i /> BACKGROUND
                                </span>
                                <span>
                                    <i /> FOREGROUND
                                </span>
                            </div>
                        </div>
                        <div className={styles.previewPanel}>
                            <div className={styles.previewTop}>
                                <span>
                                    <i /> COMPONENT PREVIEW
                                </span>
                                <span>text-bg-{selected}</span>
                            </div>
                            <div className={styles.componentPreview}>
                                <div className={`${styles.sampleBadge} ${styles[selected]}`}>
                                    <FiCheck aria-hidden="true" /> {activeVariant.name} status
                                </div>
                                <article className={`${styles.sampleCard} ${styles[selected]}`}>
                                    <div className={styles.sampleCardHeader}>
                                        <span>PROJECT STATUS</span>
                                        <FiLayers aria-hidden="true" />
                                    </div>
                                    <div className={styles.sampleCardBody}>
                                        <b>Release notes published</b>
                                        <p>The new update is available to your team.</p>
                                        <span>UPDATED JUST NOW</span>
                                    </div>
                                </article>
                                <p className={styles.previewCaption}>
                                    This page builds the preview styling locally. In a Bootstrap
                                    project, the helper itself is <code>text-bg-{selected}</code>.
                                </p>
                            </div>
                            <div className={styles.previewBottom}>
                                <span>SELECTED / {selected.toUpperCase()}</span>
                                <span>
                                    <FiShield aria-hidden="true" /> CHECK CONTRAST
                                </span>
                            </div>
                        </div>
                    </div>
                    <CodeBlock label="One helper sets a background and a contrasting foreground">
                        {textBgCode(activeVariant)}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Bootstrap computes its built-in contrasting text color with a Sass
                            function. If you change theme colors later using only CSS variables,
                            recheck the foreground because the contrast choice may not update with
                            those runtime values.
                        </p>
                    </div>
                </section>

                <section className={styles.variantsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / THE THEME VARIANTS</p>
                            <h2>Use color names consistently across your interface.</h2>
                        </div>
                        <p>
                            Theme names connect color to a design role. The actual hues can be
                            customized, so verify the colors your project ships rather than relying
                            only on the default palette.
                        </p>
                    </div>
                    <div className={styles.variantGrid}>
                        {variants.map((variant) => (
                            <article
                                className={`${styles.variantCard} ${styles[variant.slug]}`}
                                key={variant.slug}
                            >
                                <span className={styles.variantName}>
                                    {variant.name.toUpperCase()}
                                </span>
                                <b>{variant.meaning}</b>
                                <code>text-bg-{variant.slug}</code>
                                <span className={styles.contrastLine}>
                                    Foreground + background pair
                                </span>
                            </article>
                        ))}
                    </div>
                    <div className={styles.variantTip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            The helper names describe Bootstrap theme roles. For example, danger
                            typically signals an error or destructive action. Use the words and
                            control behavior to make that meaning clear too.
                        </p>
                    </div>
                </section>

                <section className={styles.componentsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / WITH COMPONENTS</p>
                            <h2>Use the same pair on badges and cards.</h2>
                        </div>
                        <p>
                            Text-bg helpers work on many elements. Badges are compact status labels.
                            Cards can use the color pair for a themed surface, but check that long
                            body copy remains comfortable to read.
                        </p>
                    </div>
                    <div className={styles.componentGrid}>
                        <article>
                            <div className={styles.componentHeader}>
                                <FiTag aria-hidden="true" />
                                <span>
                                    <b>BADGE</b>
                                    <small>Compact status or category</small>
                                </span>
                            </div>
                            <div className={styles.badgeRow}>
                                <span className={`${styles.demoBadge} ${styles.badgePrimary}`}>
                                    Primary
                                </span>
                                <span className={`${styles.demoBadge} ${styles.badgeInfo}`}>
                                    Information
                                </span>
                                <span className={`${styles.demoBadge} ${styles.badgeSuccess}`}>
                                    Saved
                                </span>
                            </div>
                            <code>badge text-bg-success</code>
                        </article>
                        <article>
                            <div className={styles.componentHeader}>
                                <FiLayers aria-hidden="true" />
                                <span>
                                    <b>CARD</b>
                                    <small>Themed content surface</small>
                                </span>
                            </div>
                            <div className={`${styles.demoThemedCard} ${styles.primary}`}>
                                <b>Release ready</b>
                                <p>The deployment passed checks and is ready for review.</p>
                            </div>
                            <code>card text-bg-primary</code>
                        </article>
                    </div>
                    <CodeBlock label="A text-bg helper can replace separate text and background utilities">
                        {[
                            '<span class="badge text-bg-success">Saved</span>',
                            "",
                            '<div class="card text-bg-primary">',
                            '  <div class="card-header">Release ready</div>',
                            '  <div class="card-body">',
                            '    <p class="card-text">The build passed checks.</p>',
                            "  </div>",
                            "</div>",
                        ].join("\n")}
                    </CodeBlock>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / ACCESSIBILITY</p>
                            <h2>Color can support meaning, but it cannot carry meaning alone.</h2>
                        </div>
                        <p>
                            A color pair helps text contrast with its background. It does not tell a
                            person what the color means unless the content or another cue makes that
                            clear.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Write a clear status word</b>
                                    <small>
                                        Say Saved, Warning, or Failed instead of showing only a
                                        colored dot.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Check the real contrast</b>
                                    <small>
                                        Review the final foreground and background after theme
                                        customization.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Do not rely on hue alone</b>
                                    <small>
                                        Pair color with readable text, icons, or another visible
                                        cue.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Test different display conditions</b>
                                    <small>
                                        Zoom the page and verify the message remains legible.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Use a suitable semantic element</b>
                                    <small>
                                        A badge is a label, while an alert is better for important
                                        feedback.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <aside className={styles.accessNote}>
                            <FiShield aria-hidden="true" />
                            <b>Readability is part of the component.</b>
                            <p>
                                A theme color may look attractive and still fail contrast after
                                customization. Check text against the actual surface that appears in
                                the browser.
                            </p>
                        </aside>
                    </div>
                    <div className={styles.meaningExamples}>
                        <span className={`${styles.meaningExample} ${styles.success}`}>
                            <FiCheck aria-hidden="true" />
                            <b>Saved</b>
                            <small>Green plus text</small>
                        </span>
                        <span className={`${styles.meaningExample} ${styles.warning}`}>
                            <FiInfo aria-hidden="true" />
                            <b>Review needed</b>
                            <small>Amber plus text</small>
                        </span>
                        <span className={`${styles.meaningExample} ${styles.danger}`}>
                            <FiX aria-hidden="true" />
                            <b>Could not save</b>
                            <small>Red plus text</small>
                        </span>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Choose a pair and explain its meaning.</h2>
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
                            <FiTag aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Show a clear save status on a project card.</h2>
                        <p>
                            Add a success badge to a project card. Use a text-bg helper, state what
                            happened in words, and make the badge readable against its surface.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE ANSWER</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <ol>
                            <li>Add a badge element within the project card.</li>
                            <li>
                                Use class=&quot;badge text-bg-success&quot; for the Bootstrap color
                                pair.
                            </li>
                            <li>
                                Write a clear label such as Saved or Published inside the badge.
                            </li>
                            <li>
                                Check that the success text and background have enough contrast in
                                the built theme.
                            </li>
                            <li>
                                If a custom CSS variable changes the theme green, check the
                                resulting foreground color again.
                            </li>
                            <li>
                                For an important error, use an alert or visible error message
                                instead of a status badge alone.
                            </li>
                        </ol>
                        <p>
                            The class provides a color pair. The label explains what the status
                            means.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Choose a pair, then check what it communicates.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> text-bg-* combines a background utility
                            with a contrasting text color.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Use theme variants such as primary,
                            success, warning, info, light, and dark.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Apply pairs to elements such as badges
                            and cards.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Bootstrap's contrast choice is generated
                            with Sass, so recheck CSS-variable theme changes.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Communicate status with words and check
                            the final contrast.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Helper topic navigation">
                    <NavLink to="/helpers/clearfix">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowLeft aria-hidden="true" /> Clearfix
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/helpers/colored-links">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Colored links <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default ColorBackgroundPage;
