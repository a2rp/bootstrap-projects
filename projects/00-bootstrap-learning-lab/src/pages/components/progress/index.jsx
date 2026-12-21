import { useState } from "react";
import {
    FiActivity,
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiInfo,
    FiLayers,
    FiMinus,
    FiPlus,
    FiTarget,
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
    '<div class="progress" role="progressbar"',
    '  aria-label="Course completion"',
    '  aria-valuenow="65" aria-valuemin="0" aria-valuemax="100">',
    '  <div class="progress-bar" style="width: 65%">65%</div>',
    "</div>",
].join("\n");

const variantsCode = [
    "<!-- Change the wrapper height -->",
    '<div class="progress" style="height: 8px">...</div>',
    "",
    "<!-- Add stripes and optional motion -->",
    '<div class="progress-bar progress-bar-striped" style="width: 50%">',
    "  50%",
    "</div>",
    '<div class="progress-bar progress-bar-striped progress-bar-animated">',
    "  ...",
    "</div>",
    "",
    "<!-- A sequence of separate segments -->",
    '<div class="progress-stacked">',
    '  <div class="progress" style="width: 30%">...</div>',
    '  <div class="progress" style="width: 45%">...</div>',
    '  <div class="progress" style="width: 25%">...</div>',
    "</div>",
].join("\n");

const reactCode = [
    "const [progress, setProgress] = useState(42);",
    "const safeProgress = Math.min(100, Math.max(0, progress));",
    "",
    '<div className="progress" role="progressbar"',
    '  aria-label="Upload progress"',
    "  aria-valuenow={safeProgress}",
    "  aria-valuemin={0} aria-valuemax={100}>",
    '  <div className="progress-bar"',
    "    style={{ width: `${safeProgress}%` }}>",
    "    {safeProgress}%",
    "  </div>",
    "</div>",
].join("\n");

const exercises = [
    {
        question: "What two elements make up the Bootstrap progress component?",
        answer: "A .progress wrapper sets the track and represents the value range. Its child .progress-bar provides the visual fill and optional label. In Bootstrap 5.3 the wrapper carries the progressbar role and value attributes.",
    },
    {
        question: "Where should aria-valuenow and the accessible label go in Bootstrap 5.3?",
        answer: 'Put role="progressbar", an accessible name, aria-valuenow, aria-valuemin, and aria-valuemax on the .progress wrapper. The inner progress-bar is visual fill and label content.',
    },
    {
        question: "How do you make a bar show 40 percent?",
        answer: "Set the inner bar width to 40 percent and aria-valuenow to 40. Keep the visual width and accessible numeric value synchronized.",
    },
    {
        question: "How do you change bar height?",
        answer: "Set the height on the .progress wrapper. Its inner bar expands to match. In a reusable app, prefer a named custom class over repeating inline styles.",
    },
    {
        question: "What does progress-bar-striped do?",
        answer: "It adds diagonal stripes to the bar. Combine it with a background color class to convey a visual style, but include text or another accessible cue if color or pattern represents meaning.",
    },
    {
        question: "When should an animated progress bar be used?",
        answer: "Use animation only when it communicates ongoing progress or activity and is appropriate for the task. It should not imply a precise completion rate if the work cannot be measured. Respect reduced-motion preferences.",
    },
    {
        question: "How does a stacked progress bar differ in Bootstrap 5.3?",
        answer: "Use a .progress-stacked parent and several .progress segments. Set each segment wrapper's width to its portion of the whole, and place a .progress-bar inside. Each progress wrapper receives its own accessible value and label.",
    },
    {
        question: "Why should a progress value be clamped?",
        answer: "Progress values should stay within the minimum and maximum. Clamping prevents negative widths or values above the total, and keeps the accessible value consistent with what the bar can show.",
    },
];

