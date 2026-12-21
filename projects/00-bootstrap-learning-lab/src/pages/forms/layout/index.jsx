import { useState } from "react";
import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiGrid,
    FiInfo,
    FiLayers,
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

const verticalCode = [
    "<form>",
    '  <div class="mb-3">',
    '    <label for="email" class="form-label">Email</label>',
    '    <input type="email" class="form-control" id="email">',
    "  </div>",
    '  <div class="mb-3">',
    '    <label for="message" class="form-label">Message</label>',
    '    <textarea class="form-control" id="message"></textarea>',
    "  </div>",
    '  <button class="btn btn-primary" type="submit">Send</button>',
    "</form>",
].join("\n");

const gridCode = [
    '<form class="row g-3">',
    '  <div class="col-md-6">',
    '    <label for="first-name" class="form-label">First name</label>',
    '    <input class="form-control" id="first-name">',
    "  </div>",
    '  <div class="col-md-6">',
    '    <label for="last-name" class="form-label">Last name</label>',
    '    <input class="form-control" id="last-name">',
    "  </div>",
    '  <div class="col-12">',
    '    <label for="address" class="form-label">Address</label>',
    '    <input class="form-control" id="address">',
    "  </div>",
    "</form>",
].join("\n");

const horizontalCode = [
    '<div class="row mb-3">',
    '  <label for="account-email"',
    '         class="col-sm-3 col-form-label">Email</label>',
    '  <div class="col-sm-9">',
    '    <input type="email" class="form-control"',
    '           id="account-email">',
    "  </div>",
    "</div>",
].join("\n");

const inlineCode = [
    '<form class="row row-cols-lg-auto g-3 align-items-center">',
    '  <div class="col-12">',
    '    <label class="visually-hidden" for="filter-query">Search</label>',
    '    <input class="form-control" id="filter-query"',
    '           placeholder="Search records">',
    "  </div>",
    '  <div class="col-12">',
    '    <button class="btn btn-primary" type="submit">Filter</button>',
    "  </div>",
    "</form>",
].join("\n");

const exercises = [
    {
        title: "Separate two stacked fields consistently",
        answer: "Place each label and control in its own wrapper, then add mb-3 to each wrapper. Using the same bottom margin utility keeps vertical spacing predictable.",
    },
    {
        title: "Put first and last name side by side on medium screens",
        answer: "Use a row with g-3. Put each field group in col-md-6. Each column becomes half width from the medium breakpoint upward and stacks below it.",
    },
    {
        title: "Make an address field span the whole form row",
        answer: "Put the address group in a col-12 column within the row. Add the normal label and control inside that column.",
    },
    {
        title: "Align labels to the left of their controls",
        answer: "Use a row for each field, give the label columns such as col-sm-3 col-form-label, and put the control in a sibling col-sm-9 wrapper. At smaller widths the columns stack.",
    },
    {
        title: "Keep an icon-only or compact inline form accessible",
        answer: "Use a visually-hidden label connected to every input by for and id. Build the row with responsive columns and gutters, and set an explicit button type.",
    },
];

