import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiFileText,
    FiLock,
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

const textControlsExample = [
    '<div class="mb-3">',
    '  <label for="displayName" class="form-label">Display name</label>',
    '  <input class="form-control" type="text"',
    '         id="displayName" name="displayName"',
    '         autocomplete="name" required>',
    "</div>",
    "",
    '<div class="mb-3">',
    '  <label for="profileBio" class="form-label">Short bio</label>',
    '  <textarea class="form-control" id="profileBio"',
    '            name="bio" rows="4"></textarea>',
    "</div>",
].join("\n");

const sizingExample = [
    '<input class="form-control form-control-lg"',
    '       type="text" aria-label="Large input">',
    "",
    '<input class="form-control"',
    '       type="text" aria-label="Default input">',
    "",
    '<input class="form-control form-control-sm"',
    '       type="text" aria-label="Small input">',
].join("\n");

const FormsControls = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/forms">Forms</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Form controls</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiSliders aria-hidden="true" /> FORMS / 02
                    </p>
                    <h1>Style the field. Keep the meaning in the HTML.</h1>
                    <p className={styles.heroText}>
                        The <code>.form-control</code> class styles text inputs and textareas with a
                        consistent size, border, background, and focus treatment. The input type,
                        label, name, and validation rules still come from HTML.
                    </p>
                    <div className={styles.heroActions}>
                        <a href="#control-basics" className={styles.primaryAction}>
                            Explore form controls <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/forms/form-control/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Official documentation <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div
                    className={styles.heroVisual}
                    aria-label="Illustration of a Bootstrap text field with its label and help text"
                >
                    <div className={styles.visualTop}>
                        <span>TEXT CONTROL</span>
                        <span>LABEL + FIELD + HELP</span>
                    </div>
                    <div className={styles.fieldCard}>
                        <div className={styles.fieldLabel}>
                            <span>Work email</span>
                            <b>REQUIRED</b>
                        </div>
                        <div className={styles.fieldInput}>
                            <FiFileText aria-hidden="true" />
                            <span>alex@example.com</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <p>
                            <FiLock aria-hidden="true" /> We will send the project notes to this
                            address.
                        </p>
                        <div className={styles.fieldTokens}>
                            <code>form-label</code>
                            <code>form-control</code>
                            <code>form-text</code>
                        </div>
                    </div>
                    <p>
                        <FiCheck aria-hidden="true" /> Style, meaning, and instructions work
                        together.
                    </p>
                </div>
            </header>

            <section className={styles.introSection} id="control-basics">
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>WHICH CLASS FOR WHICH CONTROL?</p>
                    <h2>Bootstrap keeps the visual styles predictable across browsers.</h2>
                </div>
                <div className={styles.introCopy}>
                    <p>
                        Use <code>.form-control</code> with text-like input types and
                        <code> &lt;textarea&gt;</code>. Use <code>.form-select</code> for a select
                        menu, and the dedicated classes for checks, radios, and range inputs. Each
                        lesson focuses on one of those controls.
                    </p>
                    <p>
                        A class does not tell the browser what value to expect. Set a proper
                        <code> type</code>, a submitted <code>name</code>, a unique
                        <code> id</code>, and a connected visible label.
                    </p>
                </div>
                <div className={styles.classMap}>
                    <span>
                        <b>Text, email, date</b>
                        <code>.form-control</code>
                    </span>
                    <span>
                        <b>Multiline text</b>
                        <code>.form-control</code>
                    </span>
                    <span>
                        <b>Option menu</b>
                        <code>.form-select</code>
                    </span>
                    <span>
                        <b>Checkbox and radio</b>
                        <code>.form-check</code>
                    </span>
                </div>
            </section>

            <section className={styles.textSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>TEXT INPUTS AND TEXTAREAS</p>
                        <h2>Give every control a connected label.</h2>
                    </div>
                    <p>
                        Match the label's <code>for</code> value to the control's <code>id</code>.
                        This makes the label clickable and gives the field an accessible name.
                    </p>
                </div>
                <div className={styles.textGrid}>
                    <div className={styles.controlPreview}>
                        <span className={styles.previewLabel}>PROFILE DETAILS</span>
                        <div className={styles.previewField}>
                            <label htmlFor="demo-display-name">Display name</label>
                            <input
                                id="demo-display-name"
                                type="text"
                                value="Alex Morgan"
                                readOnly
                            />
                            <small>Shown on your public profile.</small>
                        </div>
                        <div className={styles.previewField}>
                            <label htmlFor="demo-bio">Short bio</label>
                            <textarea
                                id="demo-bio"
                                rows="3"
                                defaultValue="Designer and front-end developer who enjoys building clear, accessible interfaces."
                                readOnly
                            />
                            <small>Use a few sentences to introduce yourself.</small>
                        </div>
                        <div className={styles.previewHint}>
                            <FiCheck aria-hidden="true" /> Labels remain visible when a field has a
                            value.
                        </div>
                    </div>
                    <CodeBlock label="Labeled input and textarea">{textControlsExample}</CodeBlock>
                </div>
                <div className={styles.infoStrip}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        For a single-line response, use an <code>&lt;input&gt;</code>. For a longer
                        response, use <code>&lt;textarea&gt;</code> and set an appropriate{" "}
                        <code>rows</code> value.
                    </p>
                </div>
            </section>

            <section className={styles.typeSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>CHOOSE THE RIGHT INPUT TYPE</p>
                        <h2>Let the type describe the data you expect.</h2>
                    </div>
                    <p>
                        Appropriate types help browsers offer fitting keyboards, autofill, and
                        built-in constraints. They also make your markup easier to understand.
                    </p>
                </div>
                <div className={styles.typeGrid}>
                    <article>
                        <span>text</span>
                        <b>General text</b>
                        <small>Names, titles, or short labels</small>
                    </article>
                    <article>
                        <span>email</span>
                        <b>Email address</b>
                        <small>Email keyboard and basic format check</small>
                    </article>
                    <article>
                        <span>password</span>
                        <b>Secret text</b>
                        <small>Concealed input for a password</small>
                    </article>
                    <article>
                        <span>number</span>
                        <b>Numeric value</b>
                        <small>Numbers that can be meaningfully adjusted</small>
                    </article>
                    <article>
                        <span>date</span>
                        <b>Calendar date</b>
                        <small>A date value chosen with browser UI</small>
                    </article>
                    <article>
                        <span>search</span>
                        <b>Search query</b>
                        <small>Text used to search a collection</small>
                    </article>
                </div>
                <CodeBlock label="Email type with browser constraints">
                    {[
                        '<label for="accountEmail" class="form-label">Email</label>',
                        '<input class="form-control" type="email"',
                        '       id="accountEmail" name="email"',
                        '       autocomplete="email" required>',
                    ].join("\n")}
                </CodeBlock>
                <p className={styles.cautionNote}>
                    <FiLock aria-hidden="true" /> A browser's built-in checks improve the form
                    experience, but important data still needs server-side validation.
                </p>
            </section>

            <section className={styles.sizingSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>CONTROL SIZING</p>
                        <h2>Change height with a size modifier when it helps the design.</h2>
                    </div>
                    <p>
                        Bootstrap offers large and small control variants. Use a consistent size for
                        controls that serve similar roles.
                    </p>
                </div>
                <div className={styles.sizingGrid}>
                    <div className={styles.sizePreview}>
                        <div>
                            <span>FORM-CONTROL-LG</span>
                            <input
                                className={styles.largeField}
                                value="Large control"
                                readOnly
                                aria-label="Large form control example"
                            />
                        </div>
                        <div>
                            <span>DEFAULT</span>
                            <input
                                value="Default control"
                                readOnly
                                aria-label="Default form control example"
                            />
                        </div>
                        <div>
                            <span>FORM-CONTROL-SM</span>
                            <input
                                className={styles.smallField}
                                value="Small control"
                                readOnly
                                aria-label="Small form control example"
                            />
                        </div>
                    </div>
                    <CodeBlock label="Size variants">{sizingExample}</CodeBlock>
                </div>
                <p className={styles.sizingNote}>
                    The size class changes the control's dimensions. It does not replace a label or
                    determine the control's meaning.
                </p>
            </section>

            <section className={styles.helpSection}>
                <div className={styles.helpCopy}>
                    <p className={styles.eyebrow}>HELP TEXT THAT CONNECTS</p>
                    <h2>Associate instructions with the field they explain.</h2>
                    <p>
                        Use <code>.form-text</code> for short helper text. Give it an{" "}
                        <code>id</code> and set the control's <code>aria-describedby</code> to that
                        same id.
                    </p>
                    <div className={styles.helpChecklist}>
                        <span>
                            <FiCheck aria-hidden="true" />
                            <b>Keep instructions close</b>
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" />
                            <b>Explain format when it is not obvious</b>
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" />
                            <b>Do not repeat the label word for word</b>
                        </span>
                    </div>
                </div>
                <div className={styles.helpDemo}>
                    <label htmlFor="demo-password">Password</label>
                    <input
                        id="demo-password"
                        type="password"
                        value="example-pass"
                        readOnly
                        aria-describedby="demo-password-help"
                    />
                    <small id="demo-password-help">
                        Use at least 12 characters. A passphrase is easier to remember.
                    </small>
                    <span className={styles.helpStatus}>
                        <FiLock aria-hidden="true" /> Instruction is connected with aria-describedby
                    </span>
                </div>
                <CodeBlock label="Connected password instructions">
                    {[
                        '<label for="password" class="form-label">Password</label>',
                        '<input class="form-control" type="password"',
                        '       id="password" name="password"',
                        '       aria-describedby="passwordHelp">',
                        '<div class="form-text" id="passwordHelp">',
                        "  Use at least 12 characters.",
                        "</div>",
                    ].join("\n")}
                </CodeBlock>
            </section>

            <section className={styles.statesSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>DISABLED, READONLY, AND PLAIN TEXT</p>
                        <h2>Choose a state based on what the user should be able to do.</h2>
                    </div>
                    <p>
                        Disabled controls cannot be edited or focused. Readonly controls can be
                        focused and copied, but their value cannot be changed by the user.
                    </p>
                </div>
                <div className={styles.stateGrid}>
                    <article>
                        <span className={styles.stateTag}>DISABLED</span>
                        <label htmlFor="demo-disabled">Invite code</label>
                        <input
                            id="demo-disabled"
                            value="Available after approval"
                            disabled
                            readOnly
                        />
                        <p>
                            Use the boolean <code>disabled</code> attribute when this field is
                            unavailable.
                        </p>
                    </article>
                    <article>
                        <span className={styles.stateTag}>READONLY</span>
                        <label htmlFor="demo-readonly">Account email</label>
                        <input id="demo-readonly" value="alex@example.com" readOnly />
                        <p>
                            Use <code>readonly</code> when the value should remain focusable and
                            copyable.
                        </p>
                    </article>
                    <article className={styles.plainState}>
                        <span className={styles.stateTag}>PLAIN TEXT</span>
                        <label>Plan name</label>
                        <p>Starter</p>
                        <small>
                            Use <code>.form-control-plaintext</code> to display an input value
                            without the usual field border.
                        </small>
                    </article>
                </div>
                <CodeBlock label="Disabled and readonly attributes">
                    {[
                        '<input class="form-control" type="text"',
                        '       id="lockedField" value="Unavailable" disabled>',
                        "",
                        '<input class="form-control" type="text"',
                        '       id="copyField" value="Copy this value" readonly>',
                        "",
                        '<input class="form-control-plaintext"',
                        '       type="text" value="Starter" readonly>',
                    ].join("\n")}
                </CodeBlock>
            </section>

            <section className={styles.specialSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>FILE, COLOR, AND DATALIST INPUTS</p>
                        <h2>Some input types have their own browser interface.</h2>
                    </div>
                    <p>
                        Bootstrap styles common file and color controls. A datalist can offer
                        suggestions while still allowing the user to type another value.
                    </p>
                </div>
                <div className={styles.specialGrid}>
                    <article>
                        <span className={styles.specialSwatch}>
                            <FiFileText aria-hidden="true" />
                        </span>
                        <b>File input</b>
                        <code>.form-control</code>
                        <small>
                            Use <code>type="file"</code>. Add an accept attribute only if the server
                            expects a limited set of file types.
                        </small>
                    </article>
                    <article>
                        <span className={styles.colorSwatch} />
                        <b>Color input</b>
                        <code>.form-control form-control-color</code>
                        <small>
                            Use <code>type="color"</code> to show a color picker and provide a valid
                            initial value.
                        </small>
                    </article>
                    <article>
                        <span className={styles.suggestSwatch}>
                            <FiArrowRight aria-hidden="true" />
                        </span>
                        <b>Datalist suggestions</b>
                        <code>list="optionsId"</code>
                        <small>
                            Suggestions assist entry but do not restrict a user to only the listed
                            values.
                        </small>
                    </article>
                </div>
                <CodeBlock label="Datalist with optional suggestions">
                    {[
                        '<label for="browser" class="form-label">Browser</label>',
                        '<input class="form-control" id="browser" name="browser"',
                        '       list="browserOptions">',
                        '<datalist id="browserOptions">',
                        '  <option value="Firefox">',
                        '  <option value="Chrome">',
                        '  <option value="Safari">',
                        "</datalist>",
                    ].join("\n")}
                </CodeBlock>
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
                            <span>01</span> Which class styles a text input or textarea?
                        </summary>
                        <p>
                            <b>Answer:</b> Use <code>.form-control</code>. For a select menu use{" "}
                            <code>.form-select</code>, and use the specialized classes for checks
                            and range inputs.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>02</span> Which input type should collect an email address?
                        </summary>
                        <p>
                            <b>Answer:</b> Use <code>type="email"</code>. It gives the browser
                            useful input behavior and a basic email format check.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>03</span> How does a label connect to a field?
                        </summary>
                        <p>
                            <b>Answer:</b> Set the label's <code>for</code> attribute to exactly
                            match the field's <code>id</code>.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>04</span> How do you make a form help message associated with an
                            input?
                        </summary>
                        <p>
                            <b>Answer:</b> Give the help text a unique <code>id</code> and put that
                            id in the input's <code>aria-describedby</code> attribute.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>05</span> What is the difference between disabled and readonly?
                        </summary>
                        <p>
                            <b>Answer:</b> Disabled controls cannot be focused or submitted as
                            regular successful controls. Readonly text controls can still be focused
                            and copied, but cannot be edited.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>06</span> Which classes make a control larger or smaller?
                        </summary>
                        <p>
                            <b>Answer:</b> Combine <code>.form-control</code> with{" "}
                            <code>.form-control-lg</code> or <code>.form-control-sm</code>.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>07</span> Is a datalist a strict dropdown?
                        </summary>
                        <p>
                            <b>Answer:</b> No. It provides suggestions for an input while allowing
                            other values to be typed.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>08</span> Does client-side input validation make server validation
                            unnecessary?
                        </summary>
                        <p>
                            <b>Answer:</b> No. Client-side checks improve feedback, but users can
                            bypass them. Validate important values on the server too.
                        </p>
                    </details>
                </div>
            </section>

            <section className={styles.challengeSection}>
                <div className={styles.challengeHeader}>
                    <div>
                        <p className={styles.eyebrow}>MINI CHALLENGE</p>
                        <h2>Create a labeled feedback form control.</h2>
                        <p>
                            Add a required email field and a multiline feedback field with short
                            connected instructions.
                        </p>
                    </div>
                    <div className={styles.challengeIcon}>
                        <FiSliders aria-hidden="true" />
                    </div>
                </div>
                <CodeBlock label="One possible answer">
                    {[
                        '<div class="mb-3">',
                        '  <label for="feedbackEmail" class="form-label">Email</label>',
                        '  <input class="form-control" type="email"',
                        '         id="feedbackEmail" name="email"',
                        '         aria-describedby="feedbackEmailHelp" required>',
                        '  <div class="form-text" id="feedbackEmailHelp">',
                        "    We will only use this to follow up on your feedback.",
                        "  </div>",
                        "</div>",
                        '<div class="mb-3">',
                        '  <label for="feedbackMessage" class="form-label">Feedback</label>',
                        '  <textarea class="form-control" id="feedbackMessage"',
                        '            name="message" rows="4" required></textarea>',
                        "</div>",
                    ].join("\n")}
                </CodeBlock>
                <p className={styles.challengeNote}>
                    <FiCheck aria-hidden="true" /> Both fields have labels, meaningful names, and
                    the email field has associated help text.
                </p>
            </section>

            <section className={styles.referenceSection}>
                <div>
                    <p className={styles.eyebrow}>KEEP LEARNING</p>
                    <h2>Related form-control references</h2>
                    <p>Continue with specialized controls and form feedback patterns.</p>
                </div>
                <div className={styles.referenceLinks}>
                    <a
                        href="https://getbootstrap.com/docs/5.3/forms/form-control/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Form controls <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/forms/select/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Select menu <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/forms/validation/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Validation <FiExternalLink aria-hidden="true" />
                    </a>
                </div>
            </section>

            <nav className={styles.pageNavigation} aria-label="Lesson navigation">
                <NavLink to="/forms/overview" className={styles.previousLink}>
                    <span>PREVIOUS TOPIC</span>
                    <b>
                        <FiArrowRight aria-hidden="true" /> Forms overview
                    </b>
                </NavLink>
                <NavLink to="/forms/select" className={styles.nextLink}>
                    <span>NEXT TOPIC</span>
                    <b>
                        Select <FiArrowRight aria-hidden="true" />
                    </b>
                </NavLink>
            </nav>
        </div>
    </article>
);

export default FormsControls;
