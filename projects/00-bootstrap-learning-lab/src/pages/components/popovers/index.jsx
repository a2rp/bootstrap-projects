import { useEffect, useRef, useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiInfo,
    FiLayers,
    FiMousePointer,
    FiMove,
    FiShield,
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
    '<button type="button" class="btn btn-primary"',
    '  data-bs-toggle="popover"',
    '  data-bs-title="Saved view"',
    '  data-bs-content="Your filters are saved for next time."',
    '  data-bs-placement="right">',
    "  What is this?",
    "</button>",
    "",
    "<script>",
    "  const triggers = document.querySelectorAll(",
    "    '[data-bs-toggle=\"popover\"]'",
    "  );",
    "  [...triggers].forEach((element) => {",
    "    new bootstrap.Popover(element);",
    "  });",
    "</script>",
].join("\n");

const optionsCode = [
    "new bootstrap.Popover(trigger, {",
    '  placement: "bottom",',
    '  trigger: "focus",',
    '  container: "body",',
    '  customClass: "help-popover",',
    '  title: "Keyboard shortcut",',
    '  content: "Press / to focus search.",',
    "});",
    "",
    "<!-- A CSS custom class can theme the popover -->",
    '<button data-bs-custom-class="help-popover"',
    '  data-bs-toggle="popover" ...>',
    "  Search help",
    "</button>",
].join("\n");

const reactCode = [
    'import { Popover } from "bootstrap";',
    "",
    "useEffect(() => {",
    "  const element = triggerRef.current;",
    "  if (!element) return;",
    "",
    "  const popover = Popover.getOrCreateInstance(element, {",
    '    trigger: "focus",',
    '    container: "body",',
    "  });",
    "",
    "  return () => popover.dispose();",
    "}, []);",
].join("\n");

const exercises = [
    {
        question: "What is a popover useful for?",
        answer: "A popover shows a small amount of contextual information next to a trigger. Examples include brief explanations, a compact summary, or a reminder about a nearby control. It should not become a hidden full menu or form.",
    },
    {
        question: "Why does a Bootstrap popover need JavaScript initialization?",
        answer: "Bootstrap popovers are opt-in. Including the CSS and data attributes is not enough; initialize each trigger with the Popover plugin or initialize a collection of matching triggers.",
    },
    {
        question: "Where does the popover title and body come from?",
        answer: "The title can come from title or data-bs-title, and the body can come from data-bs-content. They can also be supplied through JavaScript options. Empty title and content values do not display a popover.",
    },
    {
        question: "What placement values can I use?",
        answer: "Bootstrap supports top, right, bottom, and left placement names. Popper may choose a fallback placement if the requested direction does not fit the available space. In right-to-left layouts, directions are mirrored.",
    },
    {
        question: "Why should I avoid a hover-only trigger?",
        answer: "Keyboard users and many touch users cannot hover. Use a focusable interactive trigger and a click or focus trigger so the information is available without a pointer hover.",
    },
    {
        question: "How can a popover close when focus moves away?",
        answer: "Use the focus trigger. Bootstrap documents a specific anchor pattern with tabindex for dismiss-on-next-click behavior. Test the interaction across target browsers and devices.",
    },
    {
        question: "When should I use a modal instead?",
        answer: "Use a modal or another designed interactive surface when the content has controls, links, or a complex sequence. Bootstrap popovers do not manage focus order, and their content is announced as one described passage.",
    },
    {
        question: "Why set container to body?",
        answer: "A popover can be clipped or positioned awkwardly inside containers with overflow or complex stacking rules. Setting container: 'body' can avoid those rendering problems. Inside a modal, use a container within the modal so focus stays in the dialog.",
    },
];

const popoverOptions = ["top", "right", "bottom", "left"];

