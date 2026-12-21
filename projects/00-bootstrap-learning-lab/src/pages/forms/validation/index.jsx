import { useRef, useState } from "react";
import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiInfo,
    FiShield,
    FiAlertCircle,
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

const nativeCode = [
    "<form>",
    '  <label for="email" class="form-label">Email</label>',
    '  <input type="email" class="form-control" id="email"',
    "         required>",
    '  <button type="submit">Continue</button>',
    "</form>",
].join("\n");

const customCode = [
    '<form class="needs-validation" novalidate>',
    '  <label for="email" class="form-label">Email</label>',
    '  <input type="email" class="form-control" id="email" required>',
    '  <div class="invalid-feedback">',
    "    Enter a valid email address.",
    "  </div>",
    '  <button type="submit">Continue</button>',
    "</form>",
    "",
    "// On submit, check form.checkValidity(), then add",
    "// was-validated to the form to show Bootstrap styles.",
].join("\n");

const serverCode = [
    '<label for="username" class="form-label">Username</label>',
    '<input class="form-control is-invalid" id="username"',
    '       aria-describedby="username-error" required>',
    '<div class="invalid-feedback" id="username-error">',
    "  This username is already in use. Choose another.",
    "</div>",
].join("\n");

const patternCode = [
    '<label for="postal-code" class="form-label">Postal code</label>',
    '<input class="form-control" id="postal-code"',
    '       pattern="[0-9]{6}" inputmode="numeric"',
    '       aria-describedby="postal-hint" required>',
    '<div class="form-text" id="postal-hint">',
    "  Enter six digits.",
    "</div>",
].join("\n");

const exercises = [
    {
        title: "Make an email field required and check its format",
        answer: 'Use type="email" and the required attribute. The browser checks that a value is present and resembles an email address. Give it a visible label and provide a helpful error message when invalid.',
    },
    {
        title: "Show Bootstrap custom styles after a submit attempt",
        answer: "Add novalidate to the form to suppress browser popup feedback, use JavaScript to check form.checkValidity(), then add was-validated to the form. This activates Bootstrap valid and invalid pseudo-class styles. Keep in mind Bootstrap warns that client-side custom validation styles and tooltips are not currently accessible to all assistive technologies.",
    },
    {
        title: "Connect an error message to the matching field",
        answer: "Give the error element a unique id, such as phone-error, and include that id in the input aria-describedby value. If there is help text too, aria-describedby can list both ids separated by a space.",
    },
    {
        title: "Mark a field invalid when the server rejects its value",
        answer: "Add is-invalid to that field and show an invalid-feedback element with a specific explanation. This server-side pattern does not need a was-validated parent. Connect the message with aria-describedby.",
    },
    {
        title: "Require the user to accept terms",
        answer: "Use a checkbox with required, an id, and a visible label whose for value matches. Place the invalid feedback near the checkbox and connect it with aria-describedby when it appears.",
    },
];

