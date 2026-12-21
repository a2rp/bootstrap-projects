import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiGrid,
    FiLayers,
    FiMonitor,
    FiSmartphone,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const patterns = [
    {
        id: "stacked",
        label: "Stacked fields",
        detail: "Keep each label, control, and hint in a vertical group.",
        className: "sampleStacked",
        code: '<div class="mb-3">\n  <label for="email" class="form-label">Email</label>\n  <input id="email" class="form-control" type="email">\n</div>',
        icon: FiLayers,
    },
    {
        id: "grid",
        label: "Responsive grid",
        detail: "Use row gutters and breakpoint columns for related fields.",
        className: "sampleGrid",
        code: '<form class="row g-3">\n  <div class="col-md-6">Name field</div>\n  <div class="col-md-6">Email field</div>\n  <div class="col-12">Team field</div>\n</form>',
        icon: FiGrid,
    },
    {
        id: "horizontal",
        label: "Horizontal form",
        detail: "Align labels and controls in columns on wider screens.",
        className: "sampleHorizontal",
        code: '<div class="row mb-3">\n  <label class="col-sm-3 col-form-label">Email</label>\n  <div class="col-sm-9">\n    <input class="form-control" type="email">\n  </div>\n</div>',
        icon: FiMonitor,
    },
];

const fields = [
    { id: "profile-name", label: "Full name", placeholder: "Alex Morgan", type: "text" },
    { id: "profile-email", label: "Work email", placeholder: "alex@example.com", type: "email" },
    { id: "profile-team", label: "Team", placeholder: "Choose a team", type: "select", wide: true },
];

