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
    FiSmartphone,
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

const basicCode = [
    '<button type="button" data-bs-toggle="tooltip"',
    '  data-bs-title="Copy this project link">',
    "  Copy link",
    "</button>",
    "",
    "<script>",
    "  const triggers = document.querySelectorAll(",
    "    '[data-bs-toggle=\"tooltip\"]'",
    "  )",
    "  triggers.forEach((element) => {",
    "    new bootstrap.Tooltip(element)",
    "  })",
    "</script>",
].join("\n");

const optionsCode = [
    'const helpButton = document.querySelector("#helpButton")',
    "const tooltip = new bootstrap.Tooltip(helpButton, {",
    '  placement: "right",',
    '  trigger: "hover focus",',
    '  container: "body",',
    '  title: "Open the help center"',
    "})",
    "",
    "// Later, remove the generated instance when needed",
    "tooltip.dispose()",
].join("\n");

const disabledCode = [
    '<span class="d-inline-block" tabindex="0"',
    '  data-bs-toggle="tooltip"',
    '  data-bs-title="You need editor access">',
    '  <button class="btn btn-primary" type="button" disabled>',
    "    Save changes",
    "  </button>",
    "</span>",
].join("\n");

const examples = [
    { placement: "top", label: "Top", text: "A short note above the action" },
    { placement: "right", label: "Right", text: "Helpful context on the right" },
    { placement: "bottom", label: "Bottom", text: "A compact hint below the action" },
    { placement: "left", label: "Left", text: "More context beside this control" },
];

const exercises = [
    {
        question: "What is a tooltip for?",
        answer: "A tooltip provides a brief explanation for an interface element, often when a person points to it or focuses it with a keyboard. It should add context, not carry essential instructions or replace a visible label.",
    },
    {
        question: "Does adding data-bs-toggle initialize a Bootstrap tooltip?",
        answer: "No. Bootstrap tooltips are opt-in. Initialize each trigger with bootstrap.Tooltip or use the data API through your own setup code. The bundle includes Popper, which Bootstrap uses for positioning.",
    },
    {
        question: "Why should a button still have a visible label?",
        answer: "A tooltip may not be available to touch users and may not appear until someone hovers or focuses the trigger. A visible label keeps the action understandable at all times.",
    },
    {
        question: "What is the keyboard focus behavior?",
        answer: "Make the trigger keyboard-focusable, usually by using a native button or link. Bootstrap's default trigger includes focus as well as hover, so a keyboard user can reveal the hint by tabbing to it.",
    },
    {
        question: "When should a tooltip not be used?",
        answer: "Do not use it for long explanations, required form instructions, critical errors, or actions that need confirmation. Put important information visibly near the control or use a suitable component such as an alert or popover.",
    },
    {
        question: "Why wrap a disabled button to show a tooltip?",
        answer: "A disabled button does not receive pointer or keyboard focus events. Put the tooltip trigger on a wrapper that can receive focus, and give the wrapper tabindex=0 if keyboard access is needed.",
    },
    {
        question: "What happens if the tooltip title is empty?",
        answer: "Bootstrap does not show a tooltip with an empty title. Provide a meaningful non-empty title for each initialized trigger.",
    },
    {
        question: "Why might a tooltip be clipped inside a panel?",
        answer: "An ancestor can clip overflowing content. Setting the tooltip container to body can help in complex layouts, and Bootstrap's Popper positioning configuration can be adjusted for the surrounding interface.",
    },
    {
        question: "Is custom HTML a good default for tooltip content?",
        answer: "No. Keep content plain and short whenever possible. Bootstrap's default HTML setting is off and its sanitizer limits allowed markup when HTML content is explicitly enabled.",
    },
];

