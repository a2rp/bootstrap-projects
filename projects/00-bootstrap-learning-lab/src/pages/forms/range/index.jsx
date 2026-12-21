import { useState } from "react";
import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiInfo,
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

const basicExample = [
    '<label for="volume" class="form-label">Volume</label>',
    '<input class="form-range" type="range"',
    '       id="volume" name="volume">',
].join("\n");

const boundsExample = [
    '<label for="rating" class="form-label">Rating</label>',
    '<input class="form-range" type="range" id="rating"',
    '       name="rating" min="1" max="5" step="1" value="3">',
].join("\n");

const outputExample = [
    '<label for="opacity" class="form-label">Opacity</label>',
    '<input class="form-range" type="range" id="opacity"',
    '       min="0" max="100" value="50">',
    '<output for="opacity" id="opacityValue">50</output>',
    "",
    "<script>",
    '  const slider = document.querySelector("#opacity");',
    '  const value = document.querySelector("#opacityValue");',
    '  slider.addEventListener("input", () => {',
    "    value.textContent = slider.value;",
    "  });",
    "</script>",
].join("\n");

const Range = () => {
    const [budget, setBudget] = useState(60);
    const [volume, setVolume] = useState(35);

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/forms">Forms</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Range</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiSliders aria-hidden="true" /> FORMS / 05
                        </p>
                        <h1>Let people adjust a value along a scale.</h1>
                        <p className={styles.heroText}>
                            Use a range input when people are choosing an approximate value between
                            clear limits. Bootstrap's <code>.form-range</code> styles the native
                            slider while HTML sets its bounds and increments.
                        </p>
                        <div className={styles.heroActions}>
                            <a href="#range-basics" className={styles.primaryAction}>
                                Explore range inputs <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/forms/range/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Range slider showing a value between its minimum and maximum"
                    >
                        <div className={styles.visualTop}>
                            <span>VALUE SCALE</span>
                            <span>MIN TO MAX</span>
                        </div>
                        <div className={styles.heroSliderCard}>
                            <div className={styles.heroSliderTitle}>
                                <b>Reading progress</b>
                                <strong>68%</strong>
                            </div>
                            <div className={styles.sliderTrack}>
                                <i />
                                <b />
                            </div>
                            <div className={styles.sliderLimits}>
                                <span>0</span>
                                <span>100</span>
                            </div>
                            <div className={styles.sliderScale}>
                                <span>min</span>
                                <FiArrowRight aria-hidden="true" />
                                <span>current value</span>
                                <FiArrowRight aria-hidden="true" />
                                <span>max</span>
                            </div>
                        </div>
                        <p>
                            <FiCheck aria-hidden="true" /> A bounded value, selected with a drag or
                            key press.
                        </p>
                    </div>
                </header>

                <section className={styles.introSection} id="range-basics">
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>WHEN A SLIDER MAKES SENSE</p>
                        <h2>
                            Use a range when an approximate position matters more than exact typing.
                        </h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            A range input is a native slider for selecting a number inside a defined
                            interval. It works well for settings such as volume, brightness, or a
                            rough preference score.
                        </p>
                        <p>
                            A slider can hide the exact value until it is shown separately. If the
                            precise number matters, consider a number input or provide a visible
                            live value beside the slider.
                        </p>
                    </div>
                    <div className={styles.rangeAnatomy}>
                        <span>
                            <b>input[type="range"]</b>
                            <small>native control</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>min + max</b>
                            <small>allowed interval</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>step + value</b>
                            <small>increment and starting point</small>
                        </span>
                    </div>
                </section>

                <section className={styles.basicSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>THE BASIC RANGE CONTROL</p>
                            <h2>Add a label, then style the native slider.</h2>
                        </div>
                        <p>
                            Bootstrap provides the class. The label and range attributes give the
                            control meaning and usable limits.
                        </p>
                    </div>
                    <div className={styles.basicGrid}>
                        <div className={styles.livePreview}>
                            <span className={styles.previewLabel}>AUDIO PREFERENCE</span>
                            <label htmlFor="demo-volume">Volume</label>
                            <input
                                className={styles.previewRange}
                                type="range"
                                id="demo-volume"
                                min="0"
                                max="100"
                                value={volume}
                                onChange={(event) => setVolume(Number(event.target.value))}
                            />
                            <div className={styles.rangeLabels}>
                                <span>Quiet</span>
                                <b>{volume}%</b>
                                <span>Loud</span>
                            </div>
                            <p>
                                <FiCheck aria-hidden="true" /> Move the slider or focus it and use
                                the arrow keys.
                            </p>
                        </div>
                        <CodeBlock label="A labeled range input">{basicExample}</CodeBlock>
                    </div>
                    <div className={styles.infoStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Always pair a range input with a descriptive label. Add{" "}
                            <code>aria-describedby</code> if the person needs instructions such as
                            the allowed range or what the value controls.
                        </p>
                    </div>
                </section>

                <section className={styles.boundsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>MINIMUM, MAXIMUM, AND STEP</p>
                            <h2>Define the values the slider is allowed to produce.</h2>
                        </div>
                        <p>
                            Range inputs default to a minimum of 0, maximum of 100, and step of 1.
                            Set explicit values so the interval fits your task.
                        </p>
                    </div>
                    <div className={styles.boundsGrid}>
                        <div className={styles.attributeRows}>
                            <article>
                                <code>min</code>
                                <span>
                                    <b>Lower limit</b>
                                    <small>The smallest selectable value.</small>
                                </span>
                                <strong>1</strong>
                            </article>
                            <article>
                                <code>max</code>
                                <span>
                                    <b>Upper limit</b>
                                    <small>The largest selectable value.</small>
                                </span>
                                <strong>5</strong>
                            </article>
                            <article>
                                <code>step</code>
                                <span>
                                    <b>Allowed increment</b>
                                    <small>How far the value changes each step.</small>
                                </span>
                                <strong>1</strong>
                            </article>
                            <article>
                                <code>value</code>
                                <span>
                                    <b>Starting position</b>
                                    <small>The initial value shown on load.</small>
                                </span>
                                <strong>3</strong>
                            </article>
                        </div>
                        <CodeBlock label="A five-point rating scale">{boundsExample}</CodeBlock>
                    </div>
                    <div className={styles.stepDemo}>
                        <span>STEP DEMONSTRATION</span>
                        <div className={styles.stepScale}>
                            <i />
                            <i />
                            <i className={styles.currentStep} />
                            <i />
                            <i />
                            <i />
                        </div>
                        <div className={styles.stepNumbers}>
                            <b>0</b>
                            <b>2</b>
                            <b>4</b>
                            <b>6</b>
                            <b>8</b>
                            <b>10</b>
                        </div>
                        <p>
                            With <code>min="0"</code>, <code>max="10"</code>, and{" "}
                            <code>step="2"</code>, selectable values are 0, 2, 4, 6, 8, and 10.
                        </p>
                    </div>
                </section>

                <section className={styles.outputSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>SHOW THE CURRENT VALUE</p>
                            <h2>Keep a live number beside the slider when it helps.</h2>
                        </div>
                        <p>
                            Use an output element and update it from the input event. The example
                            below changes as you drag.
                        </p>
                    </div>
                    <div className={styles.outputGrid}>
                        <div className={styles.budgetPreview}>
                            <span className={styles.previewLabel}>MONTHLY LEARNING BUDGET</span>
                            <div className={styles.budgetValue}>
                                <span>$</span>
                                <b>{budget}</b>
                                <small>/ month</small>
                            </div>
                            <label htmlFor="demo-budget">
                                Choose an amount between $10 and $100
                            </label>
                            <input
                                className={styles.previewRange}
                                type="range"
                                id="demo-budget"
                                min="10"
                                max="100"
                                step="5"
                                value={budget}
                                onChange={(event) => setBudget(Number(event.target.value))}
                            />
                            <div className={styles.rangeLabels}>
                                <span>$10</span>
                                <span>$100</span>
                            </div>
                            <p>
                                Current amount: <output htmlFor="demo-budget">${budget}</output>
                            </p>
                        </div>
                        <CodeBlock label="Connect a range to output">{outputExample}</CodeBlock>
                    </div>
                    <div className={styles.outputNote}>
                        <FiCheck aria-hidden="true" />
                        <p>
                            Update the displayed value on every <code>input</code> event so it
                            follows the slider while a person moves it.
                        </p>
                    </div>
                </section>

                <section className={styles.disabledSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>DISABLED RANGE INPUTS</p>
                            <h2>Show when a setting cannot currently be changed.</h2>
                        </div>
                        <p>
                            Add the boolean <code>disabled</code> attribute to block interaction and
                            show the unavailable state.
                        </p>
                    </div>
                    <div className={styles.disabledGrid}>
                        <div className={styles.disabledPreview}>
                            <span className={styles.previewLabel}>ACCOUNT SETTING</span>
                            <label htmlFor="disabled-level">Notification level</label>
                            <input
                                className={styles.previewRange}
                                type="range"
                                id="disabled-level"
                                min="0"
                                max="10"
                                value="4"
                                disabled
                                readOnly
                            />
                            <div className={styles.rangeLabels}>
                                <span>Low</span>
                                <b>4</b>
                                <span>High</span>
                            </div>
                            <small>This setting is managed by your organization.</small>
                        </div>
                        <CodeBlock label="A disabled range input">
                            {[
                                '<label for="notificationLevel" class="form-label">',
                                "  Notification level",
                                "</label>",
                                '<input class="form-range" type="range"',
                                '       id="notificationLevel" name="level"',
                                '       min="0" max="10" value="4" disabled>',
                            ].join("\n")}
                        </CodeBlock>
                    </div>
                </section>

                <section className={styles.guidanceSection}>
                    <div className={styles.guidanceIcon}>
                        <FiInfo aria-hidden="true" />
                    </div>
                    <div>
                        <p className={styles.eyebrow}>PICK THE RIGHT CONTROL</p>
                        <h2>Use a slider for a rough value, not a precise amount.</h2>
                        <p>
                            People can adjust a range with touch, mouse, or keyboard, but it can be
                            difficult to select an exact number. For a quantity where every digit
                            matters, use a labeled number field instead.
                        </p>
                    </div>
                    <div className={styles.controlCompare}>
                        <span>
                            <b>Range</b>
                            <small>Volume from quiet to loud</small>
                            <i>approximate position</i>
                        </span>
                        <span>
                            <b>Number input</b>
                            <small>Number of seats to purchase</small>
                            <i>exact quantity</i>
                        </span>
                    </div>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE AND CHECK YOURSELF</p>
                            <h2>Exercises with worked answers</h2>
                        </div>
                        <span className={styles.exerciseCount}>08 EXERCISES</span>
                    </div>
                    <div className={styles.exerciseList}>
                        <details>
                            <summary>
                                <span>01</span> Which HTML input type creates a slider?
                            </summary>
                            <p>
                                <b>Answer:</b> Use <code>&lt;input type="range"&gt;</code>.
                                Bootstrap styles it with the <code>.form-range</code> class.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>02</span> What is the default min and max?
                            </summary>
                            <p>
                                <b>Answer:</b> The default minimum is <code>0</code> and maximum is{" "}
                                <code>100</code>. Set them explicitly when the task needs different
                                bounds.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>03</span> How do you allow only even numbers between 0 and 10?
                            </summary>
                            <p>
                                <b>Answer:</b> Set <code>min="0"</code>, <code>max="10"</code>, and{" "}
                                <code>step="2"</code>. The valid values will be 0, 2, 4, 6, 8, and
                                10.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>04</span> What does value set on a range input?
                            </summary>
                            <p>
                                <b>Answer:</b> It gives the slider its initial selected value. Keep
                                it within the configured minimum and maximum.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>05</span> Which event should update a live value as a slider
                                moves?
                            </summary>
                            <p>
                                <b>Answer:</b> Listen to the <code>input</code> event. It fires as
                                the value changes while the user drags or adjusts the control.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>06</span> How do you style a range input with Bootstrap?
                            </summary>
                            <p>
                                <b>Answer:</b> Add the <code>.form-range</code> class to the{" "}
                                <code>&lt;input type="range"&gt;</code>.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>07</span> Should a slider be used for an exact price?
                            </summary>
                            <p>
                                <b>Answer:</b> Usually no. A slider can be difficult to set
                                precisely. Prefer a number input if every exact amount matters.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>08</span> How do you make a range temporarily unavailable?
                            </summary>
                            <p>
                                <b>Answer:</b> Add the boolean <code>disabled</code> attribute. The
                                field can no longer receive focus or be adjusted.
                            </p>
                        </details>
                    </div>
                </section>

                <section className={styles.challengeSection}>
                    <div className={styles.challengeHeader}>
                        <div>
                            <p className={styles.eyebrow}>MINI CHALLENGE</p>
                            <h2>Build an accessible brightness control.</h2>
                            <p>
                                Use a 0 to 100 range, start at 70, step by 10, and show a value the
                                person can read.
                            </p>
                        </div>
                        <div className={styles.challengeIcon}>
                            <FiSliders aria-hidden="true" />
                        </div>
                    </div>
                    <CodeBlock label="One possible answer">
                        {[
                            '<label for="brightness" class="form-label">',
                            "  Screen brightness",
                            "</label>",
                            '<input class="form-range" type="range"',
                            '       id="brightness" name="brightness"',
                            '       min="0" max="100" step="10" value="70"',
                            '       aria-describedby="brightnessHelp">',
                            '<div class="d-flex justify-content-between">',
                            '  <small id="brightnessHelp">Dim</small>',
                            '  <output for="brightness" id="brightnessValue">70%</output>',
                            "  <small>Bright</small>",
                            "</div>",
                        ].join("\n")}
                    </CodeBlock>
                    <p className={styles.challengeNote}>
                        <FiCheck aria-hidden="true" /> The value stays in range, lands on 10 point
                        intervals, and has a visible label.
                    </p>
                </section>

                <section className={styles.referenceSection}>
                    <div>
                        <p className={styles.eyebrow}>KEEP LEARNING</p>
                        <h2>Related range references</h2>
                        <p>
                            Review native range behavior and continue through Bootstrap's form
                            lessons.
                        </p>
                    </div>
                    <div className={styles.referenceLinks}>
                        <a
                            href="https://getbootstrap.com/docs/5.3/forms/range/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Bootstrap range <FiExternalLink aria-hidden="true" />
                        </a>
                        <a
                            href="https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/range"
                            target="_blank"
                            rel="noreferrer"
                        >
                            HTML range input <FiExternalLink aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/forms/checks-radios/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Checks and radios <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </section>

                <nav className={styles.pageNavigation} aria-label="Lesson navigation">
                    <NavLink to="/forms/checks-and-radios" className={styles.previousLink}>
                        <span>PREVIOUS TOPIC</span>
                        <b>
                            <FiArrowRight aria-hidden="true" /> Checks and radios
                        </b>
                    </NavLink>
                    <NavLink to="/forms/input-group" className={styles.nextLink}>
                        <span>NEXT TOPIC</span>
                        <b>
                            Input group <FiArrowRight aria-hidden="true" />
                        </b>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default Range;
