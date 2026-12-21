import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiToggleLeft,
    FiUsers,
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

const checkboxExample = [
    "<fieldset>",
    '  <legend class="form-label">Topics you follow</legend>',
    '  <div class="form-check">',
    '    <input class="form-check-input" type="checkbox"',
    '           id="topicDesign" name="topics" value="design">',
    '    <label class="form-check-label" for="topicDesign">Design</label>',
    "  </div>",
    '  <div class="form-check">',
    '    <input class="form-check-input" type="checkbox"',
    '           id="topicCode" name="topics" value="code">',
    '    <label class="form-check-label" for="topicCode">Code</label>',
    "  </div>",
    "</fieldset>",
].join("\n");

const radioExample = [
    "<fieldset>",
    '  <legend class="form-label">Preferred contact method</legend>',
    '  <div class="form-check">',
    '    <input class="form-check-input" type="radio"',
    '           name="contact" id="contactEmail" value="email" checked>',
    '    <label class="form-check-label" for="contactEmail">Email</label>',
    "  </div>",
    '  <div class="form-check">',
    '    <input class="form-check-input" type="radio"',
    '           name="contact" id="contactPhone" value="phone">',
    '    <label class="form-check-label" for="contactPhone">Phone</label>',
    "  </div>",
    "</fieldset>",
].join("\n");

const challengeExample = [
    "<fieldset>",
    '  <legend class="form-label">Notification channels</legend>',
    '  <div class="form-check">',
    '    <input class="form-check-input" type="checkbox"',
    '           id="emailNotifications" name="channels" value="email">',
    '    <label class="form-check-label" for="emailNotifications">Email</label>',
    "  </div>",
    '  <div class="form-check">',
    '    <input class="form-check-input" type="checkbox"',
    '           id="appNotifications" name="channels" value="app">',
    '    <label class="form-check-label" for="appNotifications">In app</label>',
    "  </div>",
    "</fieldset>",
    "",
    "<fieldset>",
    '  <legend class="form-label">Digest frequency</legend>',
    '  <div class="form-check">',
    '    <input class="form-check-input" type="radio"',
    '           name="frequency" id="weekly" value="weekly" checked>',
    '    <label class="form-check-label" for="weekly">Weekly</label>',
    "  </div>",
    '  <div class="form-check">',
    '    <input class="form-check-input" type="radio"',
    '           name="frequency" id="monthly" value="monthly">',
    '    <label class="form-check-label" for="monthly">Monthly</label>',
    "  </div>",
    "</fieldset>",
].join("\n");

