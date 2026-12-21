import { useState } from "react";
import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiInfo,
    FiLayers,
    FiLink,
    FiSearch,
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
    '<label for="username" class="form-label">Username</label>',
    '<div class="input-group">',
    '  <span class="input-group-text">@</span>',
    '  <input class="form-control" id="username"',
    '         aria-describedby="username-help">',
    "</div>",
    '<div class="form-text" id="username-help">',
    "  Use letters and numbers only.",
    "</div>",
].join("\n");

const urlCode = [
    '<label for="profile-url" class="form-label">',
    "  Profile address",
    "</label>",
    '<div class="input-group">',
    '  <span class="input-group-text">https://site.test/</span>',
    '  <input class="form-control" id="profile-url"',
    '         aria-label="Profile name">',
    "</div>",
].join("\n");

const moneyCode = [
    '<label for="price" class="form-label">Price</label>',
    '<div class="input-group">',
    '  <span class="input-group-text">$</span>',
    '  <input class="form-control" id="price"',
    '         inputmode="decimal" aria-label="Price in dollars">',
    '  <span class="input-group-text">.00</span>',
    "</div>",
].join("\n");

const buttonCode = [
    '<label for="site-search" class="visually-hidden">',
    "  Search articles",
    "</label>",
    '<div class="input-group">',
    '  <input class="form-control" id="site-search"',
    '         placeholder="Search articles">',
    '  <button class="btn btn-primary" type="button">Search</button>',
    "</div>",
].join("\n");

const checkboxCode = [
    '<div class="input-group">',
    '  <div class="input-group-text">',
    '    <input class="form-check-input mt-0" type="checkbox"',
    '           id="newsletter" aria-label="Subscribe to newsletter">',
    "  </div>",
    '  <label class="form-control" for="newsletter">',
    "    Send me the monthly newsletter",
    "  </label>",
    "</div>",
].join("\n");

const sizingCode = [
    '<div class="input-group input-group-sm">',
    '  <span class="input-group-text">Small</span>',
    '  <input class="form-control" aria-label="Small sized input">',
    "</div>",
    '<div class="input-group">',
    '  <span class="input-group-text">Default</span>',
    '  <input class="form-control" aria-label="Default sized input">',
    "</div>",
    '<div class="input-group input-group-lg">',
    '  <span class="input-group-text">Large</span>',
    '  <input class="form-control" aria-label="Large sized input">',
    "</div>",
].join("\n");

const exercises = [
    {
        title: "Add a country prefix to a phone field",
        answer: 'Put a span with class="input-group-text" containing +1 before the form-control input. Give the input a visible label such as Phone number and an id that matches the label for attribute.',
    },
    {
        title: "Show a file extension after a filename field",
        answer: 'Place the text input and a span with class="input-group-text" containing .csv inside one input-group wrapper. The suffix is a visual hint, so the input still needs its own useful label.',
    },
    {
        title: "Make a compact search control",
        answer: 'Put input-group and input-group-sm on the outer wrapper. Keep the form-control on the input and use a real button with type="button" or a submit button inside a form.',
    },
    {
        title: "Attach a checkbox to a text field",
        answer: "Place the checkbox in an input-group-text wrapper and give it an accessible name. The text field also needs a label or aria-label because the checkbox name does not label the text input.",
    },
    {
        title: "Add help text to an input group",
        answer: "Place the help text after the input-group, give it an id, and reference that id from the input using aria-describedby. Keep the label outside the input-group.",
    },
];

