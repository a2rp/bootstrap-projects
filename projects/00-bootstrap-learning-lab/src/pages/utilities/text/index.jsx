import { useState } from "react";
import {
    FiAlignCenter,
    FiAlignLeft,
    FiAlignRight,
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiInfo,
    FiSliders,
    FiType,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const fontSizes = ["1", "2", "3", "4", "5", "6"];
const sizeValues = ["2.5rem", "2rem", "1.75rem", "1.5rem", "1.25rem", "1rem"];
const weights = ["normal", "medium", "semibold", "bold"];
const weightValues = { normal: 400, medium: 500, semibold: 600, bold: 700 };
const lineHeights = ["1", "sm", "base", "lg"];
const lineHeightValues = { 1: 1, sm: 1.25, base: 1.5, lg: 2 };
const transformValues = ["none", "uppercase", "lowercase", "capitalize"];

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

const TextPage = () => {
    const [alignment, setAlignment] = useState("start");
    const [transform, setTransform] = useState("none");
    const [fontSize, setFontSize] = useState("3");
    const [weight, setWeight] = useState("semibold");
    const [lineHeight, setLineHeight] = useState("base");
    const [wrapping, setWrapping] = useState("wrap");
    const utilityClass = [
        `text-${alignment}`,
        transform === "none" ? "" : `text-${transform}`,
        `fs-${fontSize}`,
        `fw-${weight}`,
        `lh-${lineHeight}`,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/utilities">Utilities</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Text</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiType aria-hidden="true" /> UTILITIES / TEXT
                        </p>
                        <h1>Give every line a clear voice.</h1>
                        <p className={styles.heroText}>
                            Use Bootstrap text utilities to align, transform, size, wrap, and
                            decorate text. Practice with font weight, line height, responsive
                            alignment, and readable overflow behavior.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#text-playground">
                                Try the text controls <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/utilities/text/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official Bootstrap guide <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Typographic specimen showing different text styles"
                    >
                        <div className={styles.visualTop}>
                            <span>
                                <i /> TYPE / EMPHASIS / RHYTHM
                            </span>
                            <FiType aria-hidden="true" />
                        </div>
                        <div className={styles.heroStage}>
                            <div className={styles.specimen}>
                                <small>UTILITY SPECIMEN / 01</small>
                                <b>
                                    Clear words.
                                    <br />
                                    Better interfaces.
                                </b>
                                <span>
                                    <i></i>
                                    <i></i>
                                    <i></i>
                                </span>
                            </div>
                            <div className={styles.specimenTags}>
                                <code>fs-2</code>
                                <code>fw-semibold</code>
                                <code>lh-sm</code>
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>TEXT SHOULD STAY READABLE</span>
                            <b>content first</b>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Style the words without changing their meaning.</h2>
                    </div>
                    <p className={styles.introText}>
                        Text utilities apply small, focused CSS changes. They can align a label,
                        emphasize a short phrase, help a long token wrap, or make a code sample
                        monospace. Choose a semantic HTML element first, then add utilities for
                        visual adjustments.
                    </p>
                </section>

                <section className={styles.playgroundSection} id="text-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INTERACTIVE TYPE PLAYGROUND</p>
                            <h2>Adjust the same sentence in a few ways.</h2>
                        </div>
                        <p>
                            Each control changes a different text property. The class list
                            underneath reflects the selected options.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controls}>
                            <div className={styles.controlHeading}>
                                <FiSliders aria-hidden="true" />
                                <b>Type controls</b>
                                <span>LIVE</span>
                            </div>
                            <label className={styles.selectControl}>
                                <span>Alignment</span>
                                <select
                                    value={alignment}
                                    onChange={(event) => setAlignment(event.target.value)}
                                >
                                    <option value="start">Start</option>
                                    <option value="center">Center</option>
                                    <option value="end">End</option>
                                </select>
                            </label>
                            <label className={styles.selectControl}>
                                <span>Transform</span>
                                <select
                                    value={transform}
                                    onChange={(event) => setTransform(event.target.value)}
                                >
                                    {transformValues.map((value) => (
                                        <option value={value} key={value}>
                                            {value === "none" ? "Keep original case" : value}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <label className={styles.selectControl}>
                                <span>Font size</span>
                                <select
                                    value={fontSize}
                                    onChange={(event) => setFontSize(event.target.value)}
                                >
                                    {fontSizes.map((value, index) => (
                                        <option value={value} key={value}>
                                            fs-{value} / {sizeValues[index]}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <label className={styles.selectControl}>
                                <span>Font weight</span>
                                <select
                                    value={weight}
                                    onChange={(event) => setWeight(event.target.value)}
                                >
                                    {weights.map((value) => (
                                        <option value={value} key={value}>
                                            {value}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <label className={styles.selectControl}>
                                <span>Line height</span>
                                <select
                                    value={lineHeight}
                                    onChange={(event) => setLineHeight(event.target.value)}
                                >
                                    {lineHeights.map((value) => (
                                        <option value={value} key={value}>
                                            lh-{value}
                                        </option>
                                    ))}
                                </select>
                            </label>
                        </div>
                        <div className={styles.previewColumn}>
                            <div className={styles.previewHeader}>
                                <span>LIVE TEXT SAMPLE</span>
                                <span>CSS PROPERTIES UPDATED</span>
                            </div>
                            <div className={styles.previewSurface}>
                                <p
                                    className={styles.liveSample}
                                    style={{
                                        textAlign: alignment,
                                        textTransform: transform === "none" ? "none" : transform,
                                        fontSize: sizeValues[Number(fontSize) - 1],
                                        fontWeight: weightValues[weight],
                                        lineHeight: lineHeightValues[lineHeight],
                                    }}
                                >
                                    Good text helps people understand what to do next. Keep each
                                    sentence direct, clear, and easy to scan.
                                </p>
                                <div className={styles.classReadout}>
                                    <span>UTILITY CLASSES</span>
                                    <code>{utilityClass}</code>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.alignmentSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / TEXT ALIGNMENT</p>
                            <h2>Align text to support the reading order.</h2>
                        </div>
                        <p>
                            Start, center, and end alignment are available. Responsive classes let
                            text change alignment at a breakpoint. Bootstrap does not provide a
                            justified-text utility.
                        </p>
                    </div>
                    <div className={styles.alignmentGrid}>
                        <article>
                            <div className={styles.alignmentLabel}>
                                <FiAlignLeft aria-hidden="true" />
                                <code>text-start</code>
                            </div>
                            <p className={styles.alignStart}>
                                A heading and paragraph that begin at the same edge are easy to
                                follow.
                            </p>
                        </article>
                        <article>
                            <div className={styles.alignmentLabel}>
                                <FiAlignCenter aria-hidden="true" />
                                <code>text-center</code>
                            </div>
                            <p className={styles.alignCenter}>
                                A short announcement can sit comfortably in the center.
                            </p>
                        </article>
                        <article>
                            <div className={styles.alignmentLabel}>
                                <FiAlignRight aria-hidden="true" />
                                <code>text-end</code>
                            </div>
                            <p className={styles.alignEnd}>
                                A compact date or total can align to the far edge.
                            </p>
                        </article>
                    </div>
                    <div className={styles.responsiveAlignment}>
                        <div>
                            <small>SMALL SCREEN</small>
                            <p className={styles.responsiveStart}>Text starts aligned here.</p>
                        </div>
                        <div>
                            <small>MEDIUM AND UP</small>
                            <p className={styles.responsiveEnd}>
                                The same text can move to the end.
                            </p>
                        </div>
                        <code>text-start text-md-end</code>
                    </div>
                </section>

                <section className={styles.wrapSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / WRAPPING AND WORD BREAK</p>
                            <h2>Choose whether a line wraps, then protect long words.</h2>
                        </div>
                        <p>
                            Normal wrapping lets text continue on the next line. No-wrap keeps it on
                            one line and can overflow. Text-break helps a long unbroken string wrap
                            inside a narrow layout.
                        </p>
                    </div>
                    <div className={styles.wrapLayout}>
                        <div className={styles.wrapControls}>
                            <label className={styles.selectControl}>
                                <span>Wrapping example</span>
                                <select
                                    value={wrapping}
                                    onChange={(event) => setWrapping(event.target.value)}
                                >
                                    <option value="wrap">text-wrap</option>
                                    <option value="nowrap">text-nowrap</option>
                                    <option value="break">text-break</option>
                                </select>
                            </label>
                            <div className={styles.utilityReadout}>
                                <span>CLASS</span>
                                <code>
                                    {wrapping === "break" ? "text-break" : `text-${wrapping}`}
                                </code>
                            </div>
                            <p>
                                <FiInfo aria-hidden="true" /> No-wrap can create horizontal
                                overflow. Use it only when a one-line label is appropriate and the
                                layout can handle it.
                            </p>
                        </div>
                        <div className={styles.wrapPreview}>
                            <div className={styles.wrapHeader}>
                                <span>NARROW CONTAINER</span>
                                <span>8 REM WIDE</span>
                            </div>
                            <div className={styles.wrapBox}>
                                <p
                                    className={
                                        wrapping === "nowrap"
                                            ? styles.noWrapText
                                            : wrapping === "break"
                                              ? styles.breakText
                                              : styles.wrapText
                                    }
                                >
                                    {wrapping === "break"
                                        ? "ExtraordinarilyLongIdentifierWithoutSpaces"
                                        : "This is a deliberately long label that demonstrates how text behaves."}
                                </p>
                            </div>
                            <small>
                                {wrapping === "break"
                                    ? "The long identifier breaks instead of expanding the container."
                                    : wrapping === "nowrap"
                                      ? "The line stays on one row and may extend beyond the box."
                                      : "The text continues onto additional lines."}
                            </small>
                        </div>
                    </div>
                    <CodeBlock label="WRAP WHEN NEEDED">
                        {
                            '<p class="text-wrap">\n  This sentence can continue on the next line.\n</p>\n\n<p class="text-break">\n  ALongIdentifierCanBreakInsideItsContainer\n</p>'
                        }
                    </CodeBlock>
                </section>

                <section className={styles.transformSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / TEXT TRANSFORM</p>
                            <h2>Change presentation while preserving source text.</h2>
                        </div>
                        <p>
                            Lowercase, uppercase, and capitalize apply visual text transformation.
                            They do not rewrite the original content in your markup or data.
                        </p>
                    </div>
                    <div className={styles.transformGrid}>
                        <article>
                            <code>text-lowercase</code>
                            <p className={styles.lowercase}>A Clear Interface</p>
                            <small>Displays letters in lowercase.</small>
                        </article>
                        <article>
                            <code>text-uppercase</code>
                            <p className={styles.uppercase}>A Clear Interface</p>
                            <small>Displays letters in uppercase.</small>
                        </article>
                        <article>
                            <code>text-capitalize</code>
                            <p className={styles.capitalize}>a clear interface</p>
                            <small>Capitalizes the first letter of each word.</small>
                        </article>
                    </div>
                    <p className={styles.note}>
                        <FiInfo aria-hidden="true" /> <code>text-capitalize</code> does not fix the
                        remaining letters in a word. Write proper names and acronyms correctly in
                        the source.
                    </p>
                </section>

                <section className={styles.sizeSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / FONT SIZE</p>
                            <h2>Use a size utility when the semantic element is right.</h2>
                        </div>
                        <p>
                            <code>fs-1</code> is the largest of the six default sizes and{" "}
                            <code>fs-6</code> is the smallest. These classes change font size; they
                            do not add heading semantics.
                        </p>
                    </div>
                    <div className={styles.sizeRows}>
                        {sizeValues.map((value, index) => (
                            <div className={styles.sizeRow} key={value}>
                                <code>fs-{index + 1}</code>
                                <span style={{ fontSize: value }}>Readable type sample</span>
                                <small>{value}</small>
                            </div>
                        ))}
                    </div>
                    <div className={styles.semanticCallout}>
                        <b>Semantic reminder</b>
                        <p>
                            Use <code>&lt;h1&gt;</code> for a page's main heading because of its
                            meaning and document structure. Use <code>fs-*</code> when the element's
                            role is already correct but its visual size needs adjusting.
                        </p>
                    </div>
                </section>

                <section className={styles.weightSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>06 / WEIGHT AND ITALICS</p>
                            <h2>Use emphasis sparingly and consistently.</h2>
                        </div>
                        <p>
                            Font weight utilities range from light to bold. Italics have their own{" "}
                            <code>fst-*</code> classes. The rendered font may not include every
                            numeric weight.
                        </p>
                    </div>
                    <div className={styles.weightGrid}>
                        <div>
                            <code>fw-light</code>
                            <p style={{ fontWeight: 300 }}>Light weight for supporting labels</p>
                        </div>
                        <div>
                            <code>fw-normal</code>
                            <p style={{ fontWeight: 400 }}>Normal weight for body text</p>
                        </div>
                        <div>
                            <code>fw-medium</code>
                            <p style={{ fontWeight: 500 }}>Medium weight for subtle emphasis</p>
                        </div>
                        <div>
                            <code>fw-semibold</code>
                            <p style={{ fontWeight: 600 }}>Semibold for short labels</p>
                        </div>
                        <div>
                            <code>fw-bold</code>
                            <p style={{ fontWeight: 700 }}>Bold for strong emphasis</p>
                        </div>
                        <div>
                            <code>fst-italic</code>
                            <p style={{ fontStyle: "italic" }}>Italic for a brief note or phrase</p>
                        </div>
                    </div>
                    <CodeBlock label="WEIGHT AND STYLE">
                        {
                            '<p class="fw-semibold">Important status</p>\n<p class="fst-italic">A brief note in italics.</p>\n<p class="fw-normal fst-normal">Reset both properties.</p>'
                        }
                    </CodeBlock>
                </section>

                <section className={styles.lineSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>07 / LINE HEIGHT</p>
                            <h2>Give paragraphs room to read.</h2>
                        </div>
                        <p>
                            Line height controls vertical space between lines. A compact heading can
                            use a smaller value; long body copy usually needs enough leading to keep
                            lines distinct.
                        </p>
                    </div>
                    <div className={styles.lineGrid}>
                        <article>
                            <code>lh-1</code>
                            <p style={{ lineHeight: 1 }}>
                                Spacing between lines is very tight. It may work for a short display
                                heading, but long paragraphs become harder to follow when the lines
                                feel crowded.
                            </p>
                        </article>
                        <article>
                            <code>lh-sm</code>
                            <p style={{ lineHeight: 1.25 }}>
                                This compact line height can make a short title feel more connected.
                                Test it with the actual font and responsive size before using it on
                                many lines.
                            </p>
                        </article>
                        <article>
                            <code>lh-base</code>
                            <p style={{ lineHeight: 1.5 }}>
                                This paragraph uses the base line height. It gives ordinary body
                                copy a comfortable rhythm while keeping the block reasonably
                                compact.
                            </p>
                        </article>
                        <article>
                            <code>lh-lg</code>
                            <p style={{ lineHeight: 2 }}>
                                This larger line height creates additional breathing space. It can
                                help a short block feel calm, but too much space can make related
                                lines feel disconnected.
                            </p>
                        </article>
                    </div>
                </section>

                <section className={styles.extrasSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>08 / MONOSPACE, COLOR, DECORATION</p>
                            <h2>Small details can make content easier to scan.</h2>
                        </div>
                        <p>
                            Use a monospace face for code, inherit a parent's text color where
                            appropriate, and apply decoration utilities to communicate a visible
                            text treatment.
                        </p>
                    </div>
                    <div className={styles.extrasGrid}>
                        <article>
                            <span>MONOSPACE</span>
                            <code>font-monospace</code>
                            <p className={styles.monospace}>npm run build</p>
                            <small>Useful for inline commands and code-like values.</small>
                        </article>
                        <article>
                            <span>RESET COLOR</span>
                            <code>text-reset</code>
                            <p className={styles.resetColor}>
                                A link can inherit the surrounding text color:{" "}
                                <a href="#text-playground">learn more</a>.
                            </p>
                            <small>Use when the link color should match its parent.</small>
                        </article>
                        <article>
                            <span>DECORATION</span>
                            <code>text-decoration-*</code>
                            <p className={styles.decorated}>
                                Underline a phrase or strike through an old value.
                            </p>
                            <small>Don't remove link cues without another clear affordance.</small>
                        </article>
                    </div>
                    <CodeBlock label="DECORATION OPTIONS">
                        {
                            '<p class="text-decoration-underline">Underlined text</p>\n<p class="text-decoration-line-through">Old price</p>\n<a class="text-decoration-none" href="/details">Details</a>'
                        }
                    </CodeBlock>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.practiceHeading}>
                        <div>
                            <p className={styles.eyebrow}>09 / PRACTICE</p>
                            <h2>Exercises with answers.</h2>
                        </div>
                        <p>Try to name the class before opening each answer.</p>
                    </div>
                    <div className={styles.exerciseList}>
                        <details>
                            <summary>
                                <span>01</span>
                                <b>How do you center text at every viewport size?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> Use <code>text-center</code>. For
                                responsive alignment, add a breakpoint class such as{" "}
                                <code>text-md-center</code>.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>02</span>
                                <b>Which class changes a sentence to uppercase?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> <code>text-uppercase</code>. It changes the
                                visual text transform, not the source string.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>03</span>
                                <b>
                                    What is the difference between <code>fs-2</code> and{" "}
                                    <code>h2</code>?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> <code>fs-2</code> only sets font size. The{" "}
                                <code>h2</code> class applies heading-like presentation, but neither
                                one adds the semantic meaning of an actual <code>&lt;h2&gt;</code>{" "}
                                element.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>04</span>
                                <b>
                                    Which utility helps a long unbroken identifier fit in its
                                    container?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> <code>text-break</code>. It allows long
                                strings to break so they don't force the layout wider.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>05</span>
                                <b>Which class gives a line height of 2 by default?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> <code>lh-lg</code>. The default large
                                line-height value is 2.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>06</span>
                                <b>How can a link inherit the color of its parent?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> Add <code>text-reset</code> to the link.
                                Keep another visual cue, such as underline or surrounding context,
                                so it remains identifiable as a link.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>07</span>
                                <b>
                                    Does <code>text-capitalize</code> correct an all-lowercase
                                    acronym?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> No. It changes the first letter of each
                                word only. Store the acronym in the correct case in your content.
                            </p>
                        </details>
                    </div>
                </section>

                <section className={styles.challengeSection}>
                    <div className={styles.challengeIntro}>
                        <p className={styles.eyebrow}>10 / MINI CHALLENGE</p>
                        <h2>Create a clear status message.</h2>
                        <p>
                            Build a status block with a semantic heading, readable supporting
                            paragraph, and a compact code value. Keep the body copy left aligned and
                            let it wrap.
                        </p>
                        <div className={styles.challengePreview}>
                            <small>DEPLOY STATUS</small>
                            <b>Build completed</b>
                            <p>The application is ready for review.</p>
                            <code>build-2048</code>
                        </div>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <CodeBlock label="SOLUTION">
                            {
                                '<section class="text-start p-3">\n  <h2 class="fs-4 fw-semibold lh-sm">\n    Build completed\n  </h2>\n  <p class="fw-normal lh-base text-wrap">\n    The application is ready for review.\n  </p>\n  <code class="font-monospace">build-2048</code>\n</section>'
                            }
                        </CodeBlock>
                        <p>
                            <FiCheck aria-hidden="true" /> The heading keeps its semantic role,
                            while the utility classes tune its size and visual weight.
                        </p>
                    </div>
                </section>

                <section className={styles.accessSection}>
                    <div className={styles.accessHeading}>
                        <FiInfo aria-hidden="true" />
                        <div>
                            <p className={styles.eyebrow}>READABILITY CHECK</p>
                            <h2>Make visual emphasis serve meaning.</h2>
                        </div>
                    </div>
                    <div className={styles.accessGrid}>
                        <p>
                            Text styling should help people find and understand information. Avoid
                            using alignment or capitalization as the only signal for meaning. Keep
                            body text legible, maintain heading order, and make links look
                            interactive.
                        </p>
                        <ul>
                            <li>
                                <FiCheck aria-hidden="true" /> Keep the HTML element semantic even
                                when the style changes.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Use readable line height for long
                                paragraphs.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Don't use all caps for long passages.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Preserve a clear visual cue for
                                links.
                            </li>
                        </ul>
                    </div>
                </section>

                <section className={styles.recapSection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Choose a utility for one clear typographic job.</h2>
                    </div>
                    <div className={styles.recapGrid}>
                        <span>
                            <b>text-*</b>
                            <small>alignment or transform</small>
                        </span>
                        <span>
                            <b>fs-*</b>
                            <small>font size only</small>
                        </span>
                        <span>
                            <b>fw-* / fst-*</b>
                            <small>weight and style</small>
                        </span>
                        <span>
                            <b>lh-*</b>
                            <small>line height</small>
                        </span>
                        <span>
                            <b>text-break</b>
                            <small>long word wrapping</small>
                        </span>
                    </div>
                </section>

                <nav className={styles.topicNavigation} aria-label="Utilities topic navigation">
                    <NavLink to="/utilities/spacing">
                        <FiArrowLeft aria-hidden="true" />
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>Spacing</b>
                        </span>
                    </NavLink>
                    <NavLink to="/utilities/vertical-alignment">
                        <span>
                            <small>NEXT TOPIC</small>
                            <b>Vertical alignment</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default TextPage;
