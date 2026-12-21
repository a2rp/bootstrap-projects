import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiInfo,
    FiMousePointer,
    FiShield,
    FiType,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const exercises = [
    {
        question: "Which utilities control whether a user can select text?",
        answer: "Use user-select-all to select the whole element at once, user-select-auto for the browser's default selection behavior, or user-select-none to prevent text selection.",
    },
    {
        question: "What does pe-none do?",
        answer: "It sets pointer-events: none. Pointer input such as a mouse, stylus, or touch does not target the element. It does not by itself remove keyboard focus or keyboard activation.",
    },
    {
        question: "How can a child receive pointer events inside a pe-none parent?",
        answer: "Add pe-auto to the child. The child can then receive pointer events even though its parent has pe-none. Test how this affects nested content and interaction behavior.",
    },
    {
        question: "Is pe-none a safe way to disable a button?",
        answer: "No. A button can remain focusable and operable from the keyboard. Use the disabled attribute on a form control when it should actually be disabled.",
    },
    {
        question: "How should an unavailable link be represented?",
        answer: "If it is not a link right now, remove its href and present the unavailable state clearly. If it must remain in the interface, provide an accessible status and interaction behavior that matches its purpose.",
    },
    {
        question: "When could user-select-none be a poor choice?",
        answer: "It can prevent people from selecting and copying text, which may be frustrating or block an assistive workflow. Use it only for a specific interface need, not as a blanket rule on useful content.",
    },
    {
        question: "Do interaction utilities add JavaScript behavior?",
        answer: "No. They set CSS properties for selection or pointer events. They do not validate forms, disable business logic, or create accessible state announcements.",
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

const InteractionsPage = () => {
    const [selection, setSelection] = useState("auto");
    const [pointerMode, setPointerMode] = useState("auto");
    const [parentPointerNone, setParentPointerNone] = useState(false);
    const [clickCount, setClickCount] = useState(0);
    const selectionClass = `user-select-${selection}`;
    const pointerClass = pointerMode === "none" ? "pe-none" : "pe-auto";

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/utilities">Utilities</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Interactions</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiMousePointer aria-hidden="true" /> UTILITIES / INTERACTIONS
                        </p>
                        <h1>Shape small interaction details with CSS.</h1>
                        <p className={styles.heroText}>
                            Bootstrap interaction utilities control text selection and pointer
                            events. Learn when to let people select content, how pointer events pass
                            through an element, and why pointer behavior alone does not make a
                            control truly disabled.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#interaction-playground">
                                Try the interaction lab <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/utilities/interactions/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official Bootstrap guide <FiArrowRight aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Text selection and pointer event examples"
                    >
                        <div className={styles.visualTop}>
                            <span>
                                <i /> SELECT / POINTER / ACCESSIBILITY
                            </span>
                            <FiMousePointer aria-hidden="true" />
                        </div>
                        <div className={styles.heroTiles}>
                            <div>
                                <FiType aria-hidden="true" />
                                <b>Select text</b>
                                <small>user-select-auto</small>
                            </div>
                            <div>
                                <FiMousePointer aria-hidden="true" />
                                <b>Pass pointer through</b>
                                <small>pe-none</small>
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>CSS UTILITIES</span>
                            <b>Not application logic</b>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>These classes affect how a pointer or selection behaves.</h2>
                    </div>
                    <p className={styles.introText}>
                        Bootstrap offers two small interaction utility groups: user-select-* changes
                        text selection, and pe-* changes pointer-event targeting. They set CSS
                        properties only. They do not disable business logic, replace semantic
                        controls, or communicate an accessible status on their own.
                    </p>
                </section>

                <section className={styles.playgroundSection} id="interaction-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INTERACTIVE LAB</p>
                            <h2>Test text selection and pointer behavior.</h2>
                        </div>
                        <p>
                            Try selecting the sample text, then test each button with a pointer and
                            keyboard. This makes the difference between pointer targeting and a real
                            disabled control easier to see.
                        </p>
                    </div>
                    <div className={styles.labGrid}>
                        <div className={styles.labPanel}>
                            <div className={styles.panelHeading}>
                                <FiType aria-hidden="true" />
                                <b>Text selection</b>
                            </div>
                            <label className={styles.selectControl}>
                                <span>Selection utility</span>
                                <select
                                    value={selection}
                                    onChange={(event) => setSelection(event.target.value)}
                                >
                                    <option value="auto">user-select-auto</option>
                                    <option value="all">user-select-all</option>
                                    <option value="none">user-select-none</option>
                                </select>
                            </label>
                            <div className={styles.selectionSurface}>
                                <span>TRY SELECTING THIS TEXT</span>
                                <p
                                    className={styles.selectionSample}
                                    style={{ userSelect: selection }}
                                >
                                    The project summary is ready to review. Try selecting one word,
                                    several words, and the entire sentence. The selected text
                                    behavior comes from the user-select utility chosen above.
                                </p>
                            </div>
                            <div className={styles.classReadout}>
                                <span>CLASS</span>
                                <code>{selectionClass}</code>
                            </div>
                        </div>
                        <div className={styles.labPanel}>
                            <div className={styles.panelHeading}>
                                <FiMousePointer aria-hidden="true" />
                                <b>Pointer events</b>
                            </div>
                            <label className={styles.selectControl}>
                                <span>Pointer behavior</span>
                                <select
                                    value={pointerMode}
                                    onChange={(event) => setPointerMode(event.target.value)}
                                >
                                    <option value="auto">pe-auto · receive pointer input</option>
                                    <option value="none">pe-none · ignore pointer input</option>
                                </select>
                            </label>
                            <div className={styles.pointerSurface}>
                                <span>TRY MOUSE, TOUCH, AND KEYBOARD</span>
                                <button
                                    className={`${styles.pointerButton} ${pointerMode === "none" ? styles.pointerDisabled : ""}`}
                                    style={{ pointerEvents: pointerMode }}
                                    type="button"
                                    onClick={() => setClickCount((count) => count + 1)}
                                >
                                    Pointer demo · count {clickCount}
                                </button>
                                <small>
                                    The pe-none version ignores pointer input but remains
                                    keyboard-operable. Use a real disabled attribute when the
                                    control must be disabled.
                                </small>
                            </div>
                            <div className={styles.classReadout}>
                                <span>CLASS</span>
                                <code>{pointerClass}</code>
                            </div>
                        </div>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Bootstrap's pe-none controls pointer targeting, not keyboard behavior.
                            It is not a complete disabled state. Use the native disabled attribute
                            for disabled form controls, and keep status text clear.
                        </p>
                    </div>
                </section>

                <section className={styles.selectionSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / TEXT SELECTION</p>
                            <h2>Choose how content can be selected.</h2>
                        </div>
                        <p>
                            Use user-select utilities when a specific interaction calls for it. The
                            default auto behavior is usually right for normal prose, labels, and
                            information people may want to copy.
                        </p>
                    </div>
                    <div className={styles.selectionCards}>
                        <article>
                            <span>SELECT ALL AT ONCE</span>
                            <p className={styles.selectAllSample}>
                                Copy this complete code or short value.
                            </p>
                            <code>user-select-all</code>
                            <small>A click in the element selects all of its text.</small>
                        </article>
                        <article>
                            <span>BROWSER DEFAULT</span>
                            <p className={styles.selectAutoSample}>
                                Select a phrase or a few words from this paragraph.
                            </p>
                            <code>user-select-auto</code>
                            <small>Let the browser use its usual selection behavior.</small>
                        </article>
                        <article>
                            <span>PREVENT SELECTION</span>
                            <p className={styles.selectNoneSample}>
                                This decorative label is not available for text selection.
                            </p>
                            <code>user-select-none</code>
                            <small>Use sparingly because people may want to copy content.</small>
                        </article>
                    </div>
                    <CodeBlock label="Text selection utility examples">
                        {
                            '<p class="user-select-all">Select this entire line at once.</p>\n<p class="user-select-auto">Let the browser select this text normally.</p>\n<span class="user-select-none">Decorative drag handle label</span>'
                        }
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Preventing selection does not make content private or secure. Users can
                            still access the text in other ways. Do not use user-select-none as a
                            copy-protection mechanism.
                        </p>
                    </div>
                </section>

                <section className={styles.pointerSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / POINTER EVENTS</p>
                            <h2>Let a target receive or ignore pointer input.</h2>
                        </div>
                        <p>
                            pe-auto restores pointer targeting, while pe-none makes pointer input
                            pass through the element. Since the property inherits, a parent set to
                            pe-none also affects its descendants unless they opt back in.
                        </p>
                    </div>
                    <div className={styles.pointerExamples}>
                        <article>
                            <span>DEFAULT POINTER BEHAVIOR</span>
                            <div className={styles.pointerCard}>
                                <button
                                    type="button"
                                    onClick={() => setClickCount((count) => count + 1)}
                                >
                                    Receive pointer events
                                </button>
                            </div>
                            <code>pe-auto</code>
                            <small>Pointer input can target the element.</small>
                        </article>
                        <article>
                            <span>PARENT IGNORES POINTERS</span>
                            <div
                                className={`${styles.pointerCard} ${parentPointerNone ? styles.parentNone : ""}`}
                            >
                                <button
                                    type="button"
                                    onClick={() => setClickCount((count) => count + 1)}
                                >
                                    Parent pe-none
                                </button>
                                <button
                                    className={styles.childAuto}
                                    type="button"
                                    onClick={() => setClickCount((count) => count + 1)}
                                >
                                    Child pe-auto
                                </button>
                            </div>
                            <code>pe-none + pe-auto</code>
                            <small>
                                The child can receive pointer input when explicitly set to pe-auto.
                            </small>
                        </article>
                    </div>
                    <label className={styles.toggleControl}>
                        <input
                            type="checkbox"
                            checked={parentPointerNone}
                            onChange={(event) => setParentPointerNone(event.target.checked)}
                        />
                        <span>
                            <b>Apply pe-none to the example parent</b>
                            <small>
                                Try the parent and child buttons with pointer and keyboard input.
                            </small>
                        </span>
                    </label>
                    <div className={styles.classReadout}>
                        <span>BUTTON ACTIVATIONS</span>
                        <code>{clickCount}</code>
                    </div>
                    <CodeBlock label="Override inherited pointer behavior on a child">
                        {
                            '<div class="pe-none">\n  <button type="button">Pointer input passes through</button>\n  <button class="pe-auto" type="button">This child accepts pointer input</button>\n</div>'
                        }
                    </CodeBlock>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            A pe-none button may still receive keyboard focus and activation. Do not
                            claim it is disabled to users. Prefer disabled on a button, or remove
                            href from a link that is no longer available.
                        </p>
                    </div>
                </section>

                <section className={styles.useCasesSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / PRACTICAL USE CASES</p>
                            <h2>Use interaction utilities for a narrow, clear reason.</h2>
                        </div>
                        <p>
                            These helpers are useful around overlays and decorative interaction
                            details. Keep the normal behavior for content and controls unless there
                            is a concrete need to change it.
                        </p>
                    </div>
                    <div className={styles.useCases}>
                        <article>
                            <span className={styles.caseIcon}>
                                <FiType aria-hidden="true" />
                            </span>
                            <b>Select a short value</b>
                            <p>
                                Apply user-select-all to a short reference code or copy-friendly
                                value so one selection captures the complete string.
                            </p>
                            <code>user-select-all</code>
                        </article>
                        <article>
                            <span className={styles.caseIcon}>
                                <FiMousePointer aria-hidden="true" />
                            </span>
                            <b>Let a click reach a control underneath</b>
                            <p>
                                Use pe-none on a decorative overlay that should not block pointer
                                input to a control beneath it.
                            </p>
                            <code>pe-none</code>
                        </article>
                        <article>
                            <span className={styles.caseIcon}>
                                <FiCheck aria-hidden="true" />
                            </span>
                            <b>Restore a nested target</b>
                            <p>
                                Use pe-auto on a child that should receive pointer input inside a
                                pointer-transparent parent.
                            </p>
                            <code>pe-auto</code>
                        </article>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            For disabled or unavailable actions, communicate why the action cannot
                            be used. Pointer-event CSS alone does not update form state, prevent
                            JavaScript handlers, or announce a status.
                        </p>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / ACCESSIBILITY AND INPUT METHODS</p>
                            <h2>Test pointer, keyboard, touch, and text access.</h2>
                        </div>
                        <p>
                            Pointer input is only one way to use a website. A pointer-events rule
                            can leave keyboard behavior untouched, so a pointer-ignored control may
                            still be focusable and activated by keyboard.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Use disabled for disabled form controls</b>
                                    <small>
                                        The native attribute handles browser behavior and
                                        communicates control state.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Keep useful text selectable</b>
                                    <small>
                                        People may need to copy instructions, IDs, or error
                                        messages.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Do not confuse pointer blocking with disabling</b>
                                    <small>
                                        Check keyboard focus, activation, and screen reader output
                                        too.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Give unavailable actions a clear explanation</b>
                                    <small>
                                        Provide visible status text and a useful next step.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Test touch targets and overlays</b>
                                    <small>
                                        Make sure decorative layers do not block the intended
                                        controls.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <aside className={styles.accessNote}>
                            <FiShield aria-hidden="true" />
                            <b>CSS interaction behavior is not application state.</b>
                            <p>
                                Use semantic HTML and native disabled behavior when appropriate. Use
                                interaction utilities only to adjust the specific CSS behavior they
                                control.
                            </p>
                        </aside>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your interaction utility knowledge.</h2>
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
                            <FiMousePointer aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Build a disabled action safely.</h2>
                        <p>
                            Create a submit button that is unavailable until a required field is
                            complete. Use native disabled behavior, clear styling, and a visible
                            explanation. Do not rely on pe-none.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE SOLUTION</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <CodeBlock label="Native disabled control with an explanation">
                            {
                                '<label for="email">Email address</label>\n<input id="email" type="email" required>\n<button type="submit" disabled>Continue</button>\n<p id="help-text">Enter a valid email to continue.</p>'
                            }
                        </CodeBlock>
                        <p>
                            In a real form, validate the value, update the disabled state, and
                            associate help text with the input using aria-describedby when
                            appropriate. The example highlights the native disabled attribute.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Use interaction utilities for CSS behavior only.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>
                                Use <code>user-select-all</code>, <code>user-select-auto</code>, and{" "}
                                <code>user-select-none</code> for text selection behavior.
                            </span>
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>
                                Use <code>pe-none</code> and <code>pe-auto</code> to control
                                pointer-event targeting.
                            </span>
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>
                                pe-none does not remove keyboard focus or activation by itself.
                            </span>
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>
                                Use the native disabled attribute for disabled form controls.
                            </span>
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <span>
                                Keep useful text selectable and explain unavailable actions.
                            </span>
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Utilities topic navigation">
                    <NavLink to="/utilities/float">
                        <span>
                            <small>
                                <FiArrowLeft aria-hidden="true" /> PREVIOUS TOPIC
                            </small>
                            <b>Float</b>
                        </span>
                        <FiArrowLeft aria-hidden="true" />
                    </NavLink>
                    <NavLink to="/utilities/link">
                        <span>
                            <small>
                                NEXT TOPIC <FiArrowRight aria-hidden="true" />
                            </small>
                            <b>Link</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default InteractionsPage;