const FormLayout = () => {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [city, setCity] = useState("");
    const [layoutMessage, setLayoutMessage] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        setLayoutMessage(
            `Preview saved for ${firstName || "your"} ${lastName || "profile"}${city ? ` in ${city}` : ""}.`,
        );
    };

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/forms">Forms</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Form layout</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiGrid aria-hidden="true" /> FORMS / 08
                        </p>
                        <h1>Arrange fields so a form feels easy to complete.</h1>
                        <p className={styles.heroText}>
                            Bootstrap form layout combines labels and controls with spacing
                            utilities, grid columns, gutters, and responsive breakpoints. Start with
                            a clear reading order, then choose the layout that helps people enter
                            related information together.
                        </p>
                        <div className={styles.heroActions}>
                            <a href="#form-layout-basics" className={styles.primaryAction}>
                                Explore form layouts <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/forms/layout/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Form fields arranged into two columns that stack on small screens"
                    >
                        <div className={styles.visualTop}>
                            <span>RESPONSIVE FORM</span>
                            <span>STACK TO GRID</span>
                        </div>
                        <div className={styles.visualForm}>
                            <div>
                                <i>01</i>
                                <span>
                                    <b>First name</b>
                                    <small>col-md-6</small>
                                </span>
                            </div>
                            <div>
                                <i>02</i>
                                <span>
                                    <b>Last name</b>
                                    <small>col-md-6</small>
                                </span>
                            </div>
                            <div className={styles.wideField}>
                                <i>03</i>
                                <span>
                                    <b>Email address</b>
                                    <small>col-12</small>
                                </span>
                            </div>
                        </div>
                        <div className={styles.breakpointLine}>
                            <span>small screen: stacked</span>
                            <FiArrowRight aria-hidden="true" />
                            <span>medium screen: two columns</span>
                        </div>
                        <p>
                            <FiCheck aria-hidden="true" /> A useful layout preserves reading order
                            at every width.
                        </p>
                    </div>
                </header>

                <section className={styles.introSection} id="form-layout-basics">
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>START WITH STRUCTURE</p>
                        <h2>Group each label with its field, then add layout.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            A <code>form</code> contains related fields and submit actions.
                            Bootstrap does not give the form element its own layout by default; form
                            controls usually stack because they are block-level and full width.
                        </p>
                        <p>
                            Add spacing with margin utilities, or use the grid when fields need
                            multiple columns. Keep labels visible, set button types explicitly, and
                            make sure the tab order follows the same order as the page.
                        </p>
                    </div>
                    <div className={styles.anatomy}>
                        <span>
                            <b>form</b>
                            <small>related controls</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>field group</b>
                            <small>label, control, help</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>grid or spacing</b>
                            <small>layout rules</small>
                        </span>
                    </div>
                </section>

                <section className={styles.verticalSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / VERTICAL FORMS</p>
                            <h2>Use a simple stack for short, focused forms.</h2>
                        </div>
                        <p>
                            Wrap each label and control in a block, then use a consistent bottom
                            margin such as mb-3. This is often the clearest starting layout.
                        </p>
                    </div>
                    <div className={styles.verticalGrid}>
                        <form className={styles.verticalPreview} onSubmit={handleSubmit}>
                            <span className={styles.previewLabel}>PROFILE DETAILS</span>
                            <div className="mb-3">
                                <label className="form-label" htmlFor="layout-first-name">
                                    First name
                                </label>
                                <input
                                    className="form-control"
                                    id="layout-first-name"
                                    value={firstName}
                                    onChange={(event) => setFirstName(event.target.value)}
                                    placeholder="For example, Maya"
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label" htmlFor="layout-last-name">
                                    Last name
                                </label>
                                <input
                                    className="form-control"
                                    id="layout-last-name"
                                    value={lastName}
                                    onChange={(event) => setLastName(event.target.value)}
                                    placeholder="For example, Patel"
                                />
                            </div>
                            <button className="btn btn-primary" type="submit">
                                Preview profile
                            </button>
                            {layoutMessage && (
                                <p className={styles.formStatus} role="status">
                                    {layoutMessage}
                                </p>
                            )}
                        </form>
                        <CodeBlock label="A clear vertical form">{verticalCode}</CodeBlock>
                    </div>
                    <div className={styles.infoStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Bootstrap's spacing utilities make a good default. Pick one direction,
                            such as bottom margin, and use it consistently instead of mixing top and
                            bottom margins unpredictably.
                        </p>
                    </div>
                </section>

                <section className={styles.gridSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / GRID FORM</p>
                            <h2>Use responsive columns for related fields.</h2>
                        </div>
                        <p>
                            Put a row and gutter utilities on the form, then assign a column width
                            to each field group. Breakpoint classes let fields stack first and share
                            a row on wider screens.
                        </p>
                    </div>
                    <div className={styles.gridPreviewWrap}>
                        <span className={styles.previewLabel}>EDIT THE FIELDS</span>
                        <form className="row g-3" onSubmit={(event) => event.preventDefault()}>
                            <div className="col-md-6">
                                <label className="form-label" htmlFor="grid-first">
                                    First name
                                </label>
                                <input
                                    className="form-control"
                                    id="grid-first"
                                    placeholder="Maya"
                                />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label" htmlFor="grid-last">
                                    Last name
                                </label>
                                <input
                                    className="form-control"
                                    id="grid-last"
                                    placeholder="Patel"
                                />
                            </div>
                            <div className="col-12">
                                <label className="form-label" htmlFor="grid-email">
                                    Email address
                                </label>
                                <input
                                    className="form-control"
                                    type="email"
                                    id="grid-email"
                                    placeholder="maya@example.com"
                                />
                                <div className="form-text">
                                    We will use this for account updates.
                                </div>
                            </div>
                            <div className="col-md-8">
                                <label className="form-label" htmlFor="grid-city">
                                    City
                                </label>
                                <input
                                    className="form-control"
                                    id="grid-city"
                                    value={city}
                                    onChange={(event) => setCity(event.target.value)}
                                    placeholder="Bengaluru"
                                />
                            </div>
                            <div className="col-md-4">
                                <label className="form-label" htmlFor="grid-postal">
                                    Postal code
                                </label>
                                <input
                                    className="form-control"
                                    id="grid-postal"
                                    placeholder="560001"
                                />
                            </div>
                            <div className="col-12">
                                <div className="form-check">
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        id="grid-updates"
                                    />
                                    <label className="form-check-label" htmlFor="grid-updates">
                                        Send me occasional product updates
                                    </label>
                                </div>
                            </div>
                            <div className="col-12">
                                <button className="btn btn-primary" type="submit">
                                    Save details
                                </button>
                            </div>
                        </form>
                    </div>
                    <div className={styles.gridNotes}>
                        <article>
                            <b>row</b>
                            <span>Starts a grid row and contains columns.</span>
                        </article>
                        <article>
                            <b>g-3</b>
                            <span>Adds horizontal and vertical space between columns.</span>
                        </article>
                        <article>
                            <b>col-md-6</b>
                            <span>Half width at medium screens and up, full width below.</span>
                        </article>
                    </div>
                    <CodeBlock label="Two-column form that stacks on small screens">
                        {gridCode}
                    </CodeBlock>
                </section>

                <section className={styles.horizontalSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / HORIZONTAL FORM</p>
                            <h2>Align labels beside controls on wider screens.</h2>
                        </div>
                        <p>
                            Use a row for each field, a smaller column for the label, and a larger
                            column for the control. Add col-form-label to align the label
                            vertically.
                        </p>
                    </div>
                    <div className={styles.horizontalGrid}>
                        <div className={styles.horizontalPreview}>
                            <span className={styles.previewLabel}>ACCOUNT SETTINGS</span>
                            <div className="row mb-3">
                                <label
                                    className="col-sm-3 col-form-label"
                                    htmlFor="horizontal-email"
                                >
                                    Email
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="email"
                                        className="form-control"
                                        id="horizontal-email"
                                        defaultValue="maya@example.com"
                                    />
                                </div>
                            </div>
                            <div className="row mb-3">
                                <label
                                    className="col-sm-3 col-form-label"
                                    htmlFor="horizontal-role"
                                >
                                    Role
                                </label>
                                <div className="col-sm-9">
                                    <select
                                        className="form-select"
                                        id="horizontal-role"
                                        defaultValue="editor"
                                    >
                                        <option value="reader">Reader</option>
                                        <option value="editor">Editor</option>
                                        <option value="admin">Administrator</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        <CodeBlock label="Horizontal label and control columns">
                            {horizontalCode}
                        </CodeBlock>
                    </div>
                    <div className={styles.infoStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            At narrow widths, <code>col-sm-*</code> columns stack naturally. This
                            keeps labels and inputs readable on phones without a separate mobile
                            layout.
                        </p>
                    </div>
                </section>

                <section className={styles.inlineSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / COMPACT INLINE FORM</p>
                            <h2>Use auto-sized columns for a short toolbar form.</h2>
                        </div>
                        <p>
                            Inline layouts suit compact filters or search tools with only a few
                            controls. They should still wrap cleanly on small screens.
                        </p>
                    </div>
                    <div className={styles.inlineGrid}>
                        <form
                            className="row row-cols-lg-auto g-3 align-items-center"
                            onSubmit={(event) => event.preventDefault()}
                        >
                            <div className="col-12">
                                <label className="visually-hidden" htmlFor="layout-filter">
                                    Search records
                                </label>
                                <input
                                    className="form-control"
                                    id="layout-filter"
                                    placeholder="Search records"
                                />
                            </div>
                            <div className="col-12">
                                <label className="visually-hidden" htmlFor="layout-status">
                                    Status
                                </label>
                                <select
                                    className="form-select"
                                    id="layout-status"
                                    defaultValue="all"
                                >
                                    <option value="all">All statuses</option>
                                    <option value="open">Open</option>
                                    <option value="closed">Closed</option>
                                </select>
                            </div>
                            <div className="col-12">
                                <button type="submit" className="btn btn-primary">
                                    Filter
                                </button>
                            </div>
                        </form>
                        <CodeBlock label="Compact filter form">{inlineCode}</CodeBlock>
                    </div>
                    <p className={styles.inlineNote}>
                        <FiCheck aria-hidden="true" /> Compact forms still need accessible labels. A
                        visually hidden label stays available to screen readers.
                    </p>
                </section>

                <section className={styles.guidanceSection}>
                    <div className={styles.guidanceIcon}>
                        <FiLayers aria-hidden="true" />
                    </div>
                    <div className={styles.guidanceCopy}>
                        <p className={styles.eyebrow}>LAYOUT DECISION GUIDE</p>
                        <h2>Choose the simplest layout that groups information well.</h2>
                        <p>
                            Vertical forms are a strong default for small screens and simple tasks.
                            Use a grid for related fields such as first and last name. Horizontal
                            rows can work in account settings. Inline layouts are best for compact
                            filters, not long forms.
                        </p>
                    </div>
                    <div className={styles.decisionCards}>
                        <span>
                            <FiCheck aria-hidden="true" /> Easy scan
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Logical tab order
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Responsive columns
                        </span>
                    </div>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.practiceHeader}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Review the layout building blocks.</h2>
                            <p>
                                Try to choose the correct wrapper and breakpoint before opening each
                                answer.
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
                            <p className={styles.eyebrow}>CHALLENGE / BUILD A CONTACT FORM</p>
                            <h2>Arrange a small contact form for every screen.</h2>
                            <p>
                                Create name and email fields in two medium-width columns, a
                                full-width message field, a checkbox, and a submit button. Add a
                                label for each control, a short help hint, and consistent gutters.
                                The sample below shows the main grid pattern.
                            </p>
                        </div>
                        <span className={styles.challengeIcon}>
                            <FiCode aria-hidden="true" />
                        </span>
                    </div>
                    <CodeBlock label="Challenge solution: responsive contact form">
                        {[
                            '<form class="row g-3">',
                            '  <div class="col-md-6">',
                            '    <label for="contact-name" class="form-label">Name</label>',
                            '    <input class="form-control" id="contact-name">',
                            "  </div>",
                            '  <div class="col-md-6">',
                            '    <label for="contact-email" class="form-label">Email</label>',
                            '    <input type="email" class="form-control" id="contact-email">',
                            "  </div>",
                            '  <div class="col-12">',
                            '    <label for="contact-message" class="form-label">Message</label>',
                            '    <textarea class="form-control" id="contact-message"></textarea>',
                            "  </div>",
                            '  <div class="col-12">',
                            '    <button type="submit" class="btn btn-primary">Send</button>',
                            "  </div>",
                            "</form>",
                        ].join("\n")}
                    </CodeBlock>
                    <p className={styles.challengeNote}>
                        <FiCheck aria-hidden="true" /> Resize the page and use Tab to confirm the
                        visual layout and keyboard order both make sense.
                    </p>
                </section>

                <section className={styles.referenceSection}>
                    <div>
                        <p className={styles.eyebrow}>KEEP LEARNING</p>
                        <h2>Use the official guide for more layout combinations.</h2>
                        <p>
                            Bootstrap documents grid forms, horizontal forms, column sizing,
                            gutters, and compact inline patterns.
                        </p>
                    </div>
                    <div className={styles.referenceLinks}>
                        <a
                            href="https://getbootstrap.com/docs/5.3/forms/layout/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Form layout docs <FiExternalLink aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/layout/grid/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Grid system docs <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </section>

                <nav className={styles.pageNavigation} aria-label="Forms topic navigation">
                    <NavLink to="/forms/floating-labels" className={styles.previousLink}>
                        <span>PREVIOUS TOPIC</span>
                        <b>
                            <FiArrowRight aria-hidden="true" /> Floating labels
                        </b>
                    </NavLink>
                    <NavLink to="/forms/validation" className={styles.nextLink}>
                        <span>NEXT TOPIC</span>
                        <b>
                            Validation <FiArrowRight aria-hidden="true" />
                        </b>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default FormLayout;
