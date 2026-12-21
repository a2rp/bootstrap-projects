import { useState } from "react";
import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiInfo,
    FiLayers,
    FiType,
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
    '<div class="form-floating">',
    '  <input type="email" class="form-control"',
    '         id="email" placeholder="name@example.com">',
    '  <label for="email">Email address</label>',
    "</div>",
].join("\n");

const textareaCode = [
    '<div class="form-floating">',
    '  <textarea class="form-control"',
    '            placeholder="Write your message"',
    '            id="message"></textarea>',
    '  <label for="message">Your message</label>',
    "</div>",
].join("\n");

const selectCode = [
    '<div class="form-floating">',
    '  <select class="form-select" id="plan">',
    '    <option selected value="">Choose a plan</option>',
    '    <option value="starter">Starter</option>',
    '    <option value="team">Team</option>',
    "  </select>",
    '  <label for="plan">Choose a plan</label>',
    "</div>",
].join("\n");

const groupCode = [
    '<div class="input-group">',
    '  <span class="input-group-text">@</span>',
    '  <div class="form-floating">',
    '    <input class="form-control" id="username"',
    '           placeholder="Username">',
    '    <label for="username">Username</label>',
    "  </div>",
    "</div>",
].join("\n");

const validationCode = [
    '<form class="needs-validation" novalidate>',
    '  <div class="form-floating">',
    '    <input type="email" class="form-control is-invalid"',
    '           id="email" placeholder="name@example.com" required>',
    '    <label for="email">Email address</label>',
    '    <div class="invalid-feedback">',
    "      Enter a valid email address.",
    "    </div>",
    "  </div>",
    "</form>",
].join("\n");

const exercises = [
    {
        title: "Build a floating label for a full name field",
        answer: "Wrap a text input and label in form-floating. Put the input first, give it an id such as full-name, add a non-empty placeholder such as Your name, then set the label for value to full-name.",
    },
    {
        title: "Why does the input need a placeholder if the label is visible?",
        answer: "Bootstrap uses the placeholder-shown CSS state to know when an empty input should show its label in the resting position. The placeholder text itself is visually hidden by the floating-label styling, but the attribute must have a non-empty value.",
    },
    {
        title: "Create a floating label for a message textarea",
        answer: "Use textarea with class form-control, a non-empty placeholder, an id, and a matching label after the textarea. To make it taller, set an explicit height in CSS instead of relying on rows.",
    },
    {
        title: "Add a floating label to a select menu",
        answer: "Use form-select on the select, place the select before its label inside form-floating, and connect them with matching id and for values. Floating labels support standard single selects, not size or multiple selects.",
    },
    {
        title: "Show validation feedback below a floating input",
        answer: "Add is-invalid to the form-control and place invalid-feedback after the label inside form-floating. In a real form, set the invalid class and feedback based on actual validation state, and make the message specific.",
    },
];

