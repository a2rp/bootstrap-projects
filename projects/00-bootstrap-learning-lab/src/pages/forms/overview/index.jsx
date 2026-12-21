import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiFileText,
    FiLayers,
    FiLock,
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

const starterExample = [
    '<form action="/subscribe" method="post">',
    '  <div class="mb-3">',
    '    <label for="email" class="form-label">Email address</label>',
    '    <input type="email" class="form-control" id="email"',
    '           name="email" autocomplete="email" required>',
    '    <div class="form-text">We will only use this for updates.</div>',
    "  </div>",
    '  <button class="btn btn-primary" type="submit">Subscribe</button>',
    "</form>",
].join("\n");

const completeExample = [
    '<form action="/contact" method="post">',
    '  <div class="mb-3">',
    '    <label for="fullName" class="form-label">Full name</label>',
    '    <input class="form-control" id="fullName" name="fullName"',
    '           type="text" autocomplete="name" required>',
    "  </div>",
    '  <div class="mb-3">',
    '    <label for="topic" class="form-label">Topic</label>',
    '    <select class="form-select" id="topic" name="topic" required>',
    '      <option value="" selected disabled>Choose a topic</option>',
    '      <option value="account">Account help</option>',
    '      <option value="feedback">Product feedback</option>',
    "    </select>",
    "  </div>",
    '  <div class="mb-3">',
    '    <label for="message" class="form-label">Message</label>',
    '    <textarea class="form-control" id="message" name="message"',
    '              rows="4" required></textarea>',
    "  </div>",
    '  <div class="form-check mb-3">',
    '    <input class="form-check-input" type="checkbox"',
    '           id="updates" name="updates" value="yes">',
    '    <label class="form-check-label" for="updates">',
    "      Send me occasional product updates",
    "    </label>",
    "  </div>",
    '  <button class="btn btn-primary" type="submit">Send message</button>',
    "</form>",
].join("\n");