const InputGroup = () => {
    const [username, setUsername] = useState("ashish");
    const [amount, setAmount] = useState("24.50");
    const [subscribed, setSubscribed] = useState(true);

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/forms">Forms</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Input group</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> FORMS / 06
                        </p>
                        <h1>Bring related controls together.</h1>
                        <p className={styles.heroText}>
                            An input group joins a text field with a short prefix, suffix, checkbox,
                            or button. Use it when those pieces form one clear control, such as a
                            username handle, a price, or a search field.
                        </p>
                        <div className={styles.heroActions}>
                            <a href="#input-group-basics" className={styles.primaryAction}>
                                Explore input groups <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/forms/input-group/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="A username input with an at sign prefix"
                    >
                        <div className={styles.visualTop}>
                            <span>CONTROL ANATOMY</span>
                            <span>ADDON + FIELD</span>
                        </div>
                        <div className={styles.heroControl}>
                            <span className={styles.heroAddon}>@</span>
                            <span className={styles.heroInput}>your-name</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <div className={styles.heroLabels}>
                            <span>prefix</span>
                            <FiArrowRight aria-hidden="true" />
                            <span>editable value</span>
                            <FiArrowRight aria-hidden="true" />
                            <span>one group</span>
                        </div>
                        <p>
                            <FiCheck aria-hidden="true" /> A shared border makes related parts read
                            as one control.
                        </p>
                    </div>
                </header>

                <section className={styles.introSection} id="input-group-basics">
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Use a group when a field needs a small, fixed companion.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            Bootstrap's <code>.input-group</code> is a flex wrapper. Put a supported
                            input or select next to an addon, button, or button group, and Bootstrap
                            aligns their edges and borders.
                        </p>
                        <p>
                            The addon should clarify the value or action, not replace a label. A
                            visible label usually sits just above the whole group. Keep longer
                            instructions outside the wrapper so they can wrap naturally.
                        </p>
                    </div>
                    <div className={styles.anatomy}>
                        <span>
                            <b>input-group</b>
                            <small>outer layout wrapper</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>input-group-text</b>
                            <small>short text or check</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>form-control</b>
                            <small>the editable field</small>
                        </span>
                    </div>
                </section>

                <section className={styles.basicSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / PREFIX AND SUFFIX</p>
                            <h2>Start with a short addon and one labeled field.</h2>
                        </div>
                        <p>
                            The addon can appear before or after the field. The visible label
                            belongs outside the group, while the help text can describe how to fill
                            it in.
                        </p>
                    </div>
                    <div className={styles.basicGrid}>
                        <div className={styles.livePreview}>
                            <span className={styles.previewLabel}>LIVE EXAMPLE</span>
                            <label htmlFor="demo-username">Username</label>
                            <div className="input-group">
                                <span className="input-group-text">@</span>
                                <input
                                    className="form-control"
                                    id="demo-username"
                                    value={username}
                                    onChange={(event) => setUsername(event.target.value)}
                                    aria-describedby="demo-username-help"
                                />
                            </div>
                            <div className="form-text" id="demo-username-help">
                                Your public profile will use this name.
                            </div>
                            <p className={styles.previewNote}>
                                Preview address:{" "}
                                <strong>example.test/@{username || "your-name"}</strong>
                            </p>
                        </div>
                        <CodeBlock label="Labeled username with a prefix">{basicCode}</CodeBlock>
                    </div>
                    <div className={styles.infoStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Place the label before the wrapper. Bootstrap's documentation also
                            recommends keeping labels outside input groups.{" "}
                            <code>aria-describedby</code> connects optional help text to the field.
                        </p>
                    </div>
                </section>

                <section className={styles.patternSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / COMMON TEXT ADDONS</p>
                            <h2>Prefixes and suffixes can explain the expected value.</h2>
                        </div>
                        <p>
                            Use a short unit, domain prefix, or currency marker. Avoid putting
                            important instructions only inside placeholder text.
                        </p>
                    </div>
                    <div className={styles.patternGrid}>
                        <article className={styles.patternCard}>
                            <div className={styles.patternHeading}>
                                <span>PROFILE ADDRESS</span>
                                <FiLink aria-hidden="true" />
                            </div>
                            <label htmlFor="demo-url">Choose your profile name</label>
                            <div className="input-group">
                                <span className="input-group-text">site.test/</span>
                                <input
                                    className="form-control"
                                    id="demo-url"
                                    defaultValue="ashish"
                                    aria-label="Profile name"
                                />
                            </div>
                            <small>The fixed domain is outside the editable value.</small>
                        </article>
                        <article className={styles.patternCard}>
                            <div className={styles.patternHeading}>
                                <span>PRICE ENTRY</span>
                                <FiCheck aria-hidden="true" />
                            </div>
                            <label htmlFor="demo-price">Amount in dollars</label>
                            <div className="input-group">
                                <span className="input-group-text">$</span>
                                <input
                                    className="form-control"
                                    id="demo-price"
                                    inputMode="decimal"
                                    value={amount}
                                    onChange={(event) => setAmount(event.target.value)}
                                />
                                <span className="input-group-text">USD</span>
                            </div>
                            <small>
                                Price entered: {amount ? `$${amount} USD` : "no amount yet"}
                            </small>
                        </article>
                    </div>
                    <div className={styles.codePair}>
                        <CodeBlock label="Fixed site prefix">{urlCode}</CodeBlock>
                        <CodeBlock label="Currency prefix and suffix">{moneyCode}</CodeBlock>
                    </div>
                </section>

                <section className={styles.buttonSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / BUTTON ADDONS</p>
                            <h2>Attach a related action to the field.</h2>
                        </div>
                        <p>
                            A search field is a familiar example. Use a real button and place the
                            controls inside a form when submitting data.
                        </p>
                    </div>
                    <div className={styles.buttonGrid}>
                        <div className={styles.searchPreview}>
                            <span className={styles.previewLabel}>ARTICLE SEARCH</span>
                            <label htmlFor="demo-search" className="visually-hidden">
                                Search articles
                            </label>
                            <div className="input-group">
                                <span className="input-group-text">
                                    <FiSearch aria-hidden="true" />
                                </span>
                                <input
                                    className="form-control"
                                    id="demo-search"
                                    placeholder="Try ‘forms’"
                                />
                                <button className="btn btn-primary" type="button">
                                    Search
                                </button>
                            </div>
                            <p>
                                <FiInfo aria-hidden="true" /> This button is a visual demo. Connect
                                it to a form submit handler in a real app.
                            </p>
                        </div>
                        <CodeBlock label="Search input with button addon">{buttonCode}</CodeBlock>
                    </div>
                    <div className={styles.buttonTips}>
                        <article>
                            <b>Use button</b>
                            <span>when the addon performs an action.</span>
                        </article>
                        <article>
                            <b>Use input-group-text</b>
                            <span>for static text such as $, @, or a unit.</span>
                        </article>
                        <article>
                            <b>Name the field</b>
                            <span>with a visible label or an accessible name.</span>
                        </article>
                    </div>
                </section>

                <section className={styles.optionsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / CHECKBOXES AND RADIOS</p>
                            <h2>A choice can sit in the addon area too.</h2>
                        </div>
                        <p>
                            Wrap a checkbox or radio inside input-group-text. Give the choice and
                            the neighboring text field separate accessible names.
                        </p>
                    </div>
                    <div className={styles.optionsGrid}>
                        <div className={styles.optionPreview}>
                            <span className={styles.previewLabel}>EMAIL PREFERENCE</span>
                            <div className="input-group">
                                <div className="input-group-text">
                                    <input
                                        className="form-check-input mt-0"
                                        type="checkbox"
                                        id="demo-newsletter"
                                        checked={subscribed}
                                        onChange={(event) => setSubscribed(event.target.checked)}
                                        aria-label="Subscribe to monthly newsletter"
                                    />
                                </div>
                                <label className="form-control" htmlFor="demo-newsletter">
                                    Subscribe to the monthly newsletter
                                </label>
                            </div>
                            <p>
                                {subscribed
                                    ? "You are opted in for this demo."
                                    : "You are opted out for this demo."}
                            </p>
                        </div>
                        <CodeBlock label="Checkbox addon with a named choice">
                            {checkboxCode}
                        </CodeBlock>
                    </div>
                </section>

                <section className={styles.sizingSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / SIZING AND MULTIPLE PARTS</p>
                            <h2>Set size on the group, then add only what the task needs.</h2>
                        </div>
                        <p>
                            Use <code>input-group-sm</code> or <code>input-group-lg</code> on the
                            wrapper. Group sizing changes its children, so do not add a separate
                            size class to every control.
                        </p>
                    </div>
                    <div className={styles.sizingGrid}>
                        <div className={styles.sizePreview}>
                            <span className={styles.previewLabel}>GROUP SIZES</span>
                            <div className="input-group input-group-sm">
                                <span className="input-group-text">Small</span>
                                <input className="form-control" aria-label="Small group example" />
                            </div>
                            <div className="input-group">
                                <span className="input-group-text">Default</span>
                                <input
                                    className="form-control"
                                    aria-label="Default group example"
                                />
                            </div>
                            <div className="input-group input-group-lg">
                                <span className="input-group-text">Large</span>
                                <input className="form-control" aria-label="Large group example" />
                            </div>
                        </div>
                        <CodeBlock label="Sizing belongs to the outer wrapper">
                            {sizingCode}
                        </CodeBlock>
                    </div>
                    <div className={styles.multipleNote}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Multiple fields can share a group, but each needs its own accessible
                            name. Bootstrap notes that validation styles are supported for groups
                            with a single input, so prefer one field per group when you need
                            built-in validation styling.
                        </p>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.accessibilityIcon}>
                        <FiCheck aria-hidden="true" />
                    </div>
                    <div className={styles.accessibilityCopy}>
                        <p className={styles.eyebrow}>ACCESSIBILITY CHECK</p>
                        <h2>The visual addon does not automatically label the input.</h2>
                        <p>
                            Keep a visible <code>label</code> connected with matching{" "}
                            <code>for</code> and <code>id</code> values. If the design cannot show a
                            visible label, provide a concise <code>aria-label</code>. Connect
                            instructions with <code>aria-describedby</code>, and use a button
                            element for actions so keyboard behavior works as expected.
                        </p>
                    </div>
                    <div className={styles.accessibilityChecklist}>
                        <span>
                            <FiCheck aria-hidden="true" /> Label the actual input
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Keep help text outside the group
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Give every checkbox its own name
                        </span>
                    </div>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.practiceHeader}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your understanding.</h2>
                            <p>
                                Try to explain the structure before opening each answer. These short
                                tasks reinforce the wrapper, addon, label, and sizing rules.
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
                            <p className={styles.eyebrow}>CHALLENGE / BUILD A COMPLETE CONTROL</p>
                            <h2>Create a shareable profile URL field.</h2>
                            <p>
                                Build one group with a fixed <code>https://example.com/u/</code>{" "}
                                prefix, a field for the profile slug, and a copy button. Include a
                                visible label, a short help message, and an accessible name for the
                                button. The answer below shows the markup shape.
                            </p>
                        </div>
                        <span className={styles.challengeIcon}>
                            <FiCode aria-hidden="true" />
                        </span>
                    </div>
                    <CodeBlock label="Challenge solution">
                        {[
                            '<label for="profile-slug" class="form-label">Profile URL</label>',
                            '<div class="input-group">',
                            '  <span class="input-group-text">https://example.com/u/</span>',
                            '  <input class="form-control" id="profile-slug"',
                            '         aria-describedby="profile-help">',
                            '  <button class="btn btn-outline-primary" type="button"',
                            '          aria-label="Copy profile URL">Copy</button>',
                            "</div>",
                            '<div class="form-text" id="profile-help">',
                            "  Use lowercase letters, numbers, and hyphens.",
                            "</div>",
                        ].join("\n")}
                    </CodeBlock>
                    <p className={styles.challengeNote}>
                        <FiCheck aria-hidden="true" /> A production copy button should copy the
                        assembled URL and announce success to the user.
                    </p>
                </section>

                <section className={styles.referenceSection}>
                    <div>
                        <p className={styles.eyebrow}>KEEP LEARNING</p>
                        <h2>Use the official reference when you need more patterns.</h2>
                        <p>
                            Bootstrap documents wrapping, buttons, sizing, checkboxes, and other
                            input group combinations.
                        </p>
                    </div>
                    <div className={styles.referenceLinks}>
                        <a
                            href="https://getbootstrap.com/docs/5.3/forms/input-group/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Input group docs <FiExternalLink aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/forms/form-control/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Form controls <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </section>

                <nav className={styles.pageNavigation} aria-label="Forms topic navigation">
                    <NavLink to="/forms/range" className={styles.previousLink}>
                        <span>PREVIOUS TOPIC</span>
                        <b>
                            <FiArrowRight aria-hidden="true" /> Range
                        </b>
                    </NavLink>
                    <NavLink to="/forms/floating-labels" className={styles.nextLink}>
                        <span>NEXT TOPIC</span>
                        <b>
                            Floating labels <FiArrowRight aria-hidden="true" />
                        </b>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default InputGroup;