const ChecksAndRadios = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/forms">Forms</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Checks and radios</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiToggleLeft aria-hidden="true" /> FORMS / 04
                    </p>
                    <h1>Let people choose one, several, or switch a setting.</h1>
                    <p className={styles.heroText}>
                        Bootstrap styles native checkboxes and radio buttons with
                        <code> .form-check</code> classes. Pick the input that matches the choice:
                        checkboxes allow independent selections, while radios choose one option from
                        a named group.
                    </p>
                    <div className={styles.heroActions}>
                        <a href="#choice-basics" className={styles.primaryAction}>
                            Explore choice controls <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/forms/checks-radios/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Official documentation <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div
                    className={styles.heroVisual}
                    aria-label="Checkboxes allow multiple choices while a radio group allows one choice"
                >
                    <div className={styles.visualTop}>
                        <span>CHOICE PATTERNS</span>
                        <span>CHECK OR PICK ONE</span>
                    </div>
                    <div className={styles.choiceCards}>
                        <div className={styles.choiceCard}>
                            <span className={styles.choiceType}>CHECKBOXES / MANY</span>
                            <div>
                                <i className={styles.checkedBox}>
                                    <FiCheck aria-hidden="true" />
                                </i>
                                <b>Design updates</b>
                            </div>
                            <div>
                                <i className={styles.checkedBox}>
                                    <FiCheck aria-hidden="true" />
                                </i>
                                <b>Code tutorials</b>
                            </div>
                            <div>
                                <i className={styles.emptyBox} />
                                <b>Event notices</b>
                            </div>
                        </div>
                        <div className={styles.choiceCard}>
                            <span className={styles.choiceType}>RADIOS / ONE</span>
                            <div>
                                <i className={styles.selectedRadio}>
                                    <b />
                                </i>
                                <b>Email</b>
                            </div>
                            <div>
                                <i className={styles.emptyRadio} />
                                <b>Text message</b>
                            </div>
                        </div>
                    </div>
                    <p>
                        <FiCheck aria-hidden="true" /> Make the control match the decision.
                    </p>
                </div>
            </header>

            <section className={styles.introSection} id="choice-basics">
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>TWO DIFFERENT DECISIONS</p>
                    <h2>Use a checkbox for independent options and radios for one answer.</h2>
                </div>
                <div className={styles.introCopy}>
                    <p>
                        A checkbox can be turned on or off independently. A group of checkboxes can
                        submit several selected values. Radio buttons with the same{" "}
                        <code>name</code> form one group, where choosing one unchecks the previous
                        choice.
                    </p>
                    <p>
                        Bootstrap's <code>.form-check</code> provides spacing and alignment. Put{" "}
                        <code>.form-check-input</code> on the input and
                        <code> .form-check-label</code> on its associated label.
                    </p>
                </div>
                <div className={styles.choiceCompare}>
                    <article>
                        <span className={styles.checkMark}>
                            <FiCheck aria-hidden="true" />
                        </span>
                        <b>Checkbox</b>
                        <small>“Which topics should we send you?”</small>
                        <strong>Pick any number</strong>
                    </article>
                    <article>
                        <span className={styles.radioMark}>
                            <i />
                        </span>
                        <b>Radio button</b>
                        <small>“How should we contact you?”</small>
                        <strong>Pick one answer</strong>
                    </article>
                    <article>
                        <span className={styles.switchMark}>
                            <i />
                        </span>
                        <b>Switch</b>
                        <small>“Should this setting be on?”</small>
                        <strong>Toggle one state</strong>
                    </article>
                </div>
            </section>

            <section className={styles.checkboxSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>CHECKBOXES</p>
                        <h2>Let people select any options that apply.</h2>
                    </div>
                    <p>
                        Give each checkbox its own id and value. When related choices form a
                        question, group them with <code>&lt;fieldset&gt;</code> and describe them
                        with <code>&lt;legend&gt;</code>.
                    </p>
                </div>
                <div className={styles.checkboxGrid}>
                    <fieldset className={styles.choicePreview}>
                        <legend>Choose topics for your weekly digest</legend>
                        <div className={styles.checkOption}>
                            <input id="digest-design" type="checkbox" defaultChecked />
                            <label htmlFor="digest-design">
                                Design systems <small>Patterns for reusable interfaces</small>
                            </label>
                        </div>
                        <div className={styles.checkOption}>
                            <input id="digest-css" type="checkbox" defaultChecked />
                            <label htmlFor="digest-css">
                                CSS techniques <small>Layout, motion, and styling tips</small>
                            </label>
                        </div>
                        <div className={styles.checkOption}>
                            <input id="digest-accessibility" type="checkbox" />
                            <label htmlFor="digest-accessibility">
                                Accessibility <small>Build for a wider range of people</small>
                            </label>
                        </div>
                    </fieldset>
                    <CodeBlock label="A related checkbox group">{checkboxExample}</CodeBlock>
                </div>
                <div className={styles.noteStrip}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        When several checkboxes share a <code>name</code>, each selected value can
                        be sent as one of the values for that name.
                    </p>
                </div>
            </section>

            <section className={styles.radioSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>RADIO BUTTONS</p>
                        <h2>Make related options share the same name.</h2>
                    </div>
                    <p>
                        Radios are for mutually exclusive choices. Use a different id for every
                        option, but keep the same name for the group.
                    </p>
                </div>
                <div className={styles.radioGrid}>
                    <fieldset className={styles.radioPreview}>
                        <legend>Preferred contact method</legend>
                        <div className={styles.radioOption}>
                            <input
                                id="contact-email"
                                name="contact-preview"
                                type="radio"
                                value="email"
                                defaultChecked
                            />
                            <label htmlFor="contact-email">
                                Email <small>Usually replies within one day</small>
                            </label>
                        </div>
                        <div className={styles.radioOption}>
                            <input
                                id="contact-phone"
                                name="contact-preview"
                                type="radio"
                                value="phone"
                            />
                            <label htmlFor="contact-phone">
                                Phone <small>Best for urgent questions</small>
                            </label>
                        </div>
                        <div className={styles.radioOption}>
                            <input
                                id="contact-none"
                                name="contact-preview"
                                type="radio"
                                value="none"
                            />
                            <label htmlFor="contact-none">
                                No follow-up <small>Send a response in the app only</small>
                            </label>
                        </div>
                    </fieldset>
                    <CodeBlock label="Radios in a single-answer group">{radioExample}</CodeBlock>
                </div>
                <div className={styles.radioRule}>
                    <FiUsers aria-hidden="true" />
                    <p>
                        Same <code>name</code> means one group. Different <code>id</code> values let
                        each label point to exactly one radio.
                    </p>
                </div>
            </section>

            <section className={styles.switchSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>SWITCHES</p>
                        <h2>Use a switch for a setting that is simply on or off.</h2>
                    </div>
                    <p>
                        A Bootstrap switch is a checkbox styled as a toggle. It keeps checkbox
                        behavior and should still have a clear label.
                    </p>
                </div>
                <div className={styles.switchGrid}>
                    <div className={styles.switchPreview}>
                        <span className={styles.previewLabel}>PREFERENCES</span>
                        <label className={styles.switchRow} htmlFor="product-updates">
                            <span>
                                <b>Product updates</b>
                                <small>Receive occasional release notes.</small>
                            </span>
                            <input
                                id="product-updates"
                                type="checkbox"
                                role="switch"
                                defaultChecked
                            />
                        </label>
                        <label className={styles.switchRow} htmlFor="weekly-summary">
                            <span>
                                <b>Weekly summary</b>
                                <small>Get a short weekly activity email.</small>
                            </span>
                            <input id="weekly-summary" type="checkbox" role="switch" />
                        </label>
                    </div>
                    <CodeBlock label="Checkbox styled as a switch">
                        {[
                            '<div class="form-check form-switch">',
                            '  <input class="form-check-input" type="checkbox"',
                            '         role="switch" id="alerts" name="alerts" checked>',
                            '  <label class="form-check-label" for="alerts">',
                            "    Email alerts",
                            "  </label>",
                            "</div>",
                        ].join("\n")}
                    </CodeBlock>
                </div>
            </section>

            <section className={styles.variantsSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>STACKED, INLINE, REVERSED</p>
                        <h2>Adjust the arrangement when the form needs a different rhythm.</h2>
                    </div>
                    <p>
                        Default checks stack vertically. Add <code>.form-check-inline</code> for
                        short choices on one line, or <code>.form-check-reverse</code> to place the
                        input after its label.
                    </p>
                </div>
                <div className={styles.variantsGrid}>
                    <article>
                        <span>INLINE GROUP</span>
                        <div className={styles.inlineDemo}>
                            <label>
                                <i className={styles.activeDot} /> Small
                            </label>
                            <label>
                                <i /> Medium
                            </label>
                            <label>
                                <i /> Large
                            </label>
                        </div>
                        <small>Useful when labels are short and fit on smaller screens.</small>
                    </article>
                    <article>
                        <span>REVERSED CHECK</span>
                        <div className={styles.reverseDemo}>
                            <b>Save this preference</b>
                            <i className={styles.checkedBox}>
                                <FiCheck aria-hidden="true" />
                            </i>
                        </div>
                        <small>Place the input after the label with the reverse utility.</small>
                    </article>
                </div>
                <CodeBlock label="Inline and reverse utilities">
                    {[
                        '<div class="form-check form-check-inline">',
                        '  <input class="form-check-input" type="radio"',
                        '         name="size" id="sizeSmall" value="small">',
                        '  <label class="form-check-label" for="sizeSmall">Small</label>',
                        "</div>",
                        "",
                        '<div class="form-check form-check-reverse">',
                        '  <input class="form-check-input" type="checkbox"',
                        '         id="saveChoice" name="save" value="yes">',
                        '  <label class="form-check-label" for="saveChoice">Save choice</label>',
                        "</div>",
                    ].join("\n")}
                </CodeBlock>
            </section>

            <section className={styles.disabledSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>DISABLED CHOICES</p>
                        <h2>Show when an option is temporarily unavailable.</h2>
                    </div>
                    <p>
                        Add the boolean <code>disabled</code> attribute to the input. Bootstrap
                        styles the input and its associated label as unavailable.
                    </p>
                </div>
                <div className={styles.disabledGrid}>
                    <div className={styles.disabledPreview}>
                        <span className={styles.previewLabel}>AVAILABLE DELIVERY OPTIONS</span>
                        <label>
                            <i className={styles.activeDot} /> Standard delivery
                        </label>
                        <label className={styles.disabledChoice}>
                            <i /> Same-day delivery <small>Not available for this address</small>
                        </label>
                        <label>
                            <i /> Store pickup
                        </label>
                    </div>
                    <CodeBlock label="Disabled checkbox and label">
                        {[
                            '<div class="form-check">',
                            '  <input class="form-check-input" type="checkbox"',
                            '         id="unavailable" disabled>',
                            '  <label class="form-check-label" for="unavailable">',
                            "    Same-day delivery is unavailable",
                            "  </label>",
                            "</div>",
                        ].join("\n")}
                    </CodeBlock>
                </div>
            </section>

            <section className={styles.accessibilitySection}>
                <div className={styles.accessibilityIcon}>
                    <FiUsers aria-hidden="true" />
                </div>
                <div>
                    <p className={styles.eyebrow}>ACCESSIBILITY CHECK</p>
                    <h2>Group choices with a question, not only visual proximity.</h2>
                    <p>
                        Wrap related choices in a <code>&lt;fieldset&gt;</code> and give the group a
                        concise <code>&lt;legend&gt;</code>. Connect each input and label with
                        matching id and for values.
                    </p>
                </div>
                <ul>
                    <li>
                        <FiCheck aria-hidden="true" /> Give every control an explicit label
                    </li>
                    <li>
                        <FiCheck aria-hidden="true" /> Explain if a checkbox is optional
                    </li>
                    <li>
                        <FiCheck aria-hidden="true" /> Use same name for a radio group
                    </li>
                    <li>
                        <FiCheck aria-hidden="true" /> Keep keyboard focus visible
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
                            <span>01</span> When should you use a checkbox?
                        </summary>
                        <p>
                            <b>Answer:</b> Use it when a choice can be selected independently, such
                            as opting into a newsletter or choosing multiple topics.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>02</span> When should you use radio buttons?
                        </summary>
                        <p>
                            <b>Answer:</b> Use radios when a person must choose one answer from a
                            set of mutually exclusive options.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>03</span> Which Bootstrap class belongs on the input?
                        </summary>
                        <p>
                            <b>Answer:</b> Use <code>.form-check-input</code>. The descriptive text
                            gets <code>.form-check-label</code>.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>04</span> What makes multiple radio options one group?
                        </summary>
                        <p>
                            <b>Answer:</b> Give every radio in the group the same <code>name</code>.
                            Each radio should still have a distinct id and a meaningful value.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>05</span> Why do labels need matching for and id values?
                        </summary>
                        <p>
                            <b>Answer:</b> The matching values programmatically associate the label
                            with its input, improving its accessible name and clickable area.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>06</span> Can a switch use a different input type from a checkbox?
                        </summary>
                        <p>
                            <b>Answer:</b> No. A Bootstrap switch uses a checkbox input styled with{" "}
                            <code>.form-switch</code>. The switch communicates an on/off setting.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>07</span> What HTML elements can group a question and its choices?
                        </summary>
                        <p>
                            <b>Answer:</b> Use <code>&lt;fieldset&gt;</code> around the related
                            controls and <code>&lt;legend&gt;</code> to describe the group.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>08</span> How do you make a checkbox unavailable?
                        </summary>
                        <p>
                            <b>Answer:</b> Add the boolean <code>disabled</code> attribute to the
                            input. Keep the label connected so its state is still understandable.
                        </p>
                    </details>
                </div>
            </section>

            <section className={styles.challengeSection}>
                <div className={styles.challengeHeader}>
                    <div>
                        <p className={styles.eyebrow}>MINI CHALLENGE</p>
                        <h2>Build a notification preference group.</h2>
                        <p>
                            Let people select email and in-app notifications independently, then
                            choose one digest frequency.
                        </p>
                    </div>
                    <div className={styles.challengeIcon}>
                        <FiToggleLeft aria-hidden="true" />
                    </div>
                </div>
                <CodeBlock label="One possible answer">{challengeExample}</CodeBlock>
                <p className={styles.challengeNote}>
                    <FiCheck aria-hidden="true" /> Checkboxes share a name for multiple values.
                    Radios share a different name to enforce one frequency.
                </p>
            </section>

            <section className={styles.referenceSection}>
                <div>
                    <p className={styles.eyebrow}>KEEP LEARNING</p>
                    <h2>Related check and radio references</h2>
                    <p>Continue with range inputs, grouped fields, and validation.</p>
                </div>
                <div className={styles.referenceLinks}>
                    <a
                        href="https://getbootstrap.com/docs/5.3/forms/checks-radios/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Checks and radios <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/forms/range/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Range input <FiExternalLink aria-hidden="true" />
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
                <NavLink to="/forms/select" className={styles.previousLink}>
                    <span>PREVIOUS TOPIC</span>
                    <b>
                        <FiArrowRight aria-hidden="true" /> Select
                    </b>
                </NavLink>
                <NavLink to="/forms/range" className={styles.nextLink}>
                    <span>NEXT TOPIC</span>
                    <b>
                        Range <FiArrowRight aria-hidden="true" />
                    </b>
                </NavLink>
            </nav>
        </div>
    </article>
);

export default ChecksAndRadios;