const FormsOverview = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/forms">Forms</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Overview</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiFileText aria-hidden="true" /> FORMS / 01
                    </p>
                    <h1>Build forms that feel clear from the first field.</h1>
                    <p className={styles.heroText}>
                        Bootstrap gives common HTML form controls a consistent visual style. Use its
                        classes to create readable labels, inputs, selects, choices, helpful
                        instructions, and responsive layouts.
                    </p>
                    <div className={styles.heroActions}>
                        <a href="#form-basics" className={styles.primaryAction}>
                            Start with the basics <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/forms/overview/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Official documentation <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div
                    className={styles.heroVisual}
                    aria-label="A sample subscription form with a labeled email field and submit button"
                >
                    <div className={styles.visualTop}>
                        <span>QUICK SIGN UP</span>
                        <span>3 FIELDS</span>
                    </div>
                    <div className={styles.sampleForm}>
                        <span className={styles.sampleStep}>
                            <FiCheck aria-hidden="true" /> FORM PREVIEW
                        </span>
                        <label htmlFor="preview-name">Your name</label>
                        <div className={styles.sampleInput}>
                            <FiFileText aria-hidden="true" />
                            <span id="preview-name">Alex Morgan</span>
                        </div>
                        <label htmlFor="preview-email">Email address</label>
                        <div className={styles.sampleInput}>
                            <FiLock aria-hidden="true" />
                            <span id="preview-email">alex@example.com</span>
                        </div>
                        <div className={styles.sampleButton}>
                            Join the list <FiArrowRight aria-hidden="true" />
                        </div>
                    </div>
                    <p>
                        <FiCheck aria-hidden="true" /> Clear label, useful input type, direct
                        action.
                    </p>
                </div>
            </header>

            <section className={styles.introSection} id="form-basics">
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>A GOOD FORM HAS A JOB</p>
                    <h2>Start with the information you need and guide people through it.</h2>
                </div>
                <div className={styles.introCopy}>
                    <p>
                        A form collects information and gives the browser a way to submit it.
                        Bootstrap styles the controls, but HTML still defines what each field means,
                        whether it is required, and where its value goes.
                    </p>
                    <p>
                        Give every control a visible label, choose an accurate input type, and add
                        short instructions only when they help someone answer. Bootstrap classes do
                        not replace these HTML responsibilities.
                    </p>
                </div>
                <div className={styles.formFlow}>
                    <span>
                        <b>01</b>
                        <strong>Ask</strong>
                        <small>one clear question</small>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                    <span>
                        <b>02</b>
                        <strong>Label</strong>
                        <small>each control</small>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                    <span>
                        <b>03</b>
                        <strong>Validate</strong>
                        <small>with useful feedback</small>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                    <span>
                        <b>04</b>
                        <strong>Submit</strong>
                        <small>to a real destination</small>
                    </span>
                </div>
            </section>

            <section className={styles.controlSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>THE BOOTSTRAP FORM TOOLKIT</p>
                        <h2>Choose a class that matches the type of control.</h2>
                    </div>
                    <p>
                        Bootstrap styles native controls. Keep semantic HTML and give the same
                        control its correct type, name, and label.
                    </p>
                </div>
                <div className={styles.controlGrid}>
                    <article>
                        <span className={styles.controlIcon}>
                            <FiFileText aria-hidden="true" />
                        </span>
                        <b>Text input</b>
                        <code>.form-control</code>
                        <p>Text, email, password, date, file, and textarea fields.</p>
                    </article>
                    <article>
                        <span className={styles.controlIcon}>
                            <FiLayers aria-hidden="true" />
                        </span>
                        <b>Choice list</b>
                        <code>.form-select</code>
                        <p>A native select menu for choosing one option from a list.</p>
                    </article>
                    <article>
                        <span className={styles.controlIcon}>
                            <FiCheck aria-hidden="true" />
                        </span>
                        <b>Checks and radios</b>
                        <code>.form-check</code>
                        <p>Checkboxes and radio buttons for opt-ins and choices.</p>
                    </article>
                    <article>
                        <span className={styles.controlIcon}>
                            <FiArrowRight aria-hidden="true" />
                        </span>
                        <b>Range input</b>
                        <code>.form-range</code>
                        <p>A slider for selecting a value from a defined range.</p>
                    </article>
                </div>
                <div className={styles.subtopicLinks}>
                    <span>Explore each control</span>
                    <NavLink to="/forms/form-controls">
                        Form controls <FiArrowRight aria-hidden="true" />
                    </NavLink>
                    <NavLink to="/forms/select">
                        Select <FiArrowRight aria-hidden="true" />
                    </NavLink>
                    <NavLink to="/forms/checks-and-radios">
                        Checks and radios <FiArrowRight aria-hidden="true" />
                    </NavLink>
                    <NavLink to="/forms/range">
                        Range <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </div>
            </section>

            <section className={styles.starterSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>A FIRST FORM</p>
                        <h2>Pair a label, an email field, and a submit button.</h2>
                    </div>
                    <p>
                        Use matching for and id values. The browser can then focus the field when
                        its label is clicked.
                    </p>
                </div>
                <div className={styles.starterGrid}>
                    <div className={styles.livePreview}>
                        <span className={styles.previewLabel}>SUBSCRIPTION FORM</span>
                        <form
                            aria-label="Example subscription form"
                            onSubmit={(event) => event.preventDefault()}
                        >
                            <div>
                                <label htmlFor="subscribe-email">Email address</label>
                                <input
                                    id="subscribe-email"
                                    type="email"
                                    placeholder="you@example.com"
                                    aria-describedby="subscribe-help"
                                />
                                <small id="subscribe-help">
                                    Get a short monthly product update.
                                </small>
                            </div>
                            <button type="button">
                                Subscribe <FiArrowRight aria-hidden="true" />
                            </button>
                        </form>
                        <p>
                            <FiCheck aria-hidden="true" /> This is a visual demo. A real form needs
                            a working submission endpoint.
                        </p>
                    </div>
                    <CodeBlock label="Small, labeled form">{starterExample}</CodeBlock>
                </div>
                <div className={styles.ruleNote}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        The <code>name</code> attribute identifies the submitted value. The{" "}
                        <code>id</code> connects a label to a control. They often match, but they
                        serve separate purposes.
                    </p>
                </div>
            </section>

            <section className={styles.guidanceSection}>
                <div className={styles.guidanceCopy}>
                    <p className={styles.eyebrow}>HELPFUL DETAILS, NOT EXTRA NOISE</p>
                    <h2>Use instructions and required fields with care.</h2>
                    <p>
                        Bootstrap's <code>.form-text</code> can style short help text. Connect it
                        with <code>aria-describedby</code> so assistive technology can announce it
                        with the related field.
                    </p>
                    <div className={styles.guidanceList}>
                        <div>
                            <FiCheck aria-hidden="true" />
                            <span>
                                <b>Be specific</b>
                                <small>
                                    “Use the email you check most” is more useful than “Enter a
                                    value.”
                                </small>
                            </span>
                        </div>
                        <div>
                            <FiCheck aria-hidden="true" />
                            <span>
                                <b>Show required status</b>
                                <small>
                                    Use the required attribute and explain required fields clearly.
                                </small>
                            </span>
                        </div>
                        <div>
                            <FiCheck aria-hidden="true" />
                            <span>
                                <b>Keep optional fields optional</b>
                                <small>
                                    Only collect details that help complete the user's task.
                                </small>
                            </span>
                        </div>
                    </div>
                </div>
                <CodeBlock label="Associate help text with a field">
                    {[
                        '<label for="workEmail" class="form-label">Work email</label>',
                        '<input type="email" class="form-control"',
                        '       id="workEmail" name="email"',
                        '       aria-describedby="emailHelp" required>',
                        '<div class="form-text" id="emailHelp">',
                        "  We will send the receipt to this address.",
                        "</div>",
                    ].join("\n")}
                </CodeBlock>
            </section>

            <section className={styles.layoutSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>LAYOUT AND SPACING</p>
                        <h2>Use the grid when fields belong side by side.</h2>
                    </div>
                    <p>
                        Keep fields stacked when that is easier to scan. For compact groups,
                        Bootstrap's grid and gutters create responsive columns.
                    </p>
                </div>
                <div className={styles.layoutGrid}>
                    <CodeBlock label="Responsive two-column form">
                        {[
                            '<form class="row g-3">',
                            '  <div class="col-md-6">',
                            '    <label for="firstName" class="form-label">First name</label>',
                            '    <input class="form-control" id="firstName" name="firstName">',
                            "  </div>",
                            '  <div class="col-md-6">',
                            '    <label for="lastName" class="form-label">Last name</label>',
                            '    <input class="form-control" id="lastName" name="lastName">',
                            "  </div>",
                            '  <div class="col-12">',
                            '    <button class="btn btn-primary" type="submit">Save profile</button>',
                            "  </div>",
                            "</form>",
                        ].join("\n")}
                    </CodeBlock>
                    <div className={styles.layoutPreview}>
                        <span className={styles.previewLabel}>SMALL SCREEN TO WIDE SCREEN</span>
                        <div className={styles.breakpointCard}>
                            <small>SMALL</small>
                            <div>
                                <i />
                                <i />
                            </div>
                            <p>One column by default</p>
                        </div>
                        <div className={styles.breakpointCard}>
                            <small>MEDIUM AND UP</small>
                            <div>
                                <i />
                                <i />
                            </div>
                            <p>
                                Two columns at <code>md</code>
                            </p>
                        </div>
                        <div className={styles.gridEquation}>
                            <b>row</b>
                            <span>+</span>
                            <b>g-3</b>
                            <span>+</span>
                            <b>col-md-6</b>
                        </div>
                    </div>
                </div>
                <div className={styles.subtopicLinks}>
                    <span>Continue with form layout</span>
                    <NavLink to="/forms/form-layout">
                        Form layout <FiArrowRight aria-hidden="true" />
                    </NavLink>
                    <NavLink to="/layout/grid-system">
                        Bootstrap grid <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </div>
            </section>

            <section className={styles.fullExampleSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>PUT THE PIECES TOGETHER</p>
                        <h2>A small contact form with clear choices.</h2>
                    </div>
                    <p>
                        This form combines text input, a select, a textarea, and an optional
                        checkbox. Each control has a label and a useful name.
                    </p>
                </div>
                <CodeBlock label="Contact form structure">{completeExample}</CodeBlock>
                <div className={styles.noteGrid}>
                    <article>
                        <b>action</b>
                        <p>The URL that receives the form submission.</p>
                    </article>
                    <article>
                        <b>method</b>
                        <p>The HTTP method used when the browser sends the form.</p>
                    </article>
                    <article>
                        <b>type</b>
                        <p>Helps the browser provide an appropriate input experience.</p>
                    </article>
                    <article>
                        <b>required</b>
                        <p>Uses built-in browser constraints before submitting.</p>
                    </article>
                </div>
            </section>

            <section className={styles.accessibilitySection}>
                <div className={styles.accessibilityIcon}>
                    <FiLock aria-hidden="true" />
                </div>
                <div>
                    <p className={styles.eyebrow}>ACCESSIBILITY CHECK</p>
                    <h2>A styled control still needs a label and keyboard focus.</h2>
                    <p>
                        Use a real <code>&lt;label&gt;</code>, visible focus indicators, meaningful
                        button text, and clear error messages. Placeholder text is an example value,
                        not a replacement for a label.
                    </p>
                </div>
                <ul>
                    <li>
                        <FiCheck aria-hidden="true" /> Label each input
                    </li>
                    <li>
                        <FiCheck aria-hidden="true" /> Group related choices with fieldset and
                        legend
                    </li>
                    <li>
                        <FiCheck aria-hidden="true" /> Explain how to fix an invalid value
                    </li>
                </ul>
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
                            <span>01</span> Which class styles a text input?
                        </summary>
                        <p>
                            <b>Answer:</b> Use <code>.form-control</code> on text-like inputs and
                            textareas.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>02</span> Which class styles a native select?
                        </summary>
                        <p>
                            <b>Answer:</b> Use <code>.form-select</code> on the{" "}
                            <code>&lt;select&gt;</code> element.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>03</span> Why should every field have a label?
                        </summary>
                        <p>
                            <b>Answer:</b> A label tells everyone what information belongs in the
                            field and gives assistive technology its accessible name. Matching the
                            label's <code>for</code> with the control's <code>id</code> also makes
                            the label clickable.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>04</span> What is the difference between id and name?
                        </summary>
                        <p>
                            <b>Answer:</b> The <code>id</code> uniquely identifies an element in the
                            page and connects its label. The <code>name</code> identifies the value
                            in submitted form data.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>05</span> How can help text be announced with its control?
                        </summary>
                        <p>
                            <b>Answer:</b> Give the help text an <code>id</code> and reference that
                            id from the control's <code>aria-describedby</code> attribute.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>06</span> Which Bootstrap class can add spacing between fields?
                        </summary>
                        <p>
                            <b>Answer:</b> A wrapper with a spacing utility such as{" "}
                            <code>.mb-3</code> is a common choice. For grid layouts, use gutters
                            such as <code>.row.g-3</code>.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>07</span> Is placeholder text a substitute for a label?
                        </summary>
                        <p>
                            <b>Answer:</b> No. A placeholder can show an example, but it can
                            disappear while typing and often has lower contrast. Keep a visible
                            label.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>08</span> What does the required attribute do?
                        </summary>
                        <p>
                            <b>Answer:</b> It tells the browser that a value is required before a
                            normal form submission can proceed. Your server must still validate
                            submitted data.
                        </p>
                    </details>
                </div>
            </section>

            <section className={styles.challengeSection}>
                <div className={styles.challengeHeader}>
                    <div>
                        <p className={styles.eyebrow}>MINI CHALLENGE</p>
                        <h2>Build a simple event registration form.</h2>
                        <p>
                            Ask for a name, email, session preference, and optional updates. Include
                            labels, names, useful types, and a submit button.
                        </p>
                    </div>
                    <div className={styles.challengeIcon}>
                        <FiFileText aria-hidden="true" />
                    </div>
                </div>
                <CodeBlock label="One possible answer">
                    {[
                        '<form action="/register" method="post">',
                        '  <div class="mb-3">',
                        '    <label for="attendeeName" class="form-label">Name</label>',
                        '    <input class="form-control" id="attendeeName"',
                        '           name="name" autocomplete="name" required>',
                        "  </div>",
                        '  <div class="mb-3">',
                        '    <label for="attendeeEmail" class="form-label">Email</label>',
                        '    <input class="form-control" type="email" id="attendeeEmail"',
                        '           name="email" autocomplete="email" required>',
                        "  </div>",
                        '  <div class="mb-3">',
                        '    <label for="session" class="form-label">Session</label>',
                        '    <select class="form-select" id="session" name="session" required>',
                        '      <option value="">Choose a session</option>',
                        '      <option value="design">Design systems</option>',
                        '      <option value="accessibility">Accessible interfaces</option>',
                        "    </select>",
                        "  </div>",
                        '  <button class="btn btn-primary" type="submit">Register</button>',
                        "</form>",
                    ].join("\n")}
                </CodeBlock>
                <p className={styles.challengeNote}>
                    <FiCheck aria-hidden="true" /> Each control has a visible label, a submitted
                    name, and an appropriate control type.
                </p>
            </section>

            <section className={styles.topicMapSection}>
                <div>
                    <p className={styles.eyebrow}>FOLLOW THE FORM TOPIC MAP</p>
                    <h2>Learn each part in a focused lesson.</h2>
                    <p>
                        The overview introduced the pieces. Continue with individual control types,
                        layout, and feedback.
                    </p>
                </div>
                <div className={styles.topicMap}>
                    <NavLink to="/forms/form-controls">
                        <b>01</b>
                        <span>
                            <strong>Form controls</strong>
                            <small>Inputs and textareas</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                    <NavLink to="/forms/select">
                        <b>02</b>
                        <span>
                            <strong>Select</strong>
                            <small>Native option menus</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                    <NavLink to="/forms/checks-and-radios">
                        <b>03</b>
                        <span>
                            <strong>Checks and radios</strong>
                            <small>Choices and opt-ins</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                    <NavLink to="/forms/range">
                        <b>04</b>
                        <span>
                            <strong>Range</strong>
                            <small>Choose from a numeric scale</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                    <NavLink to="/forms/input-group">
                        <b>05</b>
                        <span>
                            <strong>Input group</strong>
                            <small>Attach labels and addons</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                    <NavLink to="/forms/floating-labels">
                        <b>06</b>
                        <span>
                            <strong>Floating labels</strong>
                            <small>Compact label treatment</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                    <NavLink to="/forms/form-layout">
                        <b>07</b>
                        <span>
                            <strong>Form layout</strong>
                            <small>Arrange responsive fields</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                    <NavLink to="/forms/validation">
                        <b>08</b>
                        <span>
                            <strong>Validation</strong>
                            <small>Show useful input feedback</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </div>
            </section>

            <section className={styles.referenceSection}>
                <div>
                    <p className={styles.eyebrow}>KEEP LEARNING</p>
                    <h2>Official form references</h2>
                    <p>
                        Use the Bootstrap documentation when you need complete class options and
                        browser behavior details.
                    </p>
                </div>
                <div className={styles.referenceLinks}>
                    <a
                        href="https://getbootstrap.com/docs/5.3/forms/overview/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Forms overview <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/forms/form-control/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Form controls <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/forms/validation/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Validation <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/forms/layout/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Form layout <FiExternalLink aria-hidden="true" />
                    </a>
                </div>
            </section>

            <nav className={styles.pageNavigation} aria-label="Lesson navigation">
                <NavLink to="/content/figures" className={styles.previousLink}>
                    <span>PREVIOUS TOPIC</span>
                    <b>
                        <FiArrowRight aria-hidden="true" /> Figures
                    </b>
                </NavLink>
                <NavLink to="/forms/form-controls" className={styles.nextLink}>
                    <span>NEXT TOPIC</span>
                    <b>
                        Form controls <FiArrowRight aria-hidden="true" />
                    </b>
                </NavLink>
            </nav>
        </div>
    </article>
);

export default FormsOverview;