const FloatingLabels = () => {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [plan, setPlan] = useState("starter");
    const [username, setUsername] = useState("learn-by-doing");

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/forms">Forms</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Floating labels</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiType aria-hidden="true" /> FORMS / 07
                        </p>
                        <h1>Keep the label visible as people type.</h1>
                        <p className={styles.heroText}>
                            Floating labels place a compact label inside a form control. When the
                            field is empty, it rests in the input. When a person focuses or fills
                            the field, it moves above the entered value.
                        </p>
                        <div className={styles.heroActions}>
                            <a href="#floating-basics" className={styles.primaryAction}>
                                Explore floating labels <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/forms/floating-labels/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Floating label moves above text after a value is entered"
                    >
                        <div className={styles.visualTop}>
                            <span>LABEL POSITION</span>
                            <span>EMPTY TO FILLED</span>
                        </div>
                        <div className={styles.floatDemo}>
                            <span className={styles.floatLabel}>Email address</span>
                            <strong>hello@example.com</strong>
                            <span className={styles.focusMark} />
                        </div>
                        <div className={styles.floatSteps}>
                            <span>resting label</span>
                            <FiArrowRight aria-hidden="true" />
                            <span>value entered</span>
                            <FiArrowRight aria-hidden="true" />
                            <span>label floats</span>
                        </div>
                        <p>
                            <FiCheck aria-hidden="true" /> The field stays identified after typing
                            begins.
                        </p>
                    </div>
                </header>

                <section className={styles.introSection} id="floating-basics">
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>A floating label saves room while keeping a field name in view.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            Add <code>.form-floating</code> to a wrapper around one supported
                            control and its label. Bootstrap moves the label with CSS when the
                            control is focused or has a value.
                        </p>
                        <p>
                            A floating label is still a real HTML label. Connect it to the control
                            with matching <code>for</code> and <code>id</code> values. The
                            placeholder is a technical requirement for text inputs, not the label
                            people should rely on.
                        </p>
                    </div>
                    <div className={styles.anatomy}>
                        <span>
                            <b>form-floating</b>
                            <small>positioning wrapper</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>control first</b>
                            <small>input, textarea, or select</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>label after</b>
                            <small>linked with id and for</small>
                        </span>
                    </div>
                </section>

                <section className={styles.basicSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / BASIC TEXT INPUT</p>
                            <h2>Put the control before its label.</h2>
                        </div>
                        <p>
                            For text inputs, a non-empty placeholder is required. Bootstrap uses the
                            placeholder state to tell when an empty control should show its label in
                            the resting position.
                        </p>
                    </div>
                    <div className={styles.basicGrid}>
                        <div className={styles.livePreview}>
                            <span className={styles.previewLabel}>LIVE EMAIL FIELD</span>
                            <div className="form-floating">
                                <input
                                    className="form-control"
                                    type="email"
                                    id="demo-email"
                                    placeholder="name@example.com"
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                />
                                <label htmlFor="demo-email">Email address</label>
                            </div>
                            <p className={styles.previewNote}>
                                {email
                                    ? `Current value: ${email}`
                                    : "Click the field and type. Its label moves above the value."}
                            </p>
                        </div>
                        <CodeBlock label="Text input with a floating label">{basicCode}</CodeBlock>
                    </div>
                    <div className={styles.infoStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            The placeholder text is not the visible label. Keep it short and useful,
                            and keep the actual <code>label</code> element so the field remains
                            properly named.
                        </p>
                    </div>
                </section>

                <section className={styles.controlsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / TEXTAREA AND SELECT</p>
                            <h2>Use floating labels with other supported controls.</h2>
                        </div>
                        <p>
                            Textareas use form-control. Single select menus use form-select. Give
                            each a connected label and a unique id.
                        </p>
                    </div>
                    <div className={styles.controlGrid}>
                        <article className={styles.controlCard}>
                            <div className={styles.cardHeading}>
                                <span>MESSAGE</span>
                                <FiType aria-hidden="true" />
                            </div>
                            <div className="form-floating">
                                <textarea
                                    className="form-control"
                                    placeholder="Write a short message"
                                    id="demo-message"
                                    value={message}
                                    onChange={(event) => setMessage(event.target.value)}
                                />
                                <label htmlFor="demo-message">Your message</label>
                            </div>
                            <small>{message.length} characters typed</small>
                        </article>
                        <article className={styles.controlCard}>
                            <div className={styles.cardHeading}>
                                <span>PLAN SELECTOR</span>
                                <FiLayers aria-hidden="true" />
                            </div>
                            <div className="form-floating">
                                <select
                                    className="form-select"
                                    id="demo-plan"
                                    value={plan}
                                    onChange={(event) => setPlan(event.target.value)}
                                >
                                    <option value="">Choose a plan</option>
                                    <option value="starter">Starter</option>
                                    <option value="team">Team</option>
                                    <option value="studio">Studio</option>
                                </select>
                                <label htmlFor="demo-plan">Choose a plan</label>
                            </div>
                            <small>Selected plan: {plan || "none"}</small>
                        </article>
                    </div>
                    <div className={styles.codePair}>
                        <CodeBlock label="Textarea label">{textareaCode}</CodeBlock>
                        <CodeBlock label="Select label">{selectCode}</CodeBlock>
                    </div>
                    <div className={styles.infoStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            For a taller textarea, set a height in your stylesheet. Bootstrap's docs
                            recommend a CSS height instead of the <code>rows</code> attribute for
                            this layout.
                        </p>
                    </div>
                </section>

                <section className={styles.valueSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / PREFILLED AND DISABLED</p>
                            <h2>Existing values and unavailable fields still need clear labels.</h2>
                        </div>
                        <p>
                            A prefilled input starts with its label floated. A disabled control is
                            visible but cannot be focused or changed.
                        </p>
                    </div>
                    <div className={styles.valueGrid}>
                        <div className={styles.valuePreview}>
                            <span className={styles.previewLabel}>ACCOUNT DETAILS</span>
                            <div className="form-floating">
                                <input
                                    className="form-control"
                                    id="demo-prefilled"
                                    placeholder="Your display name"
                                    defaultValue="Aarav Sharma"
                                />
                                <label htmlFor="demo-prefilled">Display name</label>
                            </div>
                            <div className="form-floating">
                                <input
                                    className="form-control"
                                    id="demo-disabled"
                                    placeholder="Account ID"
                                    value="USR-2048"
                                    disabled
                                    readOnly
                                />
                                <label htmlFor="demo-disabled">Account ID</label>
                            </div>
                        </div>
                        <CodeBlock label="Prefilled and disabled controls">
                            {[
                                '<div class="form-floating">',
                                '  <input class="form-control" id="display-name"',
                                '         placeholder="Your display name"',
                                '         value="Aarav Sharma">',
                                '  <label for="display-name">Display name</label>',
                                "</div>",
                                '<div class="form-floating">',
                                '  <input class="form-control" id="account-id"',
                                '         placeholder="Account ID" value="USR-2048"',
                                "         disabled>",
                                '  <label for="account-id">Account ID</label>',
                                "</div>",
                            ].join("\n")}
                        </CodeBlock>
                    </div>
                </section>

                <section className={styles.groupSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / COMBINE WITH AN INPUT GROUP</p>
                            <h2>Use a floating label beside a short addon.</h2>
                        </div>
                        <p>
                            Wrap the addon and the form-floating control in an input-group. Keep the
                            field label inside its floating wrapper.
                        </p>
                    </div>
                    <div className={styles.groupGrid}>
                        <div className={styles.groupPreview}>
                            <span className={styles.previewLabel}>PUBLIC USERNAME</span>
                            <div className="input-group">
                                <span className="input-group-text">@</span>
                                <div className="form-floating">
                                    <input
                                        className="form-control"
                                        id="demo-username"
                                        placeholder="Username"
                                        value={username}
                                        onChange={(event) => setUsername(event.target.value)}
                                    />
                                    <label htmlFor="demo-username">Username</label>
                                </div>
                            </div>
                            <small>Profile name: @{username || "your-name"}</small>
                        </div>
                        <CodeBlock label="Floating label inside an input group">
                            {groupCode}
                        </CodeBlock>
                    </div>
                </section>

                <section className={styles.validationSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / VALIDATION FEEDBACK</p>
                            <h2>Show a specific message when a value needs attention.</h2>
                        </div>
                        <p>
                            Bootstrap validation styles work with floating labels. For an input
                            group, put feedback outside the form-floating wrapper but inside the
                            input-group.
                        </p>
                    </div>
                    <div className={styles.validationGrid}>
                        <div className={styles.validationPreview}>
                            <span className={styles.previewLabel}>INVALID EMAIL EXAMPLE</span>
                            <div className="form-floating">
                                <input
                                    className="form-control is-invalid"
                                    type="email"
                                    id="demo-invalid-email"
                                    placeholder="name@example.com"
                                    defaultValue="not-an-email"
                                    aria-describedby="demo-email-error"
                                />
                                <label htmlFor="demo-invalid-email">Email address</label>
                                <div className="invalid-feedback" id="demo-email-error">
                                    Enter an email such as name@example.com.
                                </div>
                            </div>
                        </div>
                        <CodeBlock label="Floating label with invalid feedback">
                            {validationCode}
                        </CodeBlock>
                    </div>
                </section>

                <section className={styles.rulesSection}>
                    <div className={styles.rulesHeading}>
                        <p className={styles.eyebrow}>REMEMBER THESE RULES</p>
                        <h2>Small markup details make the pattern work.</h2>
                    </div>
                    <div className={styles.ruleGrid}>
                        <article>
                            <span>01</span>
                            <b>Control comes first</b>
                            <p>
                                Place the input or textarea before its label so Bootstrap's sibling
                                selector can move the label.
                            </p>
                        </article>
                        <article>
                            <span>02</span>
                            <b>Placeholder is required</b>
                            <p>
                                Text inputs and textareas need a non-empty placeholder, even though
                                the label is what people see.
                            </p>
                        </article>
                        <article>
                            <span>03</span>
                            <b>Connect the label</b>
                            <p>
                                Use a unique control id and set the label's for to the same value.
                            </p>
                        </article>
                        <article>
                            <span>04</span>
                            <b>Select uses form-select</b>
                            <p>
                                Use form-select on a standard single select. Multiple and size
                                select variants are unsupported.
                            </p>
                        </article>
                    </div>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.practiceHeader}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Try these five small tasks.</h2>
                            <p>
                                Think through the HTML order and label connection first, then expand
                                an answer to check yourself.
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
                            <p className={styles.eyebrow}>CHALLENGE / BUILD A SIGNUP PANEL</p>
                            <h2>Make a compact profile signup form.</h2>
                            <p>
                                Add a name input, email input, plan select, and message area. Give
                                every control a unique id and matching label. Add placeholders to
                                text inputs and textareas, then connect the message hint to the
                                textarea with <code>aria-describedby</code>. The sample below
                                demonstrates the core pattern.
                            </p>
                        </div>
                        <span className={styles.challengeIcon}>
                            <FiCode aria-hidden="true" />
                        </span>
                    </div>
                    <CodeBlock label="Challenge solution: name and plan controls">
                        {[
                            '<div class="form-floating mb-3">',
                            '  <input class="form-control" id="full-name"',
                            '         placeholder="Your full name" required>',
                            '  <label for="full-name">Full name</label>',
                            "</div>",
                            '<div class="form-floating">',
                            '  <select class="form-select" id="signup-plan">',
                            '    <option value="starter">Starter</option>',
                            '    <option value="team">Team</option>',
                            "  </select>",
                            '  <label for="signup-plan">Choose a plan</label>',
                            "</div>",
                        ].join("\n")}
                    </CodeBlock>
                    <p className={styles.challengeNote}>
                        <FiCheck aria-hidden="true" /> Test every field with a keyboard and verify
                        that each label focuses its control.
                    </p>
                </section>

                <section className={styles.referenceSection}>
                    <div>
                        <p className={styles.eyebrow}>KEEP LEARNING</p>
                        <h2>Check the Bootstrap reference for edge cases.</h2>
                        <p>
                            The official guide covers inputs, textareas, selects, disabled fields,
                            input groups, validation, and grid layouts.
                        </p>
                    </div>
                    <div className={styles.referenceLinks}>
                        <a
                            href="https://getbootstrap.com/docs/5.3/forms/floating-labels/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Floating labels docs <FiExternalLink aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/forms/validation/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Validation docs <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </section>

                <nav className={styles.pageNavigation} aria-label="Forms topic navigation">
                    <NavLink to="/forms/input-group" className={styles.previousLink}>
                        <span>PREVIOUS TOPIC</span>
                        <b>
                            <FiArrowRight aria-hidden="true" /> Input group
                        </b>
                    </NavLink>
                    <NavLink to="/forms/layout" className={styles.nextLink}>
                        <span>NEXT TOPIC</span>
                        <b>
                            Form layout <FiArrowRight aria-hidden="true" />
                        </b>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default FloatingLabels;
