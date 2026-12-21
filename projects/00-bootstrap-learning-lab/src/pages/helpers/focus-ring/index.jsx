import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiEye,
    FiInfo,
    FiLayers,
    FiMousePointer,
    FiShield,
    FiSliders,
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

const ringOptions = [
    { name: "Primary", token: "primary", color: "#0d6efd", soft: "rgba(13, 110, 253, 0.25)" },
    { name: "Success", token: "success", color: "#198754", soft: "rgba(25, 135, 84, 0.28)" },
    { name: "Warning", token: "warning", color: "#a96a00", soft: "rgba(169, 106, 0, 0.28)" },
    { name: "Danger", token: "danger", color: "#dc3545", soft: "rgba(220, 53, 69, 0.27)" },
    { name: "Info", token: "info", color: "#087990", soft: "rgba(8, 121, 144, 0.28)" },
];

const exampleCode = [
    '<button class="btn btn-outline-primary focus-ring" type="button">',
    "  Save changes",
    "</button>",
    "",
    '<a class="focus-ring" href="/account">Open account</a>',
].join("\n");

const customCode = [
    '<button class="btn btn-outline-success focus-ring custom-focus" type="button">',
    "  Confirm order",
    "</button>",
    "",
    "<style>",
    "  .custom-focus {",
    "    --bs-focus-ring-color: rgba(var(--bs-success-rgb), .25);",
    "    --bs-focus-ring-width: .3rem;",
    "  }",
    "</style>",
].join("\n");

const exercises = [
    {
        question: "What problem does a focus ring solve?",
        answer: "It visibly identifies the control that currently has keyboard focus. Without that signal, someone navigating with Tab can lose track of where they are on the page.",
    },
    {
        question: "Which CSS variables can customize Bootstrap's focus ring?",
        answer: "The main variables are --bs-focus-ring-width, --bs-focus-ring-opacity, and --bs-focus-ring-color. The focus ring helper uses them to build its box shadow.",
    },
    {
        question: "Can you remove an outline if the design looks cleaner without it?",
        answer: "Do not remove the only visible focus indicator. If you replace an outline, provide another clear and sufficiently contrasted indicator for keyboard users.",
    },
    {
        question: "Why does the demo use buttons for the color choices?",
        answer: "Each choice performs an action by changing the preview, so a button gives it the correct built-in keyboard behavior and accessible role.",
    },
    {
        question: "Should focus styles appear only on hover?",
        answer: "No. Hover is a pointer state. Keyboard users need an obvious focus state when they navigate with a keyboard, and touch users may not have hover at all.",
    },
    {
        question: "What should you check when choosing a focus-ring color?",
        answer: "Check the ring against the component and its surrounding surface in every theme. It must remain easy to see and should not be the only way the control communicates its purpose.",
    },
    {
        question: "What is the difference between :focus and :focus-visible?",
        answer: ":focus matches any focused element. :focus-visible lets the browser show a focus indicator when it is useful, commonly during keyboard navigation. Bootstrap's focus-ring helper is based on :focus; a custom design can choose :focus-visible.",
    },
    {
        question: "Why should a focused element not be hidden under a fixed header?",
        answer: "The focus indicator and control need to remain visible. Use scroll-margin on sections or suitable page layout so keyboard navigation does not place the focused target behind sticky content.",
    },
];