const PopoversPage = () => {
    const [open, setOpen] = useState(false);
    const [placement, setPlacement] = useState("top");
    const [dismissOnNextClick, setDismissOnNextClick] = useState(true);
    const triggerRef = useRef(null);
    const popoverRef = useRef(null);

    useEffect(() => {
        if (!open || !dismissOnNextClick) return undefined;

        const handleOutsideClick = (event) => {
            if (
                !popoverRef.current?.contains(event.target) &&
                !triggerRef.current?.contains(event.target)
            ) {
                setOpen(false);
            }
        };

        document.addEventListener("pointerdown", handleOutsideClick);
        return () => document.removeEventListener("pointerdown", handleOutsideClick);
    }, [dismissOnNextClick, open]);

    const togglePopover = () => setOpen((value) => !value);

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/components">Components</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Popovers</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> COMPONENTS / POPOVERS
                        </p>
                        <h1>Put a small, helpful explanation beside its trigger.</h1>
                        <p className={styles.heroText}>
                            Bootstrap popovers reveal short contextual content on demand. Learn the
                            JavaScript setup, placements, focus and dismissal behavior, safe
                            content, and when a popover is the wrong interaction for the job.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#popover-preview">
                                Try the popover demo <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/components/popovers/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Illustration of a popover providing context for a button"
                    >
                        <div className={styles.heroTop}>
                            <span>
                                <i /> FIELDNOTES / TOOLBAR
                            </span>
                            <FiMove aria-hidden="true" />
                        </div>
                        <div className={styles.heroCanvas}>
                            <div className={styles.heroPopover}>
                                <b>Quick tip</b>
                                <span>Keep your saved filters nearby.</span>
                                <i />
                            </div>
                            <div className={styles.heroTrigger}>
                                <FiInfo aria-hidden="true" /> Filter help
                            </div>
                        </div>
                        <div className={styles.heroBottom}>
                            <span>TRIGGER / SHORT CONTEXT / DISMISS</span>
                            <FiArrowRight aria-hidden="true" />
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>A compact note anchored to a control.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            A popover appears near an element when the user asks for context. It can
                            carry a short title and a little more detail than a tooltip, while still
                            keeping the surrounding page visible.
                        </p>
                        <p>
                            Bootstrap popovers require Bootstrap JavaScript and Popper positioning,
                            and they must be initialized in code. Keep their content concise and
                            text-focused. Popovers do not manage keyboard focus, so complex forms,
                            links, or actions belong in a better suited interface such as a dialog.
                        </p>
                    </div>
                    <div className={styles.anatomy}>
                        <span>
                            <b>Focusable trigger</b>
                            <small>Ask for extra context</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>Anchored note</b>
                            <small>Explain one nearby idea</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>Dismiss</b>
                            <small>Return to the task</small>
                        </span>
                    </div>
                </section>

                <section className={styles.previewSection} id="popover-preview">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>LIVE PREVIEW / CONTEXTUAL HELP</p>
                            <h2>Pick a side, then open the note.</h2>
                        </div>
                        <p>
                            This local React preview demonstrates a short, text-only popover.
                            Bootstrap markup and plugin initialization are shown below; the local
                            demo does not instantiate Bootstrap's plugin.
                        </p>
                    </div>
                    <div className={styles.demoSurface}>
                        <div className={styles.demoToolbar}>
                            <span>
                                <span className={styles.liveDot} /> FILTER SETTINGS
                            </span>
                            <span>HELP AVAILABLE</span>
                        </div>
                        <div className={styles.demoBody}>
                            <div className={styles.filterCard}>
                                <div className={styles.filterHeading}>
                                    <span>
                                        <FiLayers aria-hidden="true" /> SAVED FILTERS
                                    </span>
                                    <b>3 active</b>
                                </div>
                                <h3>Keep your results focused.</h3>
                                <p>Combine a few filters to find the guides you need.</p>
                                <div className={styles.filterTags}>
                                    <span>Beginner</span>
                                    <span>Components</span>
                                    <span>Updated this month</span>
                                </div>
                                <div className={styles.popoverControls}>
                                    <label htmlFor="placement-select">Popover placement</label>
                                    <select
                                        id="placement-select"
                                        value={placement}
                                        onChange={(event) => setPlacement(event.target.value)}
                                    >
                                        {popoverOptions.map((value) => (
                                            <option value={value} key={value}>
                                                {value}
                                            </option>
                                        ))}
                                    </select>
                                    <button
                                        type="button"
                                        className={styles.dismissToggle}
                                        aria-pressed={dismissOnNextClick}
                                        onClick={() => setDismissOnNextClick((value) => !value)}
                                    >
                                        {dismissOnNextClick
                                            ? "Outside click dismisses"
                                            : "Click trigger to close"}
                                    </button>
                                </div>
                                <div
                                    className={`${styles.triggerArea} ${styles[`placement${placement[0].toUpperCase()}${placement.slice(1)}`]}`}
                                >
                                    {open && (
                                        <div
                                            className={styles.demoPopover}
                                            ref={popoverRef}
                                            id="filter-help-popover"
                                            role="tooltip"
                                        >
                                            <div className={styles.popoverTitle}>
                                                About saved filters
                                                <button
                                                    type="button"
                                                    aria-label="Close popover"
                                                    onClick={() => setOpen(false)}
                                                >
                                                    <FiX aria-hidden="true" />
                                                </button>
                                            </div>
                                            <p>
                                                Saved filters help you return to a useful set of
                                                results. You can change them at any time.
                                            </p>
                                            <span
                                                className={styles.popoverArrow}
                                                aria-hidden="true"
                                            />{" "}
                                        </div>
                                    )}
                                    <button
                                        type="button"
                                        ref={triggerRef}
                                        className={styles.triggerButton}
                                        aria-expanded={open}
                                        aria-controls={open ? "filter-help-popover" : undefined}
                                        aria-describedby={open ? "filter-help-popover" : undefined}
                                        onClick={togglePopover}
                                    >
                                        <FiInfo aria-hidden="true" /> Filter help
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className={styles.demoFooter}>
                            <span>
                                <FiMousePointer aria-hidden="true" /> Use click or keyboard focus,
                                not hover alone.
                            </span>
                            <span>{open ? "POPOVER OPEN" : "POPOVER CLOSED"}</span>
                        </div>
                    </div>
                    <CodeBlock label="Bootstrap trigger and one-time initialization">
                        {basicCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Bootstrap popovers are opt-in. Import or load the plugin, then
                            initialize the trigger elements. The data attributes configure the
                            content and placement, but do not start the component by themselves.
                        </p>
                    </div>
                </section>

                <section className={styles.placementSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / PLACEMENT</p>
                            <h2>Let the note sit where it fits best.</h2>
                        </div>
                        <p>
                            Choose top, right, bottom, or left to express the intended direction.
                            Popper can flip to a fallback when there is not enough room, so test at
                            viewport edges and on narrow screens.
                        </p>
                    </div>
                    <div className={styles.placementGrid}>
                        <article>
                            <span className={styles.placementTop}>TOP</span>
                            <b>Top</b>
                            <p>Good when content should appear above a field or action.</p>
                            <code>data-bs-placement=&quot;top&quot;</code>
                        </article>
                        <article>
                            <span className={styles.placementRight}>RIGHT</span>
                            <b>Right</b>
                            <p>Useful when the trigger has space on its trailing side.</p>
                            <code>data-bs-placement=&quot;right&quot;</code>
                        </article>
                        <article>
                            <span className={styles.placementBottom}>BOTTOM</span>
                            <b>Bottom</b>
                            <p>Often works well for toolbar controls and inline help.</p>
                            <code>data-bs-placement=&quot;bottom&quot;</code>
                        </article>
                        <article>
                            <span className={styles.placementLeft}>LEFT</span>
                            <b>Left</b>
                            <p>Useful when the trigger is closer to the right edge.</p>
                            <code>data-bs-placement=&quot;left&quot;</code>
                        </article>
                    </div>
                    <div className={styles.usageCallout}>
                        <FiCheck aria-hidden="true" />
                        <p>
                            Bootstrap mirrors right and left placement in right-to-left layouts.
                            Keep the popover near its trigger and check that it does not cover
                            essential information.
                        </p>
                    </div>
                </section>

                <section className={styles.setupSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / INITIALIZATION</p>
                            <h2>Load the right JavaScript and initialize once.</h2>
                        </div>
                        <p>
                            The Bootstrap bundle includes Popper. If you use separate JavaScript
                            files, load Popper before Bootstrap. Then create one Popover instance
                            per trigger that needs it.
                        </p>
                    </div>
                    <div className={styles.setupGrid}>
                        <article>
                            <span>01</span>
                            <b>Include Bootstrap JavaScript</b>
                            <p>Use the bundle or include Popper and the popover plugin.</p>
                        </article>
                        <article>
                            <span>02</span>
                            <b>Find the trigger</b>
                            <p>Select elements with data-bs-toggle=&quot;popover&quot;.</p>
                        </article>
                        <article>
                            <span>03</span>
                            <b>Initialize each trigger</b>
                            <p>Create an instance once after the elements exist.</p>
                        </article>
                    </div>
                    <CodeBlock label="Customize content, trigger, placement, and container">
                        {optionsCode}
                    </CodeBlock>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Do not initialize the same element repeatedly after every React render.
                            In React, create the instance in an effect and dispose it during
                            cleanup, or build a fully controlled React popover without also letting
                            Bootstrap manage that same element.
                        </p>
                    </div>
                </section>

                <section className={styles.behaviorSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / TRIGGERS AND DISMISSAL</p>
                            <h2>Make the interaction easy to discover.</h2>
                        </div>
                        <p>
                            Click is the default trigger. Focus can help dismiss a popover when the
                            user moves to another control. Hover may supplement an interaction, but
                            should never be the only way to reach it.
                        </p>
                    </div>
                    <div className={styles.behaviorGrid}>
                        <article>
                            <span className={styles.behaviorIcon}>
                                <FiMousePointer aria-hidden="true" />
                            </span>
                            <b>Click</b>
                            <p>The default trigger for toggling a popover with a button or link.</p>
                            <code>trigger: &quot;click&quot;</code>
                        </article>
                        <article>
                            <span className={styles.behaviorIcon}>
                                <FiMove aria-hidden="true" />
                            </span>
                            <b>Focus</b>
                            <p>
                                Use keyboard-focusable triggers and test the dismissal behavior for
                                the devices you support.
                            </p>
                            <code>trigger: &quot;focus&quot;</code>
                        </article>
                        <article>
                            <span className={styles.behaviorIcon}>
                                <FiShield aria-hidden="true" />
                            </span>
                            <b>Hover plus focus</b>
                            <p>
                                Can provide immediate pointer feedback while retaining keyboard
                                access.
                            </p>
                            <code>trigger: &quot;hover focus&quot;</code>
                        </article>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            For Bootstrap's dismiss-on-next-click pattern, the documentation uses an
                            anchor with tabindex=&quot;0&quot; and a focus trigger. Test this
                            pattern across browsers; a normal button trigger is still the best
                            default for a click-to-toggle popover.
                        </p>
                    </div>
                </section>

                <section className={styles.reactSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / USING BOOTSTRAP IN REACT</p>
                            <h2>Give one system ownership of the open state.</h2>
                        </div>
                        <p>
                            Bootstrap's plugin changes the DOM and manages its own state. In a React
                            component, create it after the trigger mounts and dispose it when the
                            component unmounts.
                        </p>
                    </div>
                    <div className={styles.lifecycle}>
                        <article>
                            <span>01</span>
                            <b>Keep a trigger ref</b>
                            <p>Read the actual DOM element after render.</p>
                        </article>
                        <FiArrowRight aria-hidden="true" />
                        <article>
                            <span>02</span>
                            <b>Create the instance</b>
                            <p>Use getOrCreateInstance in an effect.</p>
                        </article>
                        <FiArrowRight aria-hidden="true" />
                        <article>
                            <span>03</span>
                            <b>Dispose on cleanup</b>
                            <p>Remove listeners and plugin state.</p>
                        </article>
                    </div>
                    <CodeBlock label="React effect with an instance cleanup">{reactCode}</CodeBlock>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Keep popover content short and non-interactive. Bootstrap popovers do
                            not manage focus order. For a form, menu, or content containing links,
                            choose an accessible dialog or menu pattern instead.
                        </p>
                    </div>
                </section>

                <section className={styles.safetySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / CONTAINERS AND CONTENT</p>
                            <h2>Keep content positioned and safe.</h2>
                        </div>
                        <p>
                            Overflow clipping, stacking contexts, or a modal can affect where the
                            popover is inserted. User-controlled content also needs safe handling.
                        </p>
                    </div>
                    <div className={styles.safetyGrid}>
                        <article>
                            <FiLayers aria-hidden="true" />
                            <b>Pick a container</b>
                            <p>
                                Set container to body if a parent clips the popover. Inside a modal,
                                append it within the modal so it remains in the dialog's focus
                                context.
                            </p>
                        </article>
                        <article>
                            <FiShield aria-hidden="true" />
                            <b>Prefer plain text</b>
                            <p>
                                Bootstrap sanitizes HTML by default. Keep user content as text and
                                avoid enabling HTML unless it is trusted and carefully reviewed.
                            </p>
                        </article>
                        <article>
                            <FiInfo aria-hidden="true" />
                            <b>Keep it concise</b>
                            <p>
                                The trigger describes the popover through aria-describedby. A long
                                block may be announced as one uninterrupted passage.
                            </p>
                        </article>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>06 / ACCESSIBILITY</p>
                            <h2>Make the trigger and message reachable.</h2>
                        </div>
                        <p>
                            Bootstrap recommends interactive, keyboard-focusable elements as
                            triggers. Popovers should add context without introducing a second,
                            confusing focus sequence.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Use a real interactive trigger</b>
                                    <small>Buttons and links already support keyboard focus.</small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Do not rely on hover</b>
                                    <small>
                                        Make the information available to keyboard and touch users.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Keep the description concise</b>
                                    <small>Avoid a long block being announced all at once.</small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Avoid interactive popover content</b>
                                    <small>
                                        Use a dialog when users need to interact with content
                                        inside.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Honor reduced motion</b>
                                    <small>
                                        Bootstrap's popover transition follows reduced-motion
                                        preferences.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <div className={styles.accessNote}>
                            <FiShield aria-hidden="true" />
                            <b>Use a dialog for a task.</b>
                            <p>
                                A popover is for compact context, not a small dialog in disguise. If
                                the user must tab through several controls, give that content a
                                component that manages focus and dismissal.
                            </p>
                        </div>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Choose the right popover setup.</h2>
                        </div>
                        <p>Think through each question, then expand it for a suggested answer.</p>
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
                            <FiLayers aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Add help for a save-filter button.</h2>
                        <p>
                            Show a short note explaining that a user can save the current search
                            settings. Use keyboard-accessible activation, a title and message, a
                            right-side placement, and a safe dismissal plan.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE ANSWER</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <ol>
                            <li>
                                Use a normal button as the trigger and give it an accessible name
                                such as Save this filter.
                            </li>
                            <li>
                                Add data-bs-toggle=&quot;popover&quot;, data-bs-title=&quot;Save
                                this filter&quot;, and a short data-bs-content description.
                            </li>
                            <li>
                                Set data-bs-placement=&quot;right&quot; and initialize the trigger
                                after it exists in the DOM.
                            </li>
                            <li>
                                Use click as the default trigger, and verify that the same button
                                works by keyboard.
                            </li>
                            <li>
                                Keep the popover text-only and short. If saving requires a name
                                field or confirmation, use a dialog or inline form instead.
                            </li>
                            <li>
                                In React, initialize in an effect and dispose the Popover instance
                                in the cleanup function.
                            </li>
                        </ol>
                        <p>
                            Test placement near the viewport edge and confirm the popover remains
                            readable at mobile widths.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Small context, one clear trigger.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> Include Popper and Bootstrap JavaScript,
                            then initialize popovers yourself.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Keep the title and body short, and choose
                            a placement that fits nearby space.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Use keyboard-accessible triggers and
                            never make hover the only trigger.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> In React, create the plugin instance
                            after render and dispose it during cleanup.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Use a dialog or menu for interactive
                            content and tasks.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Component topic navigation">
                    <NavLink to="/components/placeholders">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowLeft aria-hidden="true" /> Placeholders
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/components/progress">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Progress <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default PopoversPage;