const TooltipsPage = () => {
    const [placement, setPlacement] = useState("top");
    const selectedExample = examples.find((example) => example.placement === placement);

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/components">Components</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Tooltips</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> COMPONENTS / TOOLTIPS
                        </p>
                        <h1>Offer a little help right where it is needed.</h1>
                        <p className={styles.heroText}>
                            A tooltip is a short hint attached to a control. Learn to initialize
                            Bootstrap tooltips, support hover and keyboard focus, choose placements,
                            handle disabled controls, and keep important information visible.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#tooltip-playground">
                                Try the tooltip lab <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/components/tooltips/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Illustration of a button with a tooltip hint"
                    >
                        <div className={styles.visualTop}>
                            <span>
                                <i /> DESIGN SYSTEM / HELP
                            </span>
                            <FiInfo aria-hidden="true" />
                        </div>
                        <div className={styles.visualStage}>
                            <span className={styles.decorCircle} />
                            <div className={styles.visualTooltip}>
                                <span>SHORTCUT</span>
                                <b>Copy the shareable link</b>
                                <i />
                            </div>
                            <button type="button" tabIndex="-1">
                                <FiLayers aria-hidden="true" /> Share project{" "}
                                <FiArrowRight aria-hidden="true" />
                            </button>
                            <small>HOVER OR FOCUS TO REVEAL A HINT</small>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>BRIEF / CONTEXTUAL / OPTIONAL</span>
                            <FiMousePointer aria-hidden="true" />
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Make a control easier to understand, without hiding its label.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            A tooltip is a small text hint associated with an element. It can
                            explain an icon-only action or add a little context to a control that
                            already has a clear name.
                        </p>
                        <p>
                            Keep the message short and optional. Tooltips are not a good home for
                            required instructions, form errors, long help text, or a task that needs
                            a response. Important content should remain visible in the page.
                        </p>
                    </div>
                    <div className={styles.principleRow}>
                        <span>
                            <FiEye aria-hidden="true" />
                            <b>Visible label first</b>
                            <small>Name the action in the interface</small>
                        </span>
                        <span>
                            <FiArrowRight aria-hidden="true" />
                        </span>
                        <span>
                            <FiInfo aria-hidden="true" />
                            <b>Extra hint second</b>
                            <small>Show only a concise explanation</small>
                        </span>
                        <span>
                            <FiArrowRight aria-hidden="true" />
                        </span>
                        <span>
                            <FiShield aria-hidden="true" />
                            <b>Useful without it</b>
                            <small>Do not hide essential instructions</small>
                        </span>
                    </div>
                </section>

                <section className={styles.playgroundSection} id="tooltip-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>INTERACTIVE / PLACEMENT LAB</p>
                            <h2>Choose where the hint appears.</h2>
                        </div>
                        <p>
                            Hover over or keyboard-focus the button. The preview uses CSS to
                            demonstrate placement. Bootstrap's tooltip uses JavaScript and Popper
                            for positioning.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controls}>
                            <div className={styles.controlTitle}>
                                <FiMousePointer aria-hidden="true" />
                                <span>
                                    <b>PREVIEW OPTIONS</b>
                                    <small>Change the tooltip direction</small>
                                </span>
                            </div>
                            <fieldset>
                                <legend>Placement</legend>
                                <div className={styles.placementOptions}>
                                    {examples.map((example) => (
                                        <button
                                            type="button"
                                            key={example.placement}
                                            aria-pressed={placement === example.placement}
                                            className={
                                                placement === example.placement
                                                    ? styles.placementActive
                                                    : ""
                                            }
                                            onClick={() => setPlacement(example.placement)}
                                        >
                                            {example.label}
                                        </button>
                                    ))}
                                </div>
                            </fieldset>
                            <div className={styles.tip}>
                                <FiInfo aria-hidden="true" />
                                <p>
                                    Use Tab to focus the button. The hint should also appear on
                                    focus, not only on hover.
                                </p>
                            </div>
                        </div>
                        <div className={styles.previewPanel}>
                            <div className={styles.previewTop}>
                                <span>
                                    <i /> ACTION / PROJECT SHARE
                                </span>
                                <span>HINT PREVIEW</span>
                            </div>
                            <div className={`${styles.tooltipStage} ${styles[placement]}`}>
                                <div
                                    className={styles.tooltipBubble}
                                    id="share-hint"
                                    role="tooltip"
                                >
                                    {selectedExample.text}
                                    <span />
                                </div>
                                <button type="button" aria-describedby="share-hint">
                                    <FiLayers aria-hidden="true" /> Copy project link
                                </button>
                                <small>HOVER OR FOCUS THE BUTTON</small>
                            </div>
                            <div className={styles.previewBottom}>
                                <span>PLACEMENT / {placement.toUpperCase()}</span>
                                <span>
                                    <FiCheck aria-hidden="true" /> KEYBOARD FOCUS INCLUDED
                                </span>
                            </div>
                        </div>
                    </div>
                    <CodeBlock label="A Bootstrap tooltip trigger needs JavaScript initialization">
                        {basicCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            This playground uses CSS to show the interaction. Bootstrap generates
                            and positions its tooltip through the JavaScript plugin. Include the
                            Bootstrap bundle or Popper before initializing it.
                        </p>
                    </div>
                </section>

                <section className={styles.setupSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INITIALIZE</p>
                            <h2>Opt in and attach the behavior to a trigger.</h2>
                        </div>
                        <p>
                            Bootstrap does not activate tooltips automatically. Select the intended
                            elements and initialize each one after its markup is available.
                        </p>
                    </div>
                    <div className={styles.setupGrid}>
                        <article>
                            <span className={styles.setupIcon}>
                                <FiLayers aria-hidden="true" />
                            </span>
                            <b>1. Add a trigger</b>
                            <p>
                                Use data-bs-toggle=&quot;tooltip&quot; and supply a title or
                                data-bs-title.
                            </p>
                            <code>data-bs-toggle=&quot;tooltip&quot;</code>
                        </article>
                        <article>
                            <span className={styles.setupIcon}>
                                <FiCode aria-hidden="true" />
                            </span>
                            <b>2. Initialize it</b>
                            <p>
                                Create a Bootstrap Tooltip instance, often after the page or
                                component is ready.
                            </p>
                            <code>new bootstrap.Tooltip(element)</code>
                        </article>
                        <article>
                            <span className={styles.setupIcon}>
                                <FiShield aria-hidden="true" />
                            </span>
                            <b>3. Manage its lifetime</b>
                            <p>
                                Dispose an instance when its trigger is permanently removed from a
                                dynamic interface.
                            </p>
                            <code>tooltip.dispose()</code>
                        </article>
                    </div>
                    <CodeBlock label="Set options when constructing a tooltip">
                        {optionsCode}
                    </CodeBlock>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Tooltips need Popper for placement. Use bootstrap.bundle.min.js, which
                            includes Popper, or load Popper before Bootstrap JavaScript. A hidden
                            trigger or an empty title will not produce a visible tooltip.
                        </p>
                    </div>
                </section>

                <section className={styles.triggersSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / HOVER, FOCUS, AND TOUCH</p>
                            <h2>Make the hint available beyond a mouse.</h2>
                        </div>
                        <p>
                            Bootstrap's default trigger is hover and focus. A native button or link
                            naturally receives keyboard focus. Some touch environments do not have a
                            hover state, so do not put essential information only in a tooltip.
                        </p>
                    </div>
                    <div className={styles.triggerGrid}>
                        <article>
                            <span className={styles.triggerIcon}>
                                <FiMousePointer aria-hidden="true" />
                            </span>
                            <b>Pointer hover</b>
                            <p>A pointer can reveal the short hint by hovering over the trigger.</p>
                            <small>DESKTOP POINTER</small>
                        </article>
                        <article>
                            <span className={styles.triggerIcon}>
                                <FiShield aria-hidden="true" />
                            </span>
                            <b>Keyboard focus</b>
                            <p>
                                Tab to a native button or link to reveal the hint. Keep the
                                trigger's accessible name useful by itself.
                            </p>
                            <small>KEYBOARD</small>
                        </article>
                        <article>
                            <span className={styles.triggerIcon}>
                                <FiSmartphone aria-hidden="true" />
                            </span>
                            <b>Touch screens</b>
                            <p>
                                Hover may not exist. Make the control's purpose clear without
                                depending on the tooltip.
                            </p>
                            <small>TOUCH</small>
                        </article>
                    </div>
                    <div className={styles.triggerCallout}>
                        <FiCheck aria-hidden="true" />
                        <p>
                            Prefer a native button or link as the trigger. An icon-only button still
                            needs an accessible name, such as aria-label=&quot;Copy project
                            link&quot;.
                        </p>
                    </div>
                </section>

                <section className={styles.disabledSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / DISABLED CONTROLS</p>
                            <h2>A disabled button cannot receive the usual trigger events.</h2>
                        </div>
                        <p>
                            Disabled form controls are not focusable and do not receive pointer
                            events in the normal way. Put the tooltip on a wrapper that can receive
                            focus, then explain why the action is unavailable.
                        </p>
                    </div>
                    <div className={styles.disabledDemo}>
                        <div className={styles.disabledExample}>
                            <span className={styles.disabledTooltip}>
                                You need editor access
                                <span />
                            </span>
                            <button type="button" disabled>
                                <FiX aria-hidden="true" /> Save changes
                            </button>
                            <small>Unavailable until you have edit access</small>
                        </div>
                        <div className={styles.disabledExplanation}>
                            <FiInfo aria-hidden="true" />
                            <div>
                                <b>Explain the reason in visible text too.</b>
                                <p>
                                    For important availability details, add visible helper text near
                                    the disabled control. The tooltip can add context, but it should
                                    not be the only explanation.
                                </p>
                            </div>
                        </div>
                    </div>
                    <CodeBlock label="Put the trigger on a focusable wrapper">
                        {disabledCode}
                    </CodeBlock>
                </section>

                <section className={styles.contentRulesSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / CONTENT AND PLACEMENT</p>
                            <h2>Keep the hint compact, readable, and in the right place.</h2>
                        </div>
                        <p>
                            Placement is a preference, not a promise: the positioning engine may
                            adjust it to keep the tooltip inside the viewport. Check it near screen
                            edges and in complex layouts.
                        </p>
                    </div>
                    <div className={styles.contentRules}>
                        <div>
                            <span>01</span>
                            <b>Write a short sentence</b>
                            <p>Describe a control or its result in a few words.</p>
                        </div>
                        <div>
                            <span>02</span>
                            <b>Do not repeat the label</b>
                            <p>Use the hint to add meaning, not duplicate nearby text.</p>
                        </div>
                        <div>
                            <span>03</span>
                            <b>Use plain text by default</b>
                            <p>Keep HTML disabled unless there is a strong reason to enable it.</p>
                        </div>
                        <div>
                            <span>04</span>
                            <b>Watch clipping and stacking</b>
                            <p>
                                Use container options when ancestors clip overflow or create complex
                                layouts.
                            </p>
                        </div>
                    </div>
                    <div className={styles.placementCard}>
                        <div>
                            <FiLayers aria-hidden="true" />
                            <span>
                                <b>When the tooltip is clipped</b>
                                <small>
                                    Try container: &quot;body&quot; on a trigger inside an
                                    overflow-hidden panel or complex input group.
                                </small>
                            </span>
                        </div>
                        <div>
                            <FiInfo aria-hidden="true" />
                            <span>
                                <b>When the trigger is near an edge</b>
                                <small>
                                    Let Popper choose a useful fallback placement and test all
                                    viewport sizes.
                                </small>
                            </span>
                        </div>
                        <div>
                            <FiShield aria-hidden="true" />
                            <span>
                                <b>When the content is important</b>
                                <small>
                                    Move the instruction into visible page content instead of
                                    relying on a hover hint.
                                </small>
                            </span>
                        </div>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / ACCESSIBILITY AND SAFETY</p>
                            <h2>Make the control clear before the hint appears.</h2>
                        </div>
                        <p>
                            Tooltips are supplementary. Keep content available to keyboard users,
                            screen readers, and touch users, and avoid putting critical instructions
                            only in a transient visual bubble.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessList}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Use a focusable trigger</b>
                                    <small>
                                        Native buttons and links provide familiar keyboard behavior.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Name icon-only controls</b>
                                    <small>
                                        Add an accessible name even when a visual tooltip is
                                        present.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Keep essential content visible</b>
                                    <small>
                                        Errors, required instructions, and long descriptions need a
                                        stable place on the page.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Use plain text unless HTML is needed</b>
                                    <small>
                                        Bootstrap sanitizes HTML by default. Avoid putting
                                        interactive controls inside a tooltip.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Respect reduced motion</b>
                                    <small>
                                        Bootstrap's tooltip animation responds to
                                        prefers-reduced-motion.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <aside className={styles.accessNote}>
                            <FiShield aria-hidden="true" />
                            <b>A tooltip is not a label.</b>
                            <p>
                                “Copy project link” is a useful button name. “Click here” plus a
                                tooltip that explains the whole task is not.
                            </p>
                        </aside>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Decide where a hint belongs.</h2>
                        </div>
                        <p>Try each question, then open it for a suggested answer.</p>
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
                            <FiInfo aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Add a clear hint to an icon action.</h2>
                        <p>
                            Create an icon-only copy-link button. It needs a keyboard-accessible
                            tooltip, an accessible button name, a short hint, and Bootstrap
                            initialization.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE ANSWER</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <ol>
                            <li>
                                Use a native button so it can receive focus and keyboard activation.
                            </li>
                            <li>
                                Add aria-label=&quot;Copy project link&quot; to name the icon-only
                                action.
                            </li>
                            <li>
                                Add data-bs-toggle=&quot;tooltip&quot; and data-bs-title=&quot;Copy
                                a shareable link&quot;.
                            </li>
                            <li>
                                Initialize the trigger after the button is present in the DOM, using
                                the Bootstrap bundle with Popper.
                            </li>
                            <li>
                                After the copy action runs, show a separate status message such as
                                Link copied.
                            </li>
                            <li>
                                For a dynamic React component, initialize and dispose the plugin in
                                an effect or use a React tooltip library that manages element
                                lifetimes.
                            </li>
                        </ol>
                        <p>
                            The button name remains useful even if the tooltip is unavailable on a
                            touch device.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>A small hint should make a good control even clearer.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> Initialize Bootstrap tooltips yourself.
                            They need Popper for positioning.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Use short, optional content and a native
                            focusable trigger.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Keep visible labels, accessible names,
                            and critical instructions outside the tooltip.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Put a disabled control's trigger on a
                            focusable wrapper.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Test focus, touch, clipping, viewport
                            edges, and reduced-motion behavior.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Component topic navigation">
                    <NavLink to="/components/toasts">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowLeft aria-hidden="true" /> Toasts
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/helpers/clearfix">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Clearfix <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default TooltipsPage;
