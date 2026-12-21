import { useState } from "react";
import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiGrid,
    FiHeart,
    FiInfo,
    FiList,
    FiPlus,
    FiSave,
    FiTrash2,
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

const variants = [
    { label: "Primary", className: "primary", purpose: "Main action" },
    { label: "Secondary", className: "secondary", purpose: "Supporting action" },
    { label: "Success", className: "success", purpose: "Positive action" },
    { label: "Danger", className: "danger", purpose: "Destructive action" },
    { label: "Warning", className: "warning", purpose: "Careful action" },
    { label: "Info", className: "info", purpose: "Informational action" },
    { label: "Light", className: "light", purpose: "Subtle action" },
    { label: "Dark", className: "dark", purpose: "High contrast action" },
    { label: "Link", className: "link", purpose: "Low emphasis action" },
];

const variantCode = [
    '<button type="button" class="btn btn-primary">Save changes</button>',
    '<button type="button" class="btn btn-secondary">Cancel</button>',
    '<button type="button" class="btn btn-danger">Delete draft</button>',
    '<button type="button" class="btn btn-link">Learn more</button>',
].join("\n");

const outlineCode = [
    '<button type="button" class="btn btn-outline-primary">',
    "  Preview changes",
    "</button>",
    '<button type="button" class="btn btn-outline-danger">',
    "  Remove item",
    "</button>",
].join("\n");

const sizeCode = [
    '<button type="button" class="btn btn-primary btn-lg">Large</button>',
    '<button type="button" class="btn btn-primary">Default</button>',
    '<button type="button" class="btn btn-primary btn-sm">Small</button>',
].join("\n");

const typesCode = [
    '<button type="button" class="btn btn-primary">Open preview</button>',
    '<button type="submit" class="btn btn-primary">Save form</button>',
    '<a class="btn btn-outline-secondary" href="/help">Read help</a>',
].join("\n");

const disabledCode = [
    '<button type="button" class="btn btn-primary" disabled>',
    "  Save changes",
    "</button>",
    "",
    '<a class="btn btn-primary disabled" href="/next"',
    '  aria-disabled="true" tabindex="-1">Continue</a>',
].join("\n");

const groupCode = [
    '<div class="btn-group" role="group" aria-label="Choose a view">',
    '  <button type="button" class="btn btn-outline-primary"',
    '    aria-pressed="true">List</button>',
    '  <button type="button" class="btn btn-outline-primary"',
    '    aria-pressed="false">Grid</button>',
    "</div>",
].join("\n");

const iconCode = [
    '<button type="button" class="btn btn-outline-danger"',
    '  aria-label="Remove saved item">',
    '  <svg aria-hidden="true" focusable="false">...</svg>',
    "</button>",
].join("\n");

const exercises = [
    {
        title: "Make a button that submits a form",
        answer: 'Use a real button with type="submit" inside the form. If the button is outside the form, connect it with the form attribute and the form id. Do not rely on the default button type.',
    },
    {
        title: "Style a link so it looks like a button but navigates to Help",
        answer: 'Keep an anchor because this action navigates. Add class="btn btn-outline-primary" and a real href to the Help destination. Do not change navigation into a button just for its appearance.',
    },
    {
        title: "Show a destructive action beside a safe action",
        answer: "Use a danger variant for Delete and a secondary or outline variant for Cancel. Give both actions clear labels, and consider asking for confirmation before deleting important data.",
    },
    {
        title: "Create an accessible icon-only delete control",
        answer: 'Use a button with a descriptive aria-label such as Remove saved item. Mark its decorative icon aria-hidden="true" so the icon name is not announced as duplicate content.',
    },
    {
        title: "Disable a link that should not be available yet",
        answer: 'An anchor has no native disabled state. Prefer rendering plain text when it is not available. If it must remain visible as a disabled control, remove href, add aria-disabled="true", remove it from the tab order only when that matches the interaction design, and style it as disabled.',
    },
];