const Page = () => {
    const [activePattern, setActivePattern] = useState("grid");
    const [saved, setSaved] = useState(false);
    const pattern = patterns.find((item) => item.id === activePattern);

    const handleSubmit = (event) => {
        event.preventDefault();
        setSaved(true);
    };

    return (
        <main className={styles.page}>
            <div className={styles.shell}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/forms">Forms</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Form layout</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.kicker}>
                            <FiGrid aria-hidden="true" /> FORMS / LAYOUT PATTERNS
                        </p>
                        <h1>Arrange fields so the next step feels obvious.</h1>
                        <p className={styles.heroSummary}>
                            Use Bootstrap spacing utilities and grid classes to organize form
                            fields. Compare stacked, responsive grid, and horizontal layouts, then
                            pick the structure that matches the task and screen size.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryButton} href="#layout-playground">
                                Try the layout patterns <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                className={styles.textButton}
                                href="https://getbootstrap.com/docs/5.3/forms/layout/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official layout docs <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                        <div className={styles.heroStats}>
                            <span>
                                <b>03</b> layout patterns
                            </span>
                            <i />
                            <span>
                                <b>01</b> responsive grid
                            </span>
                            <i />
                            <span>
                                <b>04</b> layout checks
                            </span>
                        </div>
                    </div>
                    <div
                        className={styles.heroArt}
                        aria-label="A form layout preview showing fields arranged in two columns"
                    >
                        <div className={styles.artTop}>
                            <span>
                                <i /> PROFILE FORM
                            </span>
                            <b>GRID / G-3</b>
                        </div>
                        <div className={styles.mockForm}>
                            <div className={styles.mockTitle}>
                                <span>
                                    <FiLayers aria-hidden="true" />
                                </span>
                                <div>
                                    <small>YOUR DETAILS</small>
                                    <b>Create your profile</b>
                                </div>
                            </div>
                            <div className={styles.mockFields}>
                                <div>
                                    <label>Full name</label>
                                    <i>Alex Morgan</i>
                                </div>
                                <div>
                                    <label>Work email</label>
                                    <i>alex@example.com</i>
                                </div>
                                <div className={styles.mockWide}>
                                    <label>Team</label>
                                    <i>Choose a team</i>
                                </div>
                            </div>
                            <div className={styles.mockButton}>
                                Continue <FiArrowRight aria-hidden="true" />
                            </div>
                        </div>
                        <div className={styles.artCaption}>
                            <FiSmartphone aria-hidden="true" />
                            <span>Columns stack naturally on narrow screens.</span>
                        </div>
                    </div>
                </header>

                <section className={styles.intro}>
                    <div>
                        <p className={styles.sectionLabel}>LAYOUT IS PART OF THE INSTRUCTIONS</p>
                        <h2>Group related fields and give each one room.</h2>
                    </div>
                    <p>
                        Bootstrap form controls are block-level and full width by default. Add
                        consistent spacing first, then use the grid when fields belong together and
                        a multi-column layout makes the form easier to scan.
                    </p>
                </section>

                <section className={styles.playground} id="layout-playground">
                    <div className={styles.playgroundHeading}>
                        <div>
                            <p className={styles.sectionLabel}>01 / INTERACTIVE LAYOUT LAB</p>
                            <h2>Switch the structure, keep the same fields.</h2>
                        </div>
                        <span className={styles.previewBadge}>
                            <i /> LIVE PREVIEW
                        </span>
                    </div>
                    <div
                        className={styles.layoutTabs}
                        role="group"
                        aria-label="Choose a form layout"
                    >
                        {patterns.map(({ id, label, icon: Icon }) => (
                            <button
                                aria-pressed={activePattern === id}
                                className={activePattern === id ? styles.layoutActive : ""}
                                key={id}
                                onClick={() => {
                                    setActivePattern(id);
                                    setSaved(false);
                                }}
                                type="button"
                            >
                                <Icon aria-hidden="true" />
                                <span>{label}</span>
                                <FiArrowRight aria-hidden="true" />
                            </button>
                        ))}
                    </div>
                    <div className={styles.previewArea}>
                        <div className={styles.previewCopy}>
                            <span>LAYOUT CHOICE / {pattern.id.toUpperCase()}</span>
                            <h3>{pattern.label}</h3>
                            <p>{pattern.detail} Resize the window to see the structure adapt.</p>
                            <div className={styles.breakpointNote}>
                                <FiSmartphone aria-hidden="true" />
                                <span>At small widths, keep fields in a clear reading order.</span>
                            </div>
                        </div>
                        <form className={styles.formCard} onSubmit={handleSubmit}>
                            <div className={styles.formCardTop}>
                                <span>PROFILE DETAILS</span>
                                <FiGrid aria-hidden="true" />
                            </div>
                            <div className={`${styles.sampleFields} ${styles[pattern.className]}`}>
                                {fields.map((field) => (
                                    <div
                                        className={`${styles.demoField} ${field.wide ? styles.demoFieldWide : ""}`}
                                        key={field.id}
                                    >
                                        <label htmlFor={field.id}>{field.label}</label>
                                        {field.type === "select" ? (
                                            <select defaultValue="" id={field.id} required>
                                                <option disabled value="">
                                                    {field.placeholder}
                                                </option>
                                                <option>Design</option>
                                                <option>Engineering</option>
                                                <option>Operations</option>
                                            </select>
                                        ) : (
                                            <input
                                                autoComplete={
                                                    field.type === "email" ? "email" : "name"
                                                }
                                                id={field.id}
                                                placeholder={field.placeholder}
                                                required
                                                type={field.type}
                                            />
                                        )}
                                    </div>
                                ))}
                            </div>
                            <div className={styles.formActions}>
                                <label>
                                    <input type="checkbox" /> Keep my profile private
                                </label>
                                <button type="submit">
                                    Save profile <FiArrowRight aria-hidden="true" />
                                </button>
                            </div>
                            <p aria-live="polite" className={styles.formStatus}>
                                {saved
                                    ? "Profile details saved in this local preview."
                                    : "Required fields use native browser validation."}
                            </p>
                        </form>
                    </div>
                    <div className={styles.codePreview}>
                        <div>
                            <FiCode aria-hidden="true" />
                            <span>BOOTSTRAP CLASS PATTERN</span>
                        </div>
                        <pre>
                            <code>{pattern.code}</code>
                        </pre>
                    </div>
                </section>

                <section className={styles.patternGrid}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>02 / WHEN TO USE EACH</p>
                            <h2>Match the layout to the task.</h2>
                        </div>
                        <p>Clear grouping beats squeezing every field into one row.</p>
                    </div>
                    <div className={styles.patternCards}>
                        <article>
                            <span className={styles.patternIcon}>
                                <FiLayers aria-hidden="true" />
                            </span>
                            <small>DEFAULT CHOICE</small>
                            <h3>Stacked fields</h3>
                            <p>
                                Use for most forms. The single column gives labels, help text, and
                                errors a predictable place.
                            </p>
                            <code>mb-3</code>
                        </article>
                        <article>
                            <span className={styles.patternIcon}>
                                <FiGrid aria-hidden="true" />
                            </span>
                            <small>RELATED FIELDS</small>
                            <h3>Grid columns</h3>
                            <p>
                                Use for fields that naturally belong together, such as first and
                                last name or city and postal code.
                            </p>
                            <code>row g-3 · col-md-6</code>
                        </article>
                        <article>
                            <span className={styles.patternIcon}>
                                <FiMonitor aria-hidden="true" />
                            </span>
                            <small>COMPACT WORKFLOW</small>
                            <h3>Horizontal form</h3>
                            <p>
                                Use when label and control alignment helps compare a compact set of
                                settings or account fields.
                            </p>
                            <code>col-sm-3 · col-sm-9</code>
                        </article>
                    </div>
                </section>

                <section className={styles.layoutRules}>
                    <div className={styles.rulesIntro}>
                        <p className={styles.sectionLabel}>03 / LAYOUT CHECKLIST</p>
                        <h2>Keep the form easy to scan at every width.</h2>
                        <p>
                            Bootstrap gives you flexible layout classes. Use them to make the form's
                            structure more understandable, not just denser.
                        </p>
                        <NavLink to="/layout/grid-system">
                            Review the grid system <FiArrowRight aria-hidden="true" />
                        </NavLink>
                    </div>
                    <ol>
                        {[
                            [
                                "Use one spacing direction",
                                "Apply a consistent bottom margin or grid gutter to field groups.",
                            ],
                            [
                                "Let columns collapse",
                                "Use breakpoint columns so fields become full width when space is limited.",
                            ],
                            [
                                "Keep labels with controls",
                                "For horizontal forms, use col-form-label to align label baselines.",
                            ],
                            [
                                "Group choices semantically",
                                "Use fieldset and legend when a set of controls shares one question.",
                            ],
                        ].map(([title, text], index) => (
                            <li key={title}>
                                <span>{String(index + 1).padStart(2, "0")}</span>
                                <div>
                                    <b>{title}</b>
                                    <p>{text}</p>
                                </div>
                                <FiCheck aria-hidden="true" />
                            </li>
                        ))}
                    </ol>
                </section>

                <section className={styles.practice}>
                    <div>
                        <p className={styles.sectionLabel}>MINI CHALLENGE</p>
                        <h2>Lay out a shipping address form.</h2>
                        <p>
                            Place first and last name in responsive columns, keep street address
                            full width, group city, region, and postal code, then stack everything
                            on a phone-sized screen.
                        </p>
                    </div>
                    <div className={styles.practiceAnswer}>
                        <span>ONE POSSIBLE STRUCTURE</span>
                        <code>row g-3</code>
                        <code>col-md-6 / col-md-6</code>
                        <code>col-12</code>
                        <code>col-md-6 / col-md-3 / col-md-3</code>
                        <p>
                            Every field keeps its own label, and each row uses a consistent gutter.
                        </p>
                    </div>
                </section>

                <nav className={styles.nextNavigation} aria-label="Form layout lesson navigation">
                    <NavLink to="/forms/input-group">
                        <FiArrowLeft aria-hidden="true" />
                        <span>
                            <small>RELATED LESSON</small>
                            <b>Input group</b>
                        </span>
                    </NavLink>
                    <NavLink to="/forms/validation">
                        <span>
                            <small>NEXT LESSON</small>
                            <b>Validation</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </main>
    );
};

export default Page;