const ProgressPage = () => {
    const [value, setValue] = useState(64);
    const [striped, setStriped] = useState(true);
    const [animated, setAnimated] = useState(false);
    const [showLabel, setShowLabel] = useState(true);
    const safeValue = Math.min(100, Math.max(0, value));

    const updateValue = (change) =>
        setValue((current) => Math.min(100, Math.max(0, current + change)));

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/components">Components</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Progress</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> COMPONENTS / PROGRESS
                        </p>
                        <h1>Show how far a task has moved toward done.</h1>
                        <p className={styles.heroText}>
                            Bootstrap progress bars make a changing value visible at a glance. Learn
                            accessible progress markup, width and height, labels and colors, striped
                            motion, stacked segments, and how to bind the value to React state.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#progress-preview">
                                Adjust the progress demo <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/components/progress/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Illustration showing progress advancing through three project stages"
                    >
                        <div className={styles.heroTop}>
                            <span>
                                <i /> PROJECT MILESTONE
                            </span>
                            <FiTarget aria-hidden="true" />
                        </div>
                        <div className={styles.heroMetric}>
                            <b>
                                72<span>%</span>
                            </b>
                            <small>WORK COMPLETED</small>
                        </div>
                        <div className={styles.heroTrack}>
                            <span />
                        </div>
                        <div className={styles.heroSteps}>
                            <span className={styles.heroStepDone}>
                                <i /> Plan
                            </span>
                            <span className={styles.heroStepCurrent}>
                                <i /> Build
                            </span>
                            <span>
                                <i /> Review
                            </span>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Turn a numeric value into a visual track.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            A progress bar shows a value between a known minimum and maximum. It can
                            represent an upload, a multi-step task, course completion, or another
                            measured process.
                        </p>
                        <p>
                            Bootstrap uses a wrapper track and an inner fill. Set the fill width
                            from the current value, and keep the accessible minimum, maximum, and
                            current value synchronized. If the work has no measurable percentage,
                            use an indeterminate loading indicator instead of inventing a number.
                        </p>
                    </div>
                    <div className={styles.anatomy}>
                        <span>
                            <b>Track</b>
                            <small>Defines the full range</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>Fill</b>
                            <small>Shows the current value</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>Accessible name</b>
                            <small>Explains what is progressing</small>
                        </span>
                    </div>
                </section>

                <section className={styles.previewSection} id="progress-preview">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>LIVE PREVIEW / PROJECT COMPLETION</p>
                            <h2>Adjust the value and appearance.</h2>
                        </div>
                        <p>
                            Controls below update this React preview. A real Bootstrap progress bar
                            uses the same concepts, with the .progress wrapper carrying its
                            accessible value attributes.
                        </p>
                    </div>
                    <div className={styles.demoSurface}>
                        <div className={styles.demoToolbar}>
                            <span>
                                <span className={styles.liveDot} /> STUDIO PROJECT / DELIVERY
                            </span>
                            <span>UPLOAD STATUS</span>
                        </div>
                        <div className={styles.demoBody}>
                            <div className={styles.demoHeading}>
                                <div>
                                    <small>EXPORTING YOUR FINAL FILE</small>
                                    <h3>Website handoff package</h3>
                                    <p>Preparing images and project files</p>
                                </div>
                                <b>
                                    {safeValue}
                                    <span>%</span>
                                </b>
                            </div>
                            <div
                                className={styles.demoTrack}
                                role="progressbar"
                                aria-label="Website handoff package export"
                                aria-valuenow={safeValue}
                                aria-valuemin={0}
                                aria-valuemax={100}
                            >
                                <div
                                    className={`${styles.demoFill} ${striped ? styles.striped : ""} ${animated ? styles.animated : ""}`}
                                    style={{ width: `${safeValue}%` }}
                                >
                                    {showLabel && safeValue >= 18 && <span>{safeValue}%</span>}
                                </div>
                            </div>
                            <div className={styles.demoMeta}>
                                <span>
                                    {safeValue === 100
                                        ? "Export complete"
                                        : "Estimated time remaining: calculating"}
                                </span>
                                <span>{safeValue} of 100 units</span>
                            </div>
                            <div className={styles.demoControls}>
                                <div className={styles.stepper}>
                                    <span>VALUE</span>
                                    <button
                                        type="button"
                                        aria-label="Decrease progress by 10"
                                        disabled={safeValue === 0}
                                        onClick={() => updateValue(-10)}
                                    >
                                        <FiMinus aria-hidden="true" />
                                    </button>
                                    <input
                                        aria-label="Progress value"
                                        type="range"
                                        min="0"
                                        max="100"
                                        step="1"
                                        value={safeValue}
                                        onChange={(event) => setValue(Number(event.target.value))}
                                    />
                                    <button
                                        type="button"
                                        aria-label="Increase progress by 10"
                                        disabled={safeValue === 100}
                                        onClick={() => updateValue(10)}
                                    >
                                        <FiPlus aria-hidden="true" />
                                    </button>
                                </div>
                                <div className={styles.toggleGroup}>
                                    <button
                                        type="button"
                                        aria-pressed={striped}
                                        className={striped ? styles.toggleActive : ""}
                                        onClick={() => setStriped((current) => !current)}
                                    >
                                        Stripes
                                    </button>
                                    <button
                                        type="button"
                                        aria-pressed={animated}
                                        className={animated ? styles.toggleActive : ""}
                                        onClick={() => setAnimated((current) => !current)}
                                    >
                                        Animate
                                    </button>
                                    <button
                                        type="button"
                                        aria-pressed={showLabel}
                                        className={showLabel ? styles.toggleActive : ""}
                                        onClick={() => setShowLabel((current) => !current)}
                                    >
                                        Bar label
                                    </button>
                                </div>
                            </div>
                            <p className={styles.liveStatus} aria-live="polite">
                                Progress is {safeValue} percent.
                            </p>
                        </div>
                    </div>
                    <CodeBlock label="Bootstrap 5.3 accessible progress markup">
                        {basicCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Bootstrap 5.3 uses the .progress wrapper as the progressbar element.
                            Place role=&quot;progressbar&quot;, aria-label (or aria-labelledby),
                            aria-valuenow, aria-valuemin, and aria-valuemax on that wrapper.
                        </p>
                    </div>
                </section>

                <section className={styles.partsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / TRACK AND FILL</p>
                            <h2>Connect the width to the real value.</h2>
                        </div>
                        <p>
                            The track represents the whole range. The inner bar width should match
                            the current value divided by the maximum, multiplied by 100.
                        </p>
                    </div>
                    <div className={styles.formula}>
                        <span>CURRENT VALUE</span>
                        <b>÷</b>
                        <span>MAXIMUM</span>
                        <b>×</b>
                        <span>100</span>
                        <b>=</b>
                        <strong>FILL WIDTH</strong>
                    </div>
                    <div className={styles.colorBars}>
                        <div>
                            <span>
                                Preparing <b>18%</b>
                            </span>
                            <div className={styles.colorTrack}>
                                <i className={styles.colorPurple} style={{ width: "18%" }} />
                            </div>
                        </div>
                        <div>
                            <span>
                                Uploading <b>56%</b>
                            </span>
                            <div className={styles.colorTrack}>
                                <i className={styles.colorBlue} style={{ width: "56%" }} />
                            </div>
                        </div>
                        <div>
                            <span>
                                Verifying <b>88%</b>
                            </span>
                            <div className={styles.colorTrack}>
                                <i className={styles.colorGreen} style={{ width: "88%" }} />
                            </div>
                        </div>
                    </div>
                    <CodeBlock label="Set the track height and fill width">
                        {variantsCode}
                    </CodeBlock>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Width values must stay in the same range as aria-valuemin and
                            aria-valuemax. When the maximum is not 100, convert the value to a
                            percentage for the visual width while keeping the announced numbers
                            meaningful.
                        </p>
                    </div>
                </section>

                <section className={styles.variantsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / LABELS AND COLORS</p>
                            <h2>Keep text readable at every progress value.</h2>
                        </div>
                        <p>
                            A label inside the bar can work when there is enough filled space. For
                            short bars, put the value outside to avoid clipped text and poor
                            contrast.
                        </p>
                    </div>
                    <div className={styles.labelCompare}>
                        <article>
                            <span>LABEL INSIDE</span>
                            <div className={styles.labelTrack}>
                                <i style={{ width: "72%" }}>72%</i>
                            </div>
                            <p>Works when the filled area has room for the label.</p>
                        </article>
                        <article>
                            <span>LABEL OUTSIDE</span>
                            <div className={styles.outsideLabel}>
                                <div className={styles.labelTrack}>
                                    <i style={{ width: "22%" }} />
                                </div>
                                <b>22%</b>
                            </div>
                            <p>Safer for small values or custom color combinations.</p>
                        </article>
                    </div>
                    <div className={styles.callout}>
                        <FiCheck aria-hidden="true" />
                        <p>
                            Color can reinforce a state, but it should not carry the meaning by
                            itself. Pair it with a label such as Uploading, Complete, or Failed.
                        </p>
                    </div>
                </section>

                <section className={styles.stripesSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / STRIPES AND MOTION</p>
                            <h2>Add texture only when it helps.</h2>
                        </div>
                        <p>
                            Striped bars add a diagonal gradient. Bootstrap can animate the stripe
                            pattern, but movement should represent useful ongoing activity, not just
                            decoration.
                        </p>
                    </div>
                    <div className={styles.stripeGrid}>
                        <article>
                            <span>PLAIN</span>
                            <div className={styles.stripeTrack}>
                                <i />
                            </div>
                            <p>Simple fill for a clear measured value.</p>
                        </article>
                        <article>
                            <span>STRIPED</span>
                            <div className={`${styles.stripeTrack} ${styles.stripePattern}`}>
                                <i />
                            </div>
                            <p>Pattern adds texture to a colored bar.</p>
                        </article>
                        <article>
                            <span>ANIMATED</span>
                            <div
                                className={`${styles.stripeTrack} ${styles.stripePattern} ${styles.stripeMotion}`}
                            >
                                <i />
                            </div>
                            <p>Motion can signal active work, but is optional.</p>
                        </article>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Bootstrap's progress animation follows reduced-motion preferences.
                            Respect the same preference for any custom animation and do not make the
                            bar's movement the only explanation of its status.
                        </p>
                    </div>
                </section>

                <section className={styles.stackedSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / STACKED PROGRESS</p>
                            <h2>Show how several parts build the whole.</h2>
                        </div>
                        <p>
                            Stacked bars can show progress by category or stage. In Bootstrap 5.3,
                            width belongs on each nested .progress segment, and each segment has its
                            own progress wrapper.
                        </p>
                    </div>
                    <div className={styles.stackedDemo}>
                        <div className={styles.stackedTrack}>
                            <span style={{ width: "28%" }} />
                            <span style={{ width: "37%" }} />
                            <span style={{ width: "20%" }} />
                            <span style={{ width: "15%" }} />
                        </div>
                        <div className={styles.legend}>
                            <span>
                                <i className={styles.legendOne} /> Planning <b>28%</b>
                            </span>
                            <span>
                                <i className={styles.legendTwo} /> Design <b>37%</b>
                            </span>
                            <span>
                                <i className={styles.legendThree} /> Build <b>20%</b>
                            </span>
                            <span>
                                <i className={styles.legendFour} /> Review <b>15%</b>
                            </span>
                        </div>
                    </div>
                    <div className={styles.accessNote}>
                        <FiInfo aria-hidden="true" />
                        <span>
                            <b>Label every segment.</b>
                            <small>
                                Use a meaningful accessible name for each part and keep all widths
                                and values consistent with the represented total.
                            </small>
                        </span>
                    </div>
                </section>

                <section className={styles.reactSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / REACT STATE</p>
                            <h2>Update the visual and announced value together.</h2>
                        </div>
                        <p>
                            Keep progress in application state. Clamp values to a valid range and
                            use that same safe value for the fill width, visible label, and ARIA
                            value.
                        </p>
                    </div>
                    <div className={styles.flow}>
                        <article>
                            <FiTarget aria-hidden="true" />
                            <b>Receive updates</b>
                            <p>Get a number from the task or upload.</p>
                        </article>
                        <FiArrowRight aria-hidden="true" />
                        <article>
                            <FiActivity aria-hidden="true" />
                            <b>Validate the range</b>
                            <p>Keep the value between minimum and maximum.</p>
                        </article>
                        <FiArrowRight aria-hidden="true" />
                        <article>
                            <FiLayers aria-hidden="true" />
                            <b>Render status</b>
                            <p>Update width, text, and accessible value.</p>
                        </article>
                    </div>
                    <CodeBlock label="Clamp and render a React progress value">
                        {reactCode}
                    </CodeBlock>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Use a live region for important status announcements, not necessarily on
                            every tiny percentage change. For rapidly updating tasks, consider
                            announcing meaningful milestones or completion instead of flooding
                            assistive technology.
                        </p>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>06 / ACCESSIBILITY</p>
                            <h2>Give the bar meaning beyond its color.</h2>
                        </div>
                        <p>
                            A progress value needs an accessible name and numeric range. People
                            should be able to tell what is progressing and whether the task is
                            ongoing, complete, or failed.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Name the progress</b>
                                    <small>
                                        Use aria-label or aria-labelledby on the progress wrapper.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Expose the full range</b>
                                    <small>
                                        Set aria-valuemin, aria-valuemax, and aria-valuenow.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Keep visual and numeric values equal</b>
                                    <small>
                                        Calculate fill width and ARIA value from one source.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Explain status in words</b>
                                    <small>
                                        Do not rely on color or stripes alone to communicate
                                        meaning.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Announce meaningful changes</b>
                                    <small>
                                        Use a polite status for key updates, without noisy
                                        repetition.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <div className={styles.accessNote}>
                            <FiInfo aria-hidden="true" />
                            <span>
                                <b>Progress is not always determinate.</b>
                                <small>
                                    If you cannot estimate a value, use an indeterminate activity
                                    indicator and explain what is happening instead of displaying a
                                    misleading percentage.
                                </small>
                            </span>
                        </div>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check the values and states.</h2>
                        </div>
                        <p>Try each question, then expand it to reveal a suggested answer.</p>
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
                            <FiTarget aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Build a three-stage course completion bar.</h2>
                        <p>
                            Represent lessons, quiz, and final project as stacked segments. Make the
                            whole accessible, show the stage names and percentages, and explain when
                            the learner has finished.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE ANSWER</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <ol>
                            <li>
                                Give each segment a visible stage name and percentage, such as
                                Lessons 40%, Quiz 25%, and Project 35%.
                            </li>
                            <li>
                                Use a .progress-stacked parent and set each nested .progress wrapper
                                width to its portion of the full bar.
                            </li>
                            <li>
                                Inside each segment, use a .progress-bar for the fill and apply a
                                readable background and text color.
                            </li>
                            <li>
                                Give each wrapper role=&quot;progressbar&quot;, aria-label,
                                aria-valuemin, aria-valuemax, and its current aria-valuenow value.
                            </li>
                            <li>
                                Ensure the visual width and numeric values use the same scale and
                                that their intended whole is clear.
                            </li>
                            <li>
                                When the learner finishes, show a clear Complete message. Do not
                                rely only on a full green bar.
                            </li>
                        </ol>
                        <p>
                            If each segment is a contribution to one combined completion value
                            rather than a separate task, explain that model in the accessible name
                            and supporting text.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>A clear value with a clear label.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> Use .progress as the track and
                            .progress-bar as its visual fill.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> In Bootstrap 5.3, put the progressbar
                            role and numeric ARIA attributes on the wrapper.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Keep the current value, fill width, and
                            visible label synchronized.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Stripes and animation are optional, and
                            color must not carry meaning alone.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Use stacked progress for distinct parts
                            and label each segment.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Component topic navigation">
                    <NavLink to="/components/popovers">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowLeft aria-hidden="true" /> Popovers
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/components/scrollspy">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Scrollspy <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default ProgressPage;