const Buttons = () => {
    const [saved, setSaved] = useState(false);
    const [view, setView] = useState("list");
    const [buttonSize, setButtonSize] = useState("default");

    const sizeClass =
        buttonSize === "large" ? styles.large : buttonSize === "small" ? styles.small : "";

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/components">Components</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Buttons</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiPlus aria-hidden="true" /> COMPONENTS / 05
                        </p>
                        <h1>Make every action clear.</h1>
                        <p className={styles.heroText}>
                            Buttons help people submit, save, choose, and change things. Learn
                            Bootstrap's button variants, outlines, sizes, states, and groups, then
                            choose the right HTML element for each action.
                        </p>
                        <div className={styles.heroActions}>
                            <a href="#button-basics" className={styles.primaryAction}>
                                Explore buttons <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/components/buttons/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Save and cancel actions with a clear primary action"
                    >
                        <div className={styles.visualTop}>
                            <span>CHOOSE AN ACTION</span>
                            <span>PRIMARY + SECONDARY</span>
                        </div>
                        <div className={styles.dialogCard}>
                            <span className={styles.dialogIcon}>
                                <FiSave aria-hidden="true" />
                            </span>
                            <div>
                                <small>PROFILE SETTINGS</small>
                                <b>Keep your changes?</b>
                                <p>Your updated details are ready to save.</p>
                            </div>
                        </div>
                        <div className={styles.dialogActions}>
                            <button type="button" className={styles.previewOutline}>
                                Cancel
                            </button>
                            <button type="button" className={styles.previewPrimary}>
                                Save changes <FiCheck aria-hidden="true" />
                            </button>
                        </div>
                        <p className={styles.heroFoot}>
                            <FiInfo aria-hidden="true" /> State the action in the button label.
                        </p>
                    </div>
                </header>

                <section className={styles.introSection} id="button-basics">
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Start with what the control does.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            <code>.btn</code> is Bootstrap's base class for padding, alignment, and
                            shared button behavior. Add a variant such as <code>.btn-primary</code>{" "}
                            or <code>.btn-outline-secondary</code> to give an action its appearance.
                        </p>
                        <p>
                            Pick the HTML element based on behavior: use <code>button</code> to
                            perform an action, and use <code>a</code> to navigate. Styling should
                            not change the control's purpose or semantics.
                        </p>
                    </div>
                    <div className={styles.anatomy}>
                        <span>
                            <b>element</b>
                            <small>button or anchor</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>.btn</b>
                            <small>shared base style</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>variant + label</b>
                            <small>visual weight and action</small>
                        </span>
                    </div>
                </section>

                <section className={styles.variantsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / VARIANTS</p>
                            <h2>Use visual weight to show action priority.</h2>
                        </div>
                        <p>
                            Bootstrap provides contextual variants for common actions, plus a link
                            style. The words should explain the action even if someone does not
                            notice the color.
                        </p>
                    </div>
                    <div className={styles.variantGrid}>
                        {variants.map((variant) => (
                            <article className={styles.variantCard} key={variant.className}>
                                <span>{variant.purpose}</span>
                                <button
                                    type="button"
                                    className={`${styles.demoButton} ${styles[variant.className]}`}
                                >
                                    {variant.label}
                                </button>
                            </article>
                        ))}
                    </div>
                    <CodeBlock label="Common contextual variants">{variantCode}</CodeBlock>
                </section>

                <section className={styles.outlineSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / OUTLINE BUTTONS</p>
                            <h2>Keep secondary actions lighter.</h2>
                        </div>
                        <p>
                            Outline variants use a border and transparent background. They work well
                            for secondary actions beside a stronger primary action.
                        </p>
                    </div>
                    <div className={styles.outlineGrid}>
                        <div className={styles.outlinePreview}>
                            <span className={styles.previewLabel}>ACTIONS IN CONTEXT</span>
                            <div className={styles.actionPair}>
                                <button
                                    type="button"
                                    className={`${styles.demoButton} ${styles.outline}`}
                                >
                                    Preview changes
                                </button>
                                <button
                                    type="button"
                                    className={`${styles.demoButton} ${styles.primary}`}
                                >
                                    Publish page
                                </button>
                            </div>
                            <p>
                                One clear primary action. Preview remains available without
                                competing for attention.
                            </p>
                        </div>
                        <CodeBlock label="Outline variants">{outlineCode}</CodeBlock>
                    </div>
                </section>

                <section className={styles.sizesSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / SIZES</p>
                            <h2>Choose a size that fits the context.</h2>
                        </div>
                        <p>
                            Use the large and small size utilities when they improve the hierarchy.
                            Keep controls comfortably targetable, especially on touch screens.
                        </p>
                    </div>
                    <div className={styles.sizeGrid}>
                        <div className={styles.sizeDemo}>
                            <label htmlFor="button-size">Preview size</label>
                            <select
                                id="button-size"
                                value={buttonSize}
                                onChange={(event) => setButtonSize(event.target.value)}
                            >
                                <option value="large">Large</option>
                                <option value="default">Default</option>
                                <option value="small">Small</option>
                            </select>
                            <button
                                type="button"
                                className={`${styles.demoButton} ${styles.primary} ${sizeClass}`}
                            >
                                Continue <FiArrowRight aria-hidden="true" />
                            </button>
                            <p>The preview changes size as you select an option.</p>
                        </div>
                        <CodeBlock label="Bootstrap size utilities">{sizeCode}</CodeBlock>
                    </div>
                </section>

                <section className={styles.semanticsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / BUTTON OR LINK</p>
                            <h2>Keep the element aligned with its behavior.</h2>
                        </div>
                        <p>
                            Buttons perform an action on the current page. Links move to another
                            location. A link can look like a button, but it should still behave like
                            a link.
                        </p>
                    </div>
                    <div className={styles.semanticsGrid}>
                        <article className={styles.semanticCard}>
                            <span className={styles.semanticIcon}>
                                <FiPlus aria-hidden="true" />
                            </span>
                            <b>Action</b>
                            <p>Open a dialog, save a form, add an item, or change a setting.</p>
                            <code>&lt;button type="button"&gt;</code>
                        </article>
                        <article className={styles.semanticCard}>
                            <span className={styles.semanticIcon}>
                                <FiArrowRight aria-hidden="true" />
                            </span>
                            <b>Navigation</b>
                            <p>Open a help page, move to a route, or download a resource.</p>
                            <code>&lt;a href="..."&gt;</code>
                        </article>
                    </div>
                    <CodeBlock label="Use explicit button types">{typesCode}</CodeBlock>
                </section>

                <section className={styles.statesSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / STATES</p>
                            <h2>Make disabled and toggle states understandable.</h2>
                        </div>
                        <p>
                            Native disabled buttons cannot be activated or focused. For a button
                            that represents a persistent on/off choice, use aria-pressed and update
                            it when the state changes.
                        </p>
                    </div>
                    <div className={styles.stateGrid}>
                        <div className={styles.stateDemo}>
                            <span className={styles.previewLabel}>
                                DISABLED UNTIL FORM IS VALID
                            </span>
                            <button
                                type="button"
                                className={`${styles.demoButton} ${styles.primary}`}
                                disabled
                            >
                                Save changes
                            </button>
                            <p>
                                Disabled buttons should look disabled and have a clear reason nearby
                                in a real form.
                            </p>
                        </div>
                        <div className={styles.stateDemo}>
                            <span className={styles.previewLabel}>PRESSED STATE</span>
                            <button
                                type="button"
                                className={`${styles.demoButton} ${saved ? styles.liked : styles.outline}`}
                                aria-pressed={saved}
                                onClick={() => setSaved((value) => !value)}
                            >
                                <FiHeart aria-hidden="true" /> {saved ? "Saved" : "Save for later"}
                            </button>
                            <p aria-live="polite">
                                {saved ? "This item is saved." : "This item is not saved yet."}
                            </p>
                        </div>
                    </div>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Anchors do not support the disabled attribute. If a destination is
                            unavailable, prefer plain text. If you must display an unavailable link,
                            remove its href and communicate its disabled state accessibly.
                        </p>
                    </div>
                    <CodeBlock label="Disabled native button and unavailable link">
                        {disabledCode}
                    </CodeBlock>
                </section>

                <section className={styles.groupSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>06 / BUTTON GROUPS</p>
                            <h2>Group related actions and label the group.</h2>
                        </div>
                        <p>
                            Button groups keep related options together. Add role="group" and an
                            accessible label. For a toolbar with several groups, use role="toolbar"
                            and label both the toolbar and its groups.
                        </p>
                    </div>
                    <div className={styles.groupGrid}>
                        <div className={styles.groupDemo}>
                            <span className={styles.previewLabel}>CHOOSE A CONTENT VIEW</span>
                            <div
                                className={styles.buttonGroup}
                                role="group"
                                aria-label="Choose content view"
                            >
                                <button
                                    type="button"
                                    className={view === "list" ? styles.selected : ""}
                                    aria-pressed={view === "list"}
                                    onClick={() => setView("list")}
                                >
                                    <FiList aria-hidden="true" /> List
                                </button>
                                <button
                                    type="button"
                                    className={view === "grid" ? styles.selected : ""}
                                    aria-pressed={view === "grid"}
                                    onClick={() => setView("grid")}
                                >
                                    <FiGrid aria-hidden="true" /> Grid
                                </button>
                            </div>
                            <p aria-live="polite">Current view: {view}</p>
                        </div>
                        <CodeBlock label="Accessible button group">{groupCode}</CodeBlock>
                    </div>
                </section>

                <section className={styles.iconsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>07 / ICON BUTTONS</p>
                            <h2>Give icon-only controls an accessible name.</h2>
                        </div>
                        <p>
                            When the visible label is only an icon, provide a concise aria-label.
                            Hide decorative icons from assistive technology, and keep a visible
                            focus indicator.
                        </p>
                    </div>
                    <div className={styles.iconGrid}>
                        <div className={styles.iconPreview}>
                            <span className={styles.previewLabel}>ICON-ONLY ACTIONS</span>
                            <div className={styles.iconActions}>
                                <button type="button" aria-label="Add item">
                                    <FiPlus aria-hidden="true" />
                                </button>
                                <button type="button" aria-label="Save item">
                                    <FiSave aria-hidden="true" />
                                </button>
                                <button type="button" aria-label="Delete item">
                                    <FiTrash2 aria-hidden="true" />
                                </button>
                            </div>
                            <p>Tab to an icon control to see its focus outline.</p>
                        </div>
                        <CodeBlock label="Accessible icon-only button">{iconCode}</CodeBlock>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.accessIcon}>
                        <FiCheck aria-hidden="true" />
                    </div>
                    <div className={styles.accessCopy}>
                        <p className={styles.eyebrow}>ACCESSIBILITY CHECK</p>
                        <h2>Make actions easy to identify and operate.</h2>
                        <p>
                            Use descriptive labels, preserve visible keyboard focus, check text
                            contrast, and ensure touch targets are usable. Do not communicate
                            priority through color alone.
                        </p>
                    </div>
                    <div className={styles.accessList}>
                        <span>
                            <FiCheck aria-hidden="true" /> Label the outcome
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Keep focus visible
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Use the right element
                        </span>
                    </div>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.practiceHeader}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Choose the right button behavior.</h2>
                            <p>Answer each prompt before expanding it to check your work.</p>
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
                            <p className={styles.eyebrow}>CHALLENGE / BUILD A FORM ACTION BAR</p>
                            <h2>Give a profile form a clear action hierarchy.</h2>
                            <p>
                                Create a form action area with a secondary Cancel action and a
                                primary Save profile submit button. Include a disabled preview state
                                and keep both controls keyboard accessible.
                            </p>
                        </div>
                        <span className={styles.challengeIcon}>
                            <FiSave aria-hidden="true" />
                        </span>
                    </div>
                    <div className={styles.challengeGrid}>
                        <div className={styles.formPreview}>
                            <span className={styles.previewLabel}>CHALLENGE SOLUTION</span>
                            <div className={styles.formFields}>
                                <span>
                                    Display name <b>Ashish</b>
                                </span>
                                <span>
                                    Email address <b>ashish@example.com</b>
                                </span>
                            </div>
                            <div className={styles.formActions}>
                                <button
                                    type="button"
                                    className={`${styles.demoButton} ${styles.outline}`}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    className={`${styles.demoButton} ${styles.primary}`}
                                >
                                    <FiSave aria-hidden="true" /> Save profile
                                </button>
                            </div>
                        </div>
                        <CodeBlock label="Form action solution">
                            {[
                                '<form action="/profile" method="post">',
                                "  <!-- Profile fields go here -->",
                                '  <button type="button" class="btn btn-outline-secondary">',
                                "    Cancel",
                                "  </button>",
                                '  <button type="submit" class="btn btn-primary">',
                                "    Save profile",
                                "  </button>",
                                "</form>",
                            ].join("\n")}
                        </CodeBlock>
                    </div>
                    <p className={styles.challengeNote}>
                        <FiCheck aria-hidden="true" /> Cancel does not submit the form. Save profile
                        explicitly submits it.
                    </p>
                </section>

                <section className={styles.referenceSection}>
                    <div>
                        <p className={styles.eyebrow}>KEEP LEARNING</p>
                        <h2>Explore button variants, states, and groups.</h2>
                        <p>
                            Bootstrap documents button tags, outlines, sizes, disabled states,
                            toggle behavior, and accessible button groups.
                        </p>
                    </div>
                    <div className={styles.referenceLinks}>
                        <a
                            href="https://getbootstrap.com/docs/5.3/components/buttons/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Buttons documentation <FiExternalLink aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/components/button-group/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Button groups documentation <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </section>

                <nav className={styles.pageNavigation} aria-label="Components topic navigation">
                    <NavLink to="/components/breadcrumb" className={styles.previousLink}>
                        <span>PREVIOUS TOPIC</span>
                        <b>
                            <FiArrowRight aria-hidden="true" /> Breadcrumb
                        </b>
                    </NavLink>
                    <NavLink to="/components/button-group" className={styles.nextLink}>
                        <span>NEXT TOPIC</span>
                        <b>
                            Button group <FiArrowRight aria-hidden="true" />
                        </b>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default Buttons;
