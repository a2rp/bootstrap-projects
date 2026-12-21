import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiList,
    FiMousePointer,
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

const basicSelectExample = [
    '<label for="delivery" class="form-label">Delivery speed</label>',
    '<select class="form-select" id="delivery" name="delivery">',
    '  <option value="standard" selected>Standard</option>',
    '  <option value="express">Express</option>',
    '  <option value="pickup">Pick up in store</option>',
    "</select>",
].join("\n");

const placeholderExample = [
    '<label for="department" class="form-label">Department</label>',
    '<select class="form-select" id="department"',
    '        name="department" required>',
    '  <option value="" selected disabled>',
    "    Choose a department",
    "  </option>",
    '  <option value="design">Design</option>',
    '  <option value="engineering">Engineering</option>',
    "</select>",
].join("\n");

const Select = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/forms">Forms</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Select</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiList aria-hidden="true" /> FORMS / 03
                    </p>
                    <h1>Offer clear choices with a native select.</h1>
                    <p className={styles.heroText}>
                        Bootstrap's <code>.form-select</code> gives the browser's native
                        <code> &lt;select&gt;</code> a consistent initial appearance. The browser
                        still manages the option list, keyboard behavior, and menu.
                    </p>
                    <div className={styles.heroActions}>
                        <a href="#select-basics" className={styles.primaryAction}>
                            Explore select menus <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/forms/select/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Official documentation <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div
                    className={styles.heroVisual}
                    aria-label="A select menu preview with three delivery options"
                >
                    <div className={styles.visualTop}>
                        <span>DELIVERY PREFERENCE</span>
                        <span>ONE CHOICE</span>
                    </div>
                    <div className={styles.selectCard}>
                        <span className={styles.selectLabel}>Choose a delivery speed</span>
                        <div className={styles.selectControl}>
                            <span>Standard delivery</span>
                            <FiArrowDown aria-hidden="true" />
                        </div>
                        <div className={styles.optionList}>
                            <span>
                                <i>01</i> Standard delivery <FiCheck aria-hidden="true" />
                            </span>
                            <span>
                                <i>02</i> Express delivery
                            </span>
                            <span>
                                <i>03</i> Pick up in store
                            </span>
                        </div>
                        <small>Three choices. One selected value.</small>
                    </div>
                    <p>
                        <FiCheck aria-hidden="true" /> Keep the native selection behavior.
                    </p>
                </div>
            </header>

            <section className={styles.introSection} id="select-basics">
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>START WITH THE HTML ELEMENT</p>
                    <h2>A select is useful when someone chooses from a known set of options.</h2>
                </div>
                <div className={styles.introCopy}>
                    <p>
                        Use a native <code>&lt;select&gt;</code> for a compact list of choices such
                        as a region, category, or delivery method. Add
                        <code> .form-select</code> to style its closed, initial appearance.
                    </p>
                    <p>
                        The browser controls how the opened menu and its
                        <code> &lt;option&gt;</code> rows appear. Bootstrap does not replace the
                        native menu with a custom JavaScript dropdown.
                    </p>
                </div>
                <div className={styles.selectAnatomy}>
                    <span>
                        <b>label</b>
                        <small>names the choice</small>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                    <span>
                        <b>select</b>
                        <small>contains the menu</small>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                    <span>
                        <b>option</b>
                        <small>defines a value</small>
                    </span>
                </div>
            </section>

            <section className={styles.basicSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>A LABELED SELECT</p>
                        <h2>Connect a label and give every choice a useful value.</h2>
                    </div>
                    <p>
                        The text inside an option is what people see. Its value is what the form
                        submits.
                    </p>
                </div>
                <div className={styles.basicGrid}>
                    <div className={styles.livePreview}>
                        <span className={styles.previewLabel}>ORDER PREFERENCE</span>
                        <label htmlFor="delivery-choice">Delivery speed</label>
                        <select
                            id="delivery-choice"
                            defaultValue="standard"
                            aria-describedby="delivery-hint"
                        >
                            <option value="standard">Standard delivery</option>
                            <option value="express">Express delivery</option>
                            <option value="pickup">Pick up in store</option>
                        </select>
                        <small id="delivery-hint">
                            Choose how you would like to receive your order.
                        </small>
                        <p>
                            <FiCheck aria-hidden="true" /> A selection can have separate display
                            text and submitted value.
                        </p>
                    </div>
                    <CodeBlock label="Label, select, and options">{basicSelectExample}</CodeBlock>
                </div>
                <div className={styles.noteStrip}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        Each <code>option</code> should have a meaningful value. The form sends the
                        selected option's value under the select's <code>name</code>.
                    </p>
                </div>
            </section>

            <section className={styles.placeholderSection}>
                <div className={styles.placeholderCopy}>
                    <p className={styles.eyebrow}>MAKE REQUIRED CHOICES EXPLICIT</p>
                    <h2>Use a prompt option when someone must make a selection.</h2>
                    <p>
                        A blank first option can serve as a prompt. Give it an empty value and
                        disable it so it cannot be submitted as a real choice.
                    </p>
                    <div className={styles.promptDemo}>
                        <label htmlFor="department-choice">
                            Department <b>Required</b>
                        </label>
                        <select id="department-choice" defaultValue="" required>
                            <option value="" disabled>
                                Choose a department
                            </option>
                            <option value="design">Design</option>
                            <option value="engineering">Engineering</option>
                            <option value="support">Customer support</option>
                        </select>
                        <small>Choose one option to continue.</small>
                    </div>
                    <div className={styles.promptChecklist}>
                        <span>
                            <FiCheck aria-hidden="true" /> Empty value for the prompt
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Disabled prompt option
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Required attribute on the select
                        </span>
                    </div>
                </div>
                <CodeBlock label="Required select with a prompt option">
                    {placeholderExample}
                </CodeBlock>
            </section>

            <section className={styles.sizingSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>SIZING VARIANTS</p>
                        <h2>Match small and large selects with the form around them.</h2>
                    </div>
                    <p>
                        Use <code>.form-select-lg</code> or <code>.form-select-sm</code> alongside
                        the base class.
                    </p>
                </div>
                <div className={styles.sizingGrid}>
                    <div className={styles.sizePreview}>
                        <label htmlFor="large-plan">Large select</label>
                        <select id="large-plan" className={styles.largeSelect} defaultValue="team">
                            <option value="team">Team plan</option>
                            <option value="solo">Solo plan</option>
                        </select>
                        <label htmlFor="default-region">Default select</label>
                        <select id="default-region" defaultValue="north">
                            <option value="north">Northern region</option>
                            <option value="south">Southern region</option>
                        </select>
                        <label htmlFor="small-priority">Small select</label>
                        <select
                            id="small-priority"
                            className={styles.smallSelect}
                            defaultValue="normal"
                        >
                            <option value="normal">Normal priority</option>
                            <option value="high">High priority</option>
                        </select>
                    </div>
                    <CodeBlock label="Large and small variants">
                        {[
                            '<select class="form-select form-select-lg"',
                            '        aria-label="Large select">',
                            '  <option value="team">Team plan</option>',
                            "</select>",
                            "",
                            '<select class="form-select" aria-label="Default select">',
                            '  <option value="north">Northern region</option>',
                            "</select>",
                            "",
                            '<select class="form-select form-select-sm"',
                            '        aria-label="Small select">',
                            '  <option value="normal">Normal priority</option>',
                            "</select>",
                        ].join("\n")}
                    </CodeBlock>
                </div>
            </section>

            <section className={styles.multipleSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>MULTIPLE SELECTIONS</p>
                        <h2>Use multiple or size when choosing several options is intentional.</h2>
                    </div>
                    <p>
                        These attributes change the native control into a list box. Tell users how
                        to select multiple values, especially when keyboard input is needed.
                    </p>
                </div>
                <div className={styles.multipleGrid}>
                    <div className={styles.multiPreview}>
                        <label htmlFor="tools-choice">Choose tools you use</label>
                        <select
                            id="tools-choice"
                            multiple
                            size="4"
                            defaultValue={["html", "css"]}
                            aria-describedby="tools-hint"
                        >
                            <option value="html">HTML</option>
                            <option value="css">CSS</option>
                            <option value="javascript">JavaScript</option>
                            <option value="bootstrap">Bootstrap</option>
                        </select>
                        <small id="tools-hint">
                            Select more than one option with your device's standard multi-select
                            gesture.
                        </small>
                    </div>
                    <div className={styles.attributeCards}>
                        <article>
                            <code>multiple</code>
                            <b>Allow several values</b>
                            <p>The browser lets the user select more than one option.</p>
                        </article>
                        <article>
                            <code>size="4"</code>
                            <b>Show a list box</b>
                            <p>Displays a number of options without first opening a menu.</p>
                        </article>
                        <article>
                            <code>disabled</code>
                            <b>Temporarily unavailable</b>
                            <p>Prevents focus and interaction until the control is enabled.</p>
                        </article>
                    </div>
                </div>
                <CodeBlock label="Native multi-select list">
                    {[
                        '<label for="tools" class="form-label">Tools</label>',
                        '<select class="form-select" id="tools" name="tools"',
                        '        multiple size="4"',
                        '        aria-describedby="toolsHelp">',
                        '  <option value="html">HTML</option>',
                        '  <option value="css">CSS</option>',
                        '  <option value="js">JavaScript</option>',
                        "</select>",
                        '<div class="form-text" id="toolsHelp">',
                        "  Choose one or more tools.",
                        "</div>",
                    ].join("\n")}
                </CodeBlock>
            </section>

            <section className={styles.groupSection}>
                <div className={styles.groupCopy}>
                    <p className={styles.eyebrow}>GROUP RELATED OPTIONS</p>
                    <h2>Use optgroup to make long menus easier to scan.</h2>
                    <p>
                        When a menu has related categories, group the options with{" "}
                        <code>&lt;optgroup&gt;</code> and give each group a short label.
                    </p>
                    <div className={styles.groupPreview}>
                        <label htmlFor="location-choice">Office location</label>
                        <select id="location-choice" defaultValue="blr">
                            <optgroup label="India">
                                <option value="blr">Bengaluru</option>
                                <option value="del">New Delhi</option>
                            </optgroup>
                            <optgroup label="Europe">
                                <option value="ams">Amsterdam</option>
                                <option value="ber">Berlin</option>
                            </optgroup>
                        </select>
                        <small>
                            Group labels are visible, but they are not selectable options.
                        </small>
                    </div>
                </div>
                <CodeBlock label="Group options by region">
                    {[
                        '<select class="form-select" id="office" name="office">',
                        '  <optgroup label="India">',
                        '    <option value="blr">Bengaluru</option>',
                        '    <option value="del">New Delhi</option>',
                        "  </optgroup>",
                        '  <optgroup label="Europe">',
                        '    <option value="ams">Amsterdam</option>',
                        '    <option value="ber">Berlin</option>',
                        "  </optgroup>",
                        "</select>",
                    ].join("\n")}
                </CodeBlock>
            </section>

            <section className={styles.accessibilitySection}>
                <div className={styles.accessibilityIcon}>
                    <FiMousePointer aria-hidden="true" />
                </div>
                <div>
                    <p className={styles.eyebrow}>ACCESSIBILITY AND CHOICE DESIGN</p>
                    <h2>Make the label, prompt, and selection behavior easy to understand.</h2>
                    <p>
                        Native selects support familiar keyboard and assistive technology behavior.
                        Keep a visible label and explain special multi-select gestures when you use
                        them.
                    </p>
                </div>
                <ul>
                    <li>
                        <FiCheck aria-hidden="true" /> Use a visible connected label
                    </li>
                    <li>
                        <FiCheck aria-hidden="true" /> Make the default value intentional
                    </li>
                    <li>
                        <FiCheck aria-hidden="true" /> Keep option text short and distinct
                    </li>
                    <li>
                        <FiCheck aria-hidden="true" /> Use a select only for a finite choice list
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
                            <span>01</span> Which Bootstrap class styles a native select?
                        </summary>
                        <p>
                            <b>Answer:</b> Add <code>.form-select</code> to the{" "}
                            <code>&lt;select&gt;</code> element.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>02</span> What does the option value contribute?
                        </summary>
                        <p>
                            <b>Answer:</b> The selected option's <code>value</code> is submitted
                            with the select's <code>name</code>. The option text is what people see.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>03</span> How do you connect a visible label to a select?
                        </summary>
                        <p>
                            <b>Answer:</b> Give the select an <code>id</code>, then set the label's{" "}
                            <code>for</code> to the same value.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>04</span> How would you add a non-selectable prompt to a required
                            select?
                        </summary>
                        <p>
                            <b>Answer:</b> Add a first option with <code>value=""</code>, mark it{" "}
                            <code>selected</code> and <code>disabled</code>, and add{" "}
                            <code>required</code> to the select.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>05</span> How do you make a select larger?
                        </summary>
                        <p>
                            <b>Answer:</b> Use <code>.form-select.form-select-lg</code>. The smaller
                            variant is <code>.form-select.form-select-sm</code>.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>06</span> Can Bootstrap style each option row of the opened native
                            menu consistently?
                        </summary>
                        <p>
                            <b>Answer:</b> No. Bootstrap styles the select's initial appearance. How
                            option rows render is controlled by browser and operating system
                            behavior.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>07</span> Which attributes allow multiple values and a visible
                            list?
                        </summary>
                        <p>
                            <b>Answer:</b> Use the boolean <code>multiple</code> attribute to permit
                            multiple selections. Use <code>size</code> to request a list box showing
                            several rows.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>08</span> When should you use optgroup?
                        </summary>
                        <p>
                            <b>Answer:</b> Use <code>&lt;optgroup&gt;</code> to label and visually
                            group related options in a long select menu.
                        </p>
                    </details>
                </div>
            </section>

            <section className={styles.challengeSection}>
                <div className={styles.challengeHeader}>
                    <div>
                        <p className={styles.eyebrow}>MINI CHALLENGE</p>
                        <h2>Build a required country selector with grouped options.</h2>
                        <p>
                            Use a clear label, an initial prompt, two region groups, unique values,
                            and the Bootstrap select class.
                        </p>
                    </div>
                    <div className={styles.challengeIcon}>
                        <FiList aria-hidden="true" />
                    </div>
                </div>
                <CodeBlock label="One possible answer">
                    {[
                        '<label for="country" class="form-label">Country</label>',
                        '<select class="form-select" id="country"',
                        '        name="country" required>',
                        '  <option value="" selected disabled>Choose a country</option>',
                        '  <optgroup label="Asia">',
                        '    <option value="in">India</option>',
                        '    <option value="jp">Japan</option>',
                        "  </optgroup>",
                        '  <optgroup label="Europe">',
                        '    <option value="de">Germany</option>',
                        '    <option value="fr">France</option>',
                        "  </optgroup>",
                        "</select>",
                    ].join("\n")}
                </CodeBlock>
                <p className={styles.challengeNote}>
                    <FiCheck aria-hidden="true" /> The prompt cannot be submitted as a country, and
                    every real option has a concise value.
                </p>
            </section>

            <section className={styles.referenceSection}>
                <div>
                    <p className={styles.eyebrow}>KEEP LEARNING</p>
                    <h2>Related select references</h2>
                    <p>Continue with grouped choices, checks, and form validation.</p>
                </div>
                <div className={styles.referenceLinks}>
                    <a
                        href="https://getbootstrap.com/docs/5.3/forms/select/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Select documentation <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/forms/checks-radios/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Checks and radios <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/forms/validation/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Form validation <FiExternalLink aria-hidden="true" />
                    </a>
                </div>
            </section>

            <nav className={styles.pageNavigation} aria-label="Lesson navigation">
                <NavLink to="/forms/form-controls" className={styles.previousLink}>
                    <span>PREVIOUS TOPIC</span>
                    <b>
                        <FiArrowRight aria-hidden="true" /> Form controls
                    </b>
                </NavLink>
                <NavLink to="/forms/checks-and-radios" className={styles.nextLink}>
                    <span>NEXT TOPIC</span>
                    <b>
                        Checks and radios <FiArrowRight aria-hidden="true" />
                    </b>
                </NavLink>
            </nav>
        </div>
    </article>
);

export default Select;