const FocusRingPage = () => {
    const [selectedRing, setSelectedRing] = useState("primary");
    const [ringWidth, setRingWidth] = useState(4);
    const [showDarkSurface, setShowDarkSurface] = useState(false);
    const activeRing = ringOptions.find((option) => option.token === selectedRing);
    const previewStyle = {
        "--demo-ring-color": activeRing.soft,
        "--demo-ring-width": `${ringWidth}px`,
    };

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/helpers">Helpers</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Focus ring</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> HELPERS / FOCUS RING
                        </p>
                        <h1>Make keyboard focus impossible to miss.</h1>
                        <p className={styles.heroText}>
                            A focus ring is a visible signal that tells people which button, link,
                            or field is ready for keyboard input. Bootstrap's{" "}
                            <code>focus-ring</code> helper gives you a quick, theme-aware way to
                            style that signal.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#focus-playground">
                                Try the playground <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/helpers/focus-ring/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official Bootstrap guide <FiEye aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Illustration of a keyboard-focused button"
                    >
                        <div className={styles.visualTop}>
                            <span>
                                <i /> KEYBOARD READY
                            </span>
                            <FiShield aria-hidden="true" />
                        </div>
                        <button className={styles.heroDemoButton} type="button">
                            Continue to lesson <FiArrowRight aria-hidden="true" />
                        </button>
                        <div className={styles.visualFoot}>
                            <span>VISIBLE FOCUS</span>
                            <b>
                                Tab <span aria-hidden="true">→</span> Shift + Tab
                            </b>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Focus is a location, not a decoration.</h2>
                    </div>
                    <p className={styles.introText}>
                        When someone presses <kbd>Tab</kbd>, the browser moves focus through
                        interactive controls. The focus indicator answers a simple but important
                        question: “Where am I?” Bootstrap's helper replaces the browser's default
                        outline with a configurable shadow ring. Keep a visible indicator even when
                        you customize its appearance.
                    </p>
                </section>

                <section className={styles.playgroundSection} id="focus-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INTERACTIVE PLAYGROUND</p>
                            <h2>Change the ring, then navigate with Tab.</h2>
                        </div>
                        <p>
                            Use the controls to change the ring tint and thickness. Then use your
                            keyboard to focus the sample controls and see the result.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controls}>
                            <div className={styles.controlHeading}>
                                <FiSliders aria-hidden="true" />
                                <b>Ring settings</b>
                                <span>LIVE</span>
                            </div>
                            <fieldset className={styles.colorPicker}>
                                <legend>Choose a color</legend>
                                <div>
                                    {ringOptions.map((option) => (
                                        <button
                                            className={
                                                selectedRing === option.token
                                                    ? styles.colorChoiceActive
                                                    : styles.colorChoice
                                            }
                                            key={option.token}
                                            type="button"
                                            onClick={() => setSelectedRing(option.token)}
                                            aria-pressed={selectedRing === option.token}
                                        >
                                            <i style={{ "--swatch-color": option.color }} />
                                            {option.name}
                                        </button>
                                    ))}
                                </div>
                            </fieldset>
                            <label className={styles.rangeControl} htmlFor="ring-width">
                                <span>
                                    <b>Ring width</b>
                                    <output>{ringWidth}px</output>
                                </span>
                                <input
                                    id="ring-width"
                                    type="range"
                                    min="2"
                                    max="8"
                                    value={ringWidth}
                                    onChange={(event) => setRingWidth(Number(event.target.value))}
                                />
                                <small>
                                    Choose a thickness that is clear without obscuring nearby
                                    content.
                                </small>
                            </label>
                            <label className={styles.toggleControl}>
                                <input
                                    type="checkbox"
                                    checked={showDarkSurface}
                                    onChange={(event) => setShowDarkSurface(event.target.checked)}
                                />
                                <span>
                                    <b>Dark surface</b>
                                    <small>Check that the ring still stands out.</small>
                                </span>
                            </label>
                            <p className={styles.keyboardHint}>
                                <FiMousePointer aria-hidden="true" /> Click a control or press{" "}
                                <kbd>Tab</kbd> to test its focus ring.
                            </p>
                        </div>
                        <div
                            className={
                                showDarkSurface
                                    ? `${styles.preview} ${styles.previewDark}`
                                    : styles.preview
                            }
                        >
                            <div className={styles.previewHeader}>
                                <span>LIVE PREVIEW</span>
                                <span className={styles.previewStatus}>
                                    <i /> {activeRing.name.toUpperCase()}
                                </span>
                            </div>
                            <div className={styles.previewBody} style={previewStyle}>
                                <p>Account security</p>
                                <h3>Protect your sign-in</h3>
                                <span className={styles.previewText}>
                                    Choose an action to continue. Use Tab to move between both
                                    controls.
                                </span>
                                <div className={styles.previewActions}>
                                    <button className={styles.ringButton} type="button">
                                        Review settings <FiArrowRight aria-hidden="true" />
                                    </button>
                                    <a
                                        className={styles.ringLink}
                                        href="#focus-playground"
                                        onClick={(event) => event.preventDefault()}
                                    >
                                        Read security tips
                                    </a>
                                </div>
                                <div className={styles.previewInput}>
                                    <label htmlFor="email-preview">Email address</label>
                                    <input
                                        id="email-preview"
                                        type="email"
                                        placeholder="you@example.com"
                                    />
                                </div>
                            </div>
                            <div className={styles.previewFooter}>
                                <FiInfo aria-hidden="true" /> Focus styles show on keyboard
                                navigation and pointer focus in this teaching demo.
                            </div>
                        </div>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            The playground is a teaching example. Its local CSS uses{" "}
                            <code>:focus-visible</code> so the ring is especially easy to inspect
                            with a keyboard. Bootstrap's <code>.focus-ring</code> helper styles the
                            focused state using <code>:focus</code>.
                        </p>
                    </div>
                </section>

                <section className={styles.conceptSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / HOW THE HELPER WORKS</p>
                            <h2>One class, with a few useful variables.</h2>
                        </div>
                        <p>
                            Apply <code>focus-ring</code> to a focusable element. Bootstrap replaces
                            the default outline with a box shadow, then CSS variables let you tune
                            its color and size.
                        </p>
                    </div>
                    <div className={styles.conceptGrid}>
                        <article className={styles.conceptCard}>
                            <span>01</span>
                            <FiLayers aria-hidden="true" />
                            <h3>Add the helper</h3>
                            <p>
                                Put <code>focus-ring</code> on a button, link, or another element
                                that can receive keyboard focus.
                            </p>
                        </article>
                        <article className={styles.conceptCard}>
                            <span>02</span>
                            <FiSliders aria-hidden="true" />
                            <h3>Customize the ring</h3>
                            <p>
                                Set the ring color, width, or opacity with Bootstrap's focus-ring
                                custom properties.
                            </p>
                        </article>
                        <article className={styles.conceptCard}>
                            <span>03</span>
                            <FiEye aria-hidden="true" />
                            <h3>Test the real surface</h3>
                            <p>
                                Check the focused state against nearby colors, in each theme and at
                                every responsive size.
                            </p>
                        </article>
                    </div>
                    <CodeBlock label="Apply the helper to interactive elements">
                        {exampleCode}
                    </CodeBlock>
                    <CodeBlock label="Override the ring variables for one component">
                        {customCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Bootstrap 5.3 includes <code>focus-ring-primary</code>,{" "}
                            <code>focus-ring-success</code>, and other color variants. Sass-based
                            projects can generate more variants. For a one-off color, overriding{" "}
                            <code>--bs-focus-ring-color</code> on a component is often the clearest
                            option.
                        </p>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / ACCESSIBILITY CHECK</p>
                            <h2>Keep the signal visible and predictable.</h2>
                        </div>
                        <p>
                            A focus indicator helps keyboard users operate the same controls
                            available to pointer users. Make it clear, consistent, and visible on
                            the actual background.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Keep focus styles on every control</b>
                                    <small>
                                        Buttons, links, fields, and custom widgets need a visible
                                        focused state.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Use a ring that contrasts with its surroundings</b>
                                    <small>
                                        Check the component fill and the surface around the
                                        component.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Preserve keyboard operation</b>
                                    <small>
                                        Use native buttons, links, and form controls wherever
                                        possible.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Test with Tab and Shift + Tab</b>
                                    <small>
                                        Confirm the focus order is logical and the current target is
                                        obvious.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Do not communicate meaning by color alone</b>
                                    <small>
                                        Focus indicates the current target; labels still explain
                                        what each action does.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <aside className={styles.accessNote}>
                            <FiShield aria-hidden="true" />
                            <b>Never trade access for a cleaner screenshot.</b>
                            <p>
                                If the default outline does not fit your design, replace it with a
                                deliberate ring that remains easy to see. Avoid removing focus
                                styles globally.
                            </p>
                        </aside>
                    </div>
                    <div className={styles.stateCompare}>
                        <div>
                            <span>REST</span>
                            <button type="button">Continue</button>
                            <small>No control is currently focused</small>
                        </div>
                        <div>
                            <span>FOCUS</span>
                            <button className={styles.compareFocused} type="button">
                                Continue
                            </button>
                            <small>Visible ring marks the target</small>
                        </div>
                        <div>
                            <span>AVOID</span>
                            <button className={styles.compareHidden} type="button">
                                Continue
                            </button>
                            <small>Focus indicator removed</small>
                        </div>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your focus-ring understanding.</h2>
                        </div>
                        <p>Answer each question first, then expand it to compare your reasoning.</p>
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
                            <FiSliders aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Make a settings form keyboard-friendly.</h2>
                        <p>
                            Create a form with a text field, a checkbox, a Save button, and a Cancel
                            link. Give every control a clear focus ring, test the order using Tab
                            and Shift + Tab, then verify the ring on both light and dark surfaces.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE SOLUTION</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <ol>
                            <li>
                                Use a real <code>label</code> connected to the text input with
                                matching <code>htmlFor</code> and <code>id</code>.
                            </li>
                            <li>
                                Use a native checkbox with a descriptive label, a{" "}
                                <code>button type="submit"</code>, and an anchor for navigation.
                            </li>
                            <li>
                                Keep Bootstrap's default focus behavior or add{" "}
                                <code>focus-ring</code> to the controls.
                            </li>
                            <li>
                                For a custom brand color, set <code>--bs-focus-ring-color</code> on
                                the component or a scoped class.
                            </li>
                            <li>
                                Tab through every control in a logical order. Confirm no focused
                                control is hidden behind a fixed element.
                            </li>
                            <li>
                                Check ring visibility on every surface and keep a visible indicator
                                even if a color theme changes.
                            </li>
                        </ol>
                        <p>
                            Do not use a positive <code>tabindex</code> to force an unusual focus
                            order. Fix the document order instead.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>A good focus ring tells people where they are.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> Add <code>focus-ring</code> to an element
                            that can receive focus.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Customize with{" "}
                            <code>--bs-focus-ring-color</code>, width, and opacity.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Keep the indicator visible and test it
                            with a keyboard.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Check contrast on every component and
                            surrounding surface.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Prefer native interactive elements and a
                            logical focus order.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Helper topic navigation">
                    <NavLink to="/helpers/colored-links">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowLeft aria-hidden="true" /> Colored links
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/helpers/icon-link">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Icon link <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default FocusRingPage;