const Validation = () => {
    const formRef = useRef(null);
    const [attempted, setAttempted] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();
        setAttempted(true);
        setSubmitted(Boolean(formRef.current?.checkValidity()));
    };

    const clearSubmitted = () => setSubmitted(false);

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/forms">Forms</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Validation</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiShield aria-hidden="true" /> FORMS / 09
                        </p>
                        <h1>Help people fix a form before they send it.</h1>
                        <p className={styles.heroText}>
                            Validation checks whether a field meets the rules for submitting a form.
                            Start with HTML constraints such as required and type, then choose
                            browser feedback or server-provided Bootstrap styles that explain what
                            needs to change.
                        </p>
                        <div className={styles.heroActions}>
                            <a href="#validation-basics" className={styles.primaryAction}>
                                Explore validation <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/forms/validation/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="A field is checked, an error is explained, and the user can correct it"
                    >
                        <div className={styles.visualTop}>
                            <span>VALIDATION FLOW</span>
                            <span>CHECK THEN GUIDE</span>
                        </div>
                        <div className={styles.validationFlow}>
                            <span>
                                <i>01</i>
                                <b>Check value</b>
                                <small>required and format</small>
                            </span>
                            <FiArrowRight aria-hidden="true" />
                            <span className={styles.invalidStep}>
                                <i>
                                    <FiAlertCircle aria-hidden="true" />
                                </i>
                                <b>Explain issue</b>
                                <small>clear next action</small>
                            </span>
                            <FiArrowRight aria-hidden="true" />
                            <span>
                                <i>
                                    <FiCheck aria-hidden="true" />
                                </i>
                                <b>Correct value</b>
                                <small>try again</small>
                            </span>
                        </div>
                        <p>
                            <FiInfo aria-hidden="true" /> Validation should help a person recover,
                            not just show a red border.
                        </p>
                    </div>
                </header>

                <section className={styles.introSection} id="validation-basics">
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE PURPOSE</p>
                        <h2>Catch a problem and explain the next useful step.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            HTML has built-in constraints such as <code>required</code>,
                            <code> type="email"</code>, <code>min</code>, <code>max</code>, and
                            <code> pattern</code>. Browsers can check these rules before a form is
                            submitted.
                        </p>
                        <p>
                            Bootstrap styles valid and invalid controls. Add a specific message that
                            tells people how to fix the issue. Client-side checks improve feedback,
                            but the server must validate submitted data too.
                        </p>
                    </div>
                    <div className={styles.anatomy}>
                        <span>
                            <b>constraint</b>
                            <small>what is allowed</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>validation result</b>
                            <small>valid or invalid</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>actionable feedback</b>
                            <small>what to do next</small>
                        </span>
                    </div>
                </section>

                <section className={styles.nativeSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / BROWSER VALIDATION</p>
                            <h2>Use HTML constraints for a strong, simple starting point.</h2>
                        </div>
                        <p>
                            The browser prevents invalid submission and presents its own message.
                            Browser messages vary by browser and operating system, and their
                            appearance cannot be styled with CSS.
                        </p>
                    </div>
                    <div className={styles.nativeGrid}>
                        <form
                            className={styles.nativePreview}
                            onSubmit={(event) => event.preventDefault()}
                        >
                            <span className={styles.previewLabel}>TRY THE REQUIRED EMAIL</span>
                            <label className="form-label" htmlFor="native-email">
                                Email address
                            </label>
                            <input
                                className="form-control"
                                type="email"
                                id="native-email"
                                placeholder="name@example.com"
                                required
                            />
                            <button className="btn btn-primary" type="submit">
                                Continue
                            </button>
                            <small>Try submitting an empty value or an invalid email format.</small>
                        </form>
                        <CodeBlock label="Native browser constraints">{nativeCode}</CodeBlock>
                    </div>
                    <div className={styles.infoStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Use the correct input type for each value. For example,{" "}
                            <code>type="email"</code> enables email format checks and a
                            mobile-friendly keyboard, while <code>required</code> rejects an empty
                            value.
                        </p>
                    </div>
                </section>

                <section className={styles.customSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / BOOTSTRAP CLIENT-SIDE STYLES</p>
                            <h2>Activate custom feedback after someone tries to submit.</h2>
                        </div>
                        <p>
                            Add was-validated after the submit attempt to style controls using their
                            valid or invalid state. The live panel demonstrates the pattern and
                            checks native constraints.
                        </p>
                    </div>
                    <div className={styles.customGrid}>
                        <form
                            ref={formRef}
                            className={`needs-validation ${attempted ? "was-validated" : ""}`}
                            noValidate
                            onSubmit={handleSubmit}
                            onChange={clearSubmitted}
                        >
                            <div className="mb-3">
                                <label className="form-label" htmlFor="live-name">
                                    Your name
                                </label>
                                <input
                                    className="form-control"
                                    id="live-name"
                                    required
                                    aria-describedby="live-name-help live-name-error"
                                />
                                <div className="form-text" id="live-name-help">
                                    Enter the name you want people to see.
                                </div>
                                <div className="invalid-feedback" id="live-name-error">
                                    Please enter your name.
                                </div>
                                <div className="valid-feedback">Looks good.</div>
                            </div>
                            <div className="mb-3">
                                <label className="form-label" htmlFor="live-email">
                                    Email address
                                </label>
                                <input
                                    className="form-control"
                                    type="email"
                                    id="live-email"
                                    required
                                    aria-describedby="live-email-error"
                                />
                                <div className="invalid-feedback" id="live-email-error">
                                    Enter an email address such as maya@example.com.
                                </div>
                            </div>
                            <div className="form-check mb-3">
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id="live-terms"
                                    required
                                    aria-describedby="live-terms-error"
                                />
                                <label className="form-check-label" htmlFor="live-terms">
                                    I agree to the terms
                                </label>
                                <div className="invalid-feedback" id="live-terms-error">
                                    Select this box to continue.
                                </div>
                            </div>
                            <button className="btn btn-primary" type="submit">
                                Check form
                            </button>
                            {submitted && (
                                <p className={styles.successMessage} role="status">
                                    <FiCheck aria-hidden="true" /> The form passes its browser
                                    constraints in this demo.
                                </p>
                            )}
                        </form>
                        <CodeBlock label="Custom feedback needs submit handling">
                            {customCode}
                        </CodeBlock>
                    </div>
                    <div className={styles.warningStrip}>
                        <FiAlertCircle aria-hidden="true" />
                        <p>
                            <strong>Accessibility note:</strong> Bootstrap warns that its custom
                            client-side validation styles and tooltips are not currently exposed
                            accessibly to all assistive technologies. Use native browser validation
                            or server-side feedback for production unless you add a tested
                            accessible error experience.
                        </p>
                    </div>
                </section>

                <section className={styles.serverSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / SERVER-SIDE FEEDBACK</p>
                            <h2>Show the result returned by your trusted validation logic.</h2>
                        </div>
                        <p>
                            When the server rejects a value, use is-invalid or is-valid directly on
                            the control. Pair the state with a message that is programmatically
                            associated with that field.
                        </p>
                    </div>
                    <div className={styles.serverGrid}>
                        <div className={styles.serverPreview}>
                            <span className={styles.previewLabel}>USERNAME ALREADY TAKEN</span>
                            <label className="form-label" htmlFor="server-username">
                                Username
                            </label>
                            <div className="input-group has-validation">
                                <span className="input-group-text">@</span>
                                <input
                                    className="form-control is-invalid"
                                    id="server-username"
                                    defaultValue="maya"
                                    aria-describedby="server-username-error"
                                />
                                <div className="invalid-feedback" id="server-username-error">
                                    That name is in use. Try adding a number.
                                </div>
                            </div>
                            <p>
                                Server feedback should preserve the entered value so it can be
                                corrected.
                            </p>
                        </div>
                        <CodeBlock label="Attach server error to its field">{serverCode}</CodeBlock>
                    </div>
                    <div className={styles.infoStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            On an input group with feedback, add <code>has-validation</code> to the
                            group. The error message should describe how to resolve the problem, not
                            only say “invalid”.
                        </p>
                    </div>
                </section>

                <section className={styles.constraintsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / COMMON HTML CONSTRAINTS</p>
                            <h2>Choose a rule that matches the data.</h2>
                        </div>
                        <p>
                            Native attributes provide quick feedback and expose useful input
                            semantics to browsers and assistive technology.
                        </p>
                    </div>
                    <div className={styles.constraintGrid}>
                        <article>
                            <code>required</code>
                            <b>Must contain a value</b>
                            <p>Use when a field is necessary to complete the task.</p>
                        </article>
                        <article>
                            <code>type="email"</code>
                            <b>Email-shaped value</b>
                            <p>Checks a basic email format, not whether the mailbox exists.</p>
                        </article>
                        <article>
                            <code>minlength</code>
                            <b>Minimum text length</b>
                            <p>For example, require at least eight characters in a password.</p>
                        </article>
                        <article>
                            <code>pattern</code>
                            <b>Match an expected shape</b>
                            <p>Use a carefully tested regular expression and explain its format.</p>
                        </article>
                    </div>
                    <div className={styles.patternGrid}>
                        <div className={styles.patternPreview}>
                            <label className="form-label" htmlFor="postal-demo">
                                Six-digit postal code
                            </label>
                            <input
                                className="form-control"
                                id="postal-demo"
                                pattern="[0-9]{6}"
                                inputMode="numeric"
                                placeholder="560001"
                                aria-describedby="postal-demo-hint"
                            />
                            <div className="form-text" id="postal-demo-hint">
                                Enter exactly six digits.
                            </div>
                        </div>
                        <CodeBlock label="Pattern with a human-readable hint">
                            {patternCode}
                        </CodeBlock>
                    </div>
                </section>

                <section className={styles.feedbackSection}>
                    <div className={styles.feedbackHeading}>
                        <p className={styles.eyebrow}>WRITE HELPFUL FEEDBACK</p>
                        <h2>A good error points to a repair.</h2>
                    </div>
                    <div className={styles.feedbackCompare}>
                        <article className={styles.weakFeedback}>
                            <span>VAGUE</span>
                            <b>Invalid input</b>
                            <p>The user still has to guess what went wrong.</p>
                        </article>
                        <FiArrowRight aria-hidden="true" />
                        <article className={styles.strongFeedback}>
                            <span>USEFUL</span>
                            <b>Enter a six-digit postal code.</b>
                            <p>The expected format is specific and tells the person what to do.</p>
                        </article>
                    </div>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.practiceHeader}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your validation choices.</h2>
                            <p>
                                Try to identify the constraint and feedback association before
                                expanding the answer.
                            </p>
                        </div>
                        <span className={styles.practiceCount}>05 EXERCISES</span>
                    </div>
                    <div className={styles.exerciseList}>
                        {exercises.map((exercise, index) => (
                            <details key={exercise.title}>
                                <summary>
                                    <span>{String(index + 1).padStart(2, "0")}</span>
                                    {exercise.title}
                                </summary>
                                <p>
                                    <strong>Answer:</strong> {exercise.answer}
                                </p>
                            </details>
                        ))}
                    </div>
                </section>

                <section className={styles.challengeSection}>
                    <div className={styles.challengeHeader}>
                        <div>
                            <p className={styles.eyebrow}>CHALLENGE / BUILD A RELIABLE SIGNUP</p>
                            <h2>Validate a short account creation form.</h2>
                            <p>
                                Add a required name, an email field, a password with a minimum
                                length, and a terms checkbox. Give every control a connected label.
                                Provide specific error messages and connect each message with
                                aria-describedby. Use client-side validation to improve the
                                interaction, then repeat the checks on the server before saving.
                            </p>
                        </div>
                        <span className={styles.challengeIcon}>
                            <FiCode aria-hidden="true" />
                        </span>
                    </div>
                    <CodeBlock label="Challenge solution: core constraints">
                        {[
                            '<label for="signup-email" class="form-label">Email</label>',
                            '<input type="email" class="form-control" id="signup-email"',
                            '       required aria-describedby="signup-email-error">',
                            '<div class="invalid-feedback" id="signup-email-error">',
                            "  Enter a valid email address.",
                            "</div>",
                            "",
                            '<label for="signup-password" class="form-label">Password</label>',
                            '<input type="password" class="form-control" id="signup-password"',
                            '       minlength="8" required',
                            '       aria-describedby="signup-password-hint">',
                            '<div class="form-text" id="signup-password-hint">',
                            "  Use at least eight characters.",
                            "</div>",
                        ].join("\n")}
                    </CodeBlock>
                    <p className={styles.challengeNote}>
                        <FiCheck aria-hidden="true" /> Never rely on browser checks alone to protect
                        accounts or stored data.
                    </p>
                </section>

                <section className={styles.referenceSection}>
                    <div>
                        <p className={styles.eyebrow}>KEEP LEARNING</p>
                        <h2>Read the Bootstrap validation notes before choosing a pattern.</h2>
                        <p>
                            The official guide explains browser defaults, Bootstrap styles,
                            server-side classes, supported elements, and accessibility limitations.
                        </p>
                    </div>
                    <div className={styles.referenceLinks}>
                        <a
                            href="https://getbootstrap.com/docs/5.3/forms/validation/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Validation docs <FiExternalLink aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/forms/overview/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Forms overview <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </section>

                <nav className={styles.pageNavigation} aria-label="Forms topic navigation">
                    <NavLink to="/forms/layout" className={styles.previousLink}>
                        <span>PREVIOUS TOPIC</span>
                        <b>
                            <FiArrowRight aria-hidden="true" /> Form layout
                        </b>
                    </NavLink>
                    <NavLink to="/forms" className={styles.nextLink}>
                        <span>FORMS SECTION</span>
                        <b>
                            Forms overview <FiArrowRight aria-hidden="true" />
                        </b>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default Validation;
