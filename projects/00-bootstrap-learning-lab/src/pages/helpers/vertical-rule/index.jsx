import { useState } from "react";
import {
    FiAlignCenter,
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiColumns,
    FiInfo,
    FiLayers,
    FiMove,
    FiShield,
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

const basicCode = [
    '<div class="d-flex align-items-center gap-3">',
    "  <span>Account</span>",
    '  <div class="vr"></div>',
    "  <span>Settings</span>",
    "</div>",
].join("\n");

const fixedHeightCode = [
    '<div class="d-flex align-items-center" style="height: 8rem;">',
    '  <span class="px-3">Start</span>',
    '  <div class="vr"></div>',
    '  <span class="px-3">End</span>',
    "</div>",
].join("\n");

const stackCode = [
    '<div class="hstack gap-3">',
    '  <button class="btn btn-primary">Save</button>',
    '  <div class="vr"></div>',
    '  <button class="btn btn-outline-secondary">Cancel</button>',
    "</div>",
].join("\n");

const customCode = [
    '<div class="d-flex align-items-center gap-3">',
    "  <span>Profile</span>",
    '  <div class="vr text-primary opacity-75"></div>',
    "  <span>Notifications</span>",
    "</div>",
].join("\n");

const exercises = [
    {
        question: "What does Bootstrap's vr helper draw?",
        answer: "It creates a thin vertical divider, similar in spirit to an hr separator. The default rule is 1px wide, has a minimum height of 1em, and uses currentColor with opacity.",
    },
    {
        question: "Why is vr usually placed in a flex row?",
        answer: "A flex row places the divider between its neighboring items. The divider can stretch along the row's cross axis, so it follows the height established by the flex items or the parent.",
    },
    {
        question: "How can you make the divider taller in a row?",
        answer: "Give the flex container a deliberate height, then use an alignment setup that lets the vr stretch across that height. For a short divider, align it to the center and constrain its height with your own style.",
    },
    {
        question: "Does vr communicate a semantic section break to assistive technology?",
        answer: "No. It is a visual helper. If you need to separate sections in document meaning, use semantic structure such as headings or an hr where appropriate, rather than relying on a decorative divider.",
    },
    {
        question: "What does currentColor mean for the divider?",
        answer: "The divider uses the current text color as its background color. Text color utilities can therefore change its color, while the default opacity keeps the line visually subtle.",
    },
    {
        question: "What should you do on a narrow screen if inline content no longer fits?",
        answer: "Let the layout wrap or switch to a stacked layout and reconsider the divider. A vertical separator that works on a wide row may become confusing when its neighboring items wrap onto different lines.",
    },
];

const VerticalRulePage = () => {
    const [height, setHeight] = useState(150);
    const [opacity, setOpacity] = useState(35);
    const [showLabels, setShowLabels] = useState(true);

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/helpers">Helpers</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Vertical rule</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiColumns aria-hidden="true" /> HELPERS / VERTICAL RULE
                        </p>
                        <h1>Separate items with a quiet vertical line.</h1>
                        <p className={styles.heroText}>
                            Bootstrap's <code>vr</code> helper creates a slim vertical divider for
                            horizontal layouts. Learn how flex alignment controls its height, how it
                            gets its color, and when a visual line is not enough to express meaning.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#vertical-rule-playground">
                                Try the playground <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/helpers/vertical-rule/"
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
                                <i /> INLINE SEPARATOR
                            </span>
                            <FiAlignCenter aria-hidden="true" />
                        </div>
                        <div className={styles.heroToolbar}>
                            <span>Overview</span>
                            <span className={styles.heroRule} aria-hidden="true" />
                            <b>Activity</b>
                            <span className={styles.heroRule} aria-hidden="true" />
                            <span>Settings</span>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>ONE PIXEL WIDE</span>
                            <b>Uses current text color</b>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>A divider belongs to the row it separates.</h2>
                    </div>
                    <p className={styles.introText}>
                        The <code>vr</code> helper is designed for common horizontal layouts. In a
                        flex row it can stretch with the row's height, separating nearby controls or
                        labels. Bootstrap styles it like a compact rule: one pixel wide, at least
                        one em tall, colored with <code>currentColor</code> and softened with
                        opacity.
                    </p>
                </section>

                <section className={styles.playgroundSection} id="vertical-rule-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INTERACTIVE PLAYGROUND</p>
                            <h2>Give the row a height and watch the rule stretch.</h2>
                        </div>
                        <p>
                            Change the flex container height, tune the line opacity, and hide the
                            labels to inspect the divider on its own.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controls}>
                            <div className={styles.controlHeading}>
                                <FiMove aria-hidden="true" />
                                <b>Flex row controls</b>
                                <span>LIVE</span>
                            </div>
                            <label className={styles.rangeControl}>
                                <span>
                                    <b>Container height</b>
                                    <output>{height}px</output>
                                </span>
                                <input
                                    type="range"
                                    min="64"
                                    max="240"
                                    step="8"
                                    value={height}
                                    onChange={(event) => setHeight(Number(event.target.value))}
                                />
                                <small>
                                    The divider stretches to the flex row's cross-axis size.
                                </small>
                            </label>
                            <label className={styles.rangeControl}>
                                <span>
                                    <b>Rule opacity</b>
                                    <output>{opacity}%</output>
                                </span>
                                <input
                                    type="range"
                                    min="15"
                                    max="100"
                                    step="5"
                                    value={opacity}
                                    onChange={(event) => setOpacity(Number(event.target.value))}
                                />
                                <small>
                                    Bootstrap uses opacity to keep the currentColor line subtle.
                                </small>
                            </label>
                            <label className={styles.toggleControl}>
                                <input
                                    type="checkbox"
                                    checked={showLabels}
                                    onChange={(event) => setShowLabels(event.target.checked)}
                                />
                                <span>
                                    <b>Show neighboring items</b>
                                    <small>
                                        Compare the rule with and without surrounding content.
                                    </small>
                                </span>
                            </label>
                            <div className={styles.focusHint}>
                                <FiInfo aria-hidden="true" />
                                <p>
                                    Use a vertical divider to clarify a compact row, not to replace
                                    headings or meaningful content grouping.
                                </p>
                            </div>
                        </div>
                        <div className={styles.previewColumn}>
                            <div className={styles.previewHeader}>
                                <span>LIVE FLEX ROW</span>
                                <span>{height}px HIGH</span>
                            </div>
                            <div
                                className={styles.previewSurface}
                                style={{
                                    "--rule-height": `${height}px`,
                                    "--rule-opacity": opacity / 100,
                                }}
                            >
                                <div className={styles.previewMeta}>
                                    <span>ACCOUNT MENU</span>
                                    <FiLayers aria-hidden="true" />
                                </div>
                                <div className={styles.demoToolbar}>
                                    {showLabels && (
                                        <>
                                            <span className={styles.demoItem}>
                                                <b>Profile</b>
                                                <small>Personal details</small>
                                            </span>
                                            <div className={styles.demoRule} aria-hidden="true" />
                                            <span className={styles.demoItem}>
                                                <b>Preferences</b>
                                                <small>Display and language</small>
                                            </span>
                                        </>
                                    )}
                                    {!showLabels && (
                                        <>
                                            <span className={styles.demoItem}>First item</span>
                                            <div className={styles.demoRule} aria-hidden="true" />
                                            <span className={styles.demoItem}>Second item</span>
                                        </>
                                    )}
                                </div>
                                <div className={styles.previewFoot}>
                                    <span>HEIGHT</span>
                                    <b>{height}px</b>
                                </div>
                            </div>
                            <div className={styles.previewCaption}>
                                <FiInfo aria-hidden="true" /> This preview uses a flex row with a
                                fixed height; the rule stretches along the row.
                            </div>
                        </div>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            The helper supplies the divider's thin width, minimum height, current
                            text color, and opacity. Its surrounding layout still determines whether
                            the line has room to stretch.
                        </p>
                    </div>
                </section>

                <section className={styles.conceptSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / BASIC FLEX ROW</p>
                            <h2>Place vr between neighboring items.</h2>
                        </div>
                        <p>
                            Use a flex container, add spacing between items, and put an empty
                            element with <code>vr</code> where the visual break should appear.
                        </p>
                    </div>
                    <div className={styles.exampleGrid}>
                        <article className={styles.exampleCard}>
                            <span>BEFORE THE RULE</span>
                            <div className={styles.exampleToolbar}>
                                <b>Account</b>
                                <span>Members</span>
                                <span>Billing</span>
                            </div>
                            <small>Items share one visual run.</small>
                        </article>
                        <article className={styles.exampleCard}>
                            <span>AFTER ADDING VR</span>
                            <div className={styles.exampleToolbar}>
                                <b>Account</b>
                                <div className={styles.exampleRule} aria-hidden="true" />
                                <span>Members</span>
                                <span>Billing</span>
                            </div>
                            <small>A divider separates the first item from the rest.</small>
                        </article>
                    </div>
                    <CodeBlock label="Add a vertical rule to a flex row">{basicCode}</CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Keep neighboring controls close enough that the divider clearly belongs
                            between them. Avoid adding a rule after every item if spacing or a
                            simpler group already communicates the layout.
                        </p>
                    </div>
                </section>

                <section className={styles.heightSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / CONTROL THE HEIGHT</p>
                            <h2>Flex alignment and container size work together.</h2>
                        </div>
                        <p>
                            By default, a flex row can stretch its children across the row height.
                            You can also align items centrally, or define a taller container when
                            the design needs a longer separator.
                        </p>
                    </div>
                    <div className={styles.heightGrid}>
                        <article className={styles.heightCard}>
                            <span>CONTENT-HEIGHT ROW</span>
                            <div className={styles.shortRow}>
                                <b>Compact</b>
                                <div className={styles.exampleRule} aria-hidden="true" />
                                <b>Navigation</b>
                            </div>
                            <small>Height follows the items in the row.</small>
                        </article>
                        <article className={styles.heightCard}>
                            <span>TALLER FLEX ROW</span>
                            <div className={styles.tallRow}>
                                <b>Toolbar</b>
                                <div className={styles.exampleRule} aria-hidden="true" />
                                <b>Actions</b>
                            </div>
                            <small>
                                A fixed parent height gives the rule more room to stretch.
                            </small>
                        </article>
                    </div>
                    <CodeBlock label="Set a deliberate height on the flex container">
                        {fixedHeightCode}
                    </CodeBlock>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            A fixed height is only one option. Prefer content-driven sizing when
                            possible, and check that the line does not look detached from its
                            neighboring items.
                        </p>
                    </div>
                </section>

                <section className={styles.stackSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / WITH STACKS AND COLORS</p>
                            <h2>Use it in a horizontal stack.</h2>
                        </div>
                        <p>
                            Bootstrap's horizontal stack helper can lay out controls and spacing.
                            The vertical rule can sit between actions, and text color utilities can
                            set its currentColor.
                        </p>
                    </div>
                    <div className={styles.stackGrid}>
                        <article className={styles.stackCard}>
                            <span>HSTACK ACTIONS</span>
                            <div className={styles.buttonStack}>
                                <button type="button">Save changes</button>
                                <div className={styles.stackRule} aria-hidden="true" />
                                <button type="button">Cancel</button>
                            </div>
                            <small>A line between two related actions.</small>
                        </article>
                        <aside className={styles.colorNote}>
                            <FiLayers aria-hidden="true" />
                            <h3>Color comes from currentColor</h3>
                            <p>
                                Set a text color utility on the rule, then adjust opacity if the
                                line should be softer or stronger. Check contrast against the
                                surface.
                            </p>
                        </aside>
                    </div>
                    <CodeBlock label="Use a rule in a horizontal stack">{stackCode}</CodeBlock>
                    <CodeBlock label="Change its currentColor with a color utility">
                        {customCode}
                    </CodeBlock>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / SEMANTICS AND RESPONSIVE LAYOUT</p>
                            <h2>A visual line does not create meaning by itself.</h2>
                        </div>
                        <p>
                            The vertical rule is a decorative layout helper. Structure your content
                            so the relationship between items remains clear without depending only
                            on the line.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Use it between related inline items</b>
                                    <small>
                                        Navigation labels and compact toolbar actions are common
                                        examples.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Keep meaningful groups in the markup</b>
                                    <small>
                                        Use headings, lists, navigation landmarks, and labels where
                                        they fit.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Let the row adapt on narrow screens</b>
                                    <small>
                                        Wrap or stack items and remove the vertical divider if it no
                                        longer fits.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Check line contrast and thickness</b>
                                    <small>
                                        It should be visible enough to serve its visual purpose.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Use hr for a thematic break</b>
                                    <small>
                                        Choose semantic HTML when the content itself has a section
                                        break.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <aside className={styles.accessNote}>
                            <FiShield aria-hidden="true" />
                            <b>Keep content understandable without the decoration.</b>
                            <p>
                                Assistive technology may ignore the empty divider element. The order
                                and labels of the content should still explain the interface.
                            </p>
                        </aside>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your vertical rule decisions.</h2>
                        </div>
                        <p>
                            Think about the row, its height, and the information the separator is
                            helping organize.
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
                            <FiColumns aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Build a compact account toolbar.</h2>
                        <p>
                            Create a row with a profile label, notification count, a vertical
                            divider, and a settings action. Make it fit a wide header and a narrow
                            phone viewport.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE SOLUTION</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <ol>
                            <li>Group the controls in a flex row with a consistent gap.</li>
                            <li>
                                Insert one <code>vr</code> between the profile area and settings
                                action.
                            </li>
                            <li>
                                Allow the profile label to wrap or truncate only if its full meaning
                                remains available.
                            </li>
                            <li>
                                At a narrow breakpoint, stack or wrap the controls and hide the
                                divider if it no longer separates one horizontal row.
                            </li>
                            <li>
                                Use real buttons or links for actions and provide accessible names.
                            </li>
                            <li>
                                Check the line height, color, and alignment with mouse, keyboard,
                                and touch layouts.
                            </li>
                        </ol>
                        <p>
                            The divider is decoration; the controls and their labels carry the
                            meaning.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Place a thin rule into a row that gives it context.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> Use <code>vr</code> for a visual vertical
                            separator.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Place it in a flex row or horizontal
                            stack.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Let the row height and alignment
                            determine its stretch.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> It uses currentColor with opacity.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Use semantic structure when the content
                            needs a meaningful section break.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Helper topic navigation">
                    <NavLink to="/helpers/text-truncation">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowLeft aria-hidden="true" /> Text truncation
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/helpers/visually-hidden">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Visually hidden <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default VerticalRulePage;
