import { useState } from "react";
import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiExternalLink,
    FiFileText,
    FiLock,
    FiMail,
    FiSliders,
    FiUser,
    FiUsers,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import { bootstrapSections } from "../../data/bootstrapSections.js";
import styles from "./styles.module.css";

const formTopics = {
    overview: {
        group: "controls",
        summary:
            "Get a tour of Bootstrap's form patterns, shared styles, and key accessibility basics.",
        focus: "START HERE",
        icon: FiFileText,
    },
    "form-controls": {
        group: "controls",
        summary:
            "Style text inputs and textareas, including sizing, disabled states, and help text.",
        focus: "TEXT INPUTS",
        icon: FiSliders,
    },
    select: {
        group: "controls",
        summary: "Present native select fields with consistent sizing and readable labels.",
        focus: "CHOICES",
        icon: FiSliders,
    },
    "checks-and-radios": {
        group: "patterns",
        summary:
            "Build checkbox, radio, and switch choices with clear checked and disabled states.",
        focus: "SELECTION",
        icon: FiCheck,
    },
    range: {
        group: "controls",
        summary: "Let users choose a numeric value across a defined minimum and maximum range.",
        focus: "RANGE INPUT",
        icon: FiSliders,
    },
    "input-group": {
        group: "patterns",
        summary: "Pair a field with related text, buttons, or symbols in one connected control.",
        focus: "COMPOSED INPUT",
        icon: FiUsers,
    },
    "floating-labels": {
        group: "patterns",
        summary:
            "Place a persistent label inside an input while keeping the field purpose visible.",
        focus: "LABEL PATTERN",
        icon: FiMail,
    },
    "form-layout": {
        group: "structure",
        summary:
            "Arrange related fields with spacing and responsive columns that remain easy to follow.",
        focus: "PAGE STRUCTURE",
        icon: FiUser,
    },
    validation: {
        group: "structure",
        summary:
            "Communicate invalid and valid states, helpful messages, and form submission feedback.",
        focus: "FEEDBACK",
        icon: FiLock,
    },
};

const filters = [
    { id: "all", label: "All form lessons" },
    { id: "controls", label: "Field controls" },
    { id: "patterns", label: "Input patterns" },
    { id: "structure", label: "Layout and feedback" },
];

const Page = () => {
    const section = bootstrapSections.find((item) => item.slug === "forms");
    const lessons = section.items.map((item, index) => ({
        ...item,
        number: String(index + 1).padStart(2, "0"),
        ...formTopics[item.slug],
    }));
    const [activeFilter, setActiveFilter] = useState("all");
    const [submitted, setSubmitted] = useState(false);
    const visibleLessons =
        activeFilter === "all" ? lessons : lessons.filter((item) => item.group === activeFilter);

    const handleDemoSubmit = (event) => {
        event.preventDefault();
        setSubmitted(true);
    };

    return (
        <main className={styles.page}>
            <div className={styles.shell}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Forms</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.kicker}>
                            <FiSliders aria-hidden="true" /> BOOTSTRAP TOOLKIT / FORMS
                        </p>
                        <h1>Make every field clear and easy to complete.</h1>
                        <p className={styles.heroSummary}>
                            Learn Bootstrap form controls, selection patterns, field groups,
                            responsive layouts, and validation feedback. Start with semantic HTML,
                            then use the right classes to make each step comfortable to complete.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryButton} href="#form-lessons">
                                Explore form lessons <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                className={styles.textButton}
                                href="https://getbootstrap.com/docs/5.3/forms/overview/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official forms docs <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                        <div className={styles.heroStats}>
                            <span>
                                <b>09</b> focused lessons
                            </span>
                            <i />
                            <span>
                                <b>04</b> learning groups
                            </span>
                            <i />
                            <span>
                                <b>01</b> usable form flow
                            </span>
                        </div>
                    </div>
                    <div className={styles.formPreview}>
                        <div className={styles.previewTop}>
                            <span>
                                <i /> FORM PREVIEW
                            </span>
                            <b>CONTACT / 01</b>
                        </div>
                        <form className={styles.demoForm} onSubmit={handleDemoSubmit}>
                            <div className={styles.formHeading}>
                                <span>
                                    <FiMail aria-hidden="true" />
                                </span>
                                <div>
                                    <small>GET IN TOUCH</small>
                                    <b>Send a message</b>
                                </div>
                            </div>
                            <label htmlFor="demo-email">Email address</label>
                            <div className={styles.inputWrap}>
                                <FiMail aria-hidden="true" />
                                <input
                                    autoComplete="email"
                                    id="demo-email"
                                    name="email"
                                    placeholder="you@example.com"
                                    required
                                    type="email"
                                />
                            </div>
                            <label htmlFor="demo-topic">What can we help with?</label>
                            <select defaultValue="" id="demo-topic" name="topic" required>
                                <option disabled value="">
                                    Choose a topic
                                </option>
                                <option>Project inquiry</option>
                                <option>General question</option>
                                <option>Something else</option>
                            </select>
                            <label className={styles.checkLabel}>
                                <input name="updates" type="checkbox" />
                                <span>Send me occasional product updates</span>
                            </label>
                            <button type="submit">
                                Send request <FiArrowRight aria-hidden="true" />
                            </button>
                            <p aria-live="polite" className={styles.formStatus}>
                                {submitted
                                    ? "Thanks. Your example form passed browser validation."
                                    : "Required fields are checked by the browser."}
                            </p>
                        </form>
                        <div className={styles.previewFoot}>
                            <FiCheck aria-hidden="true" /> Labels, input types, and feedback work
                            together.
                        </div>
                    </div>
                </header>

                <section className={styles.intro}>
                    <div>
                        <p className={styles.sectionLabel}>A GOOD FORM FEELS PREDICTABLE</p>
                        <h2>Guide people from the first label to a clear response.</h2>
                    </div>
                    <p>
                        Bootstrap provides consistent visual styles for familiar HTML controls. Your
                        form still needs associated labels, useful instructions, sensible field
                        order, keyboard support, and reliable validation on the server.
                    </p>
                </section>

                <section className={styles.formFlow} aria-label="Form completion flow">
                    <div className={styles.flowHeading}>
                        <div>
                            <p className={styles.sectionLabel}>A SIMPLE FORM FLOW</p>
                            <h2>Help people know what to do next.</h2>
                        </div>
                        <span>USER TASK / 01</span>
                    </div>
                    <div className={styles.flowSteps}>
                        <article>
                            <span>01</span>
                            <b>Understand</b>
                            <small>Labels and hints</small>
                        </article>
                        <i />
                        <article>
                            <span>02</span>
                            <b>Complete</b>
                            <small>Controls and choices</small>
                        </article>
                        <i />
                        <article>
                            <span>03</span>
                            <b>Review</b>
                            <small>Validation feedback</small>
                        </article>
                        <i />
                        <article>
                            <span>04</span>
                            <b>Submit</b>
                            <small>Clear next step</small>
                        </article>
                    </div>
                </section>

                <section className={styles.library} id="form-lessons">
                    <div className={styles.libraryHeading}>
                        <div>
                            <p className={styles.sectionLabel}>01 / FORM LESSONS</p>
                            <h2>Choose the field pattern you want to learn.</h2>
                        </div>
                        <span className={styles.lessonCount}>
                            <b>{visibleLessons.length}</b> lessons
                        </span>
                    </div>
                    <div className={styles.filters} role="group" aria-label="Filter form lessons">
                        {filters.map((filter) => (
                            <button
                                aria-pressed={activeFilter === filter.id}
                                className={activeFilter === filter.id ? styles.filterActive : ""}
                                key={filter.id}
                                onClick={() => setActiveFilter(filter.id)}
                                type="button"
                            >
                                {filter.label}
                                <FiArrowRight aria-hidden="true" />
                            </button>
                        ))}
                    </div>
                    <div className={styles.lessonGrid}>
                        {visibleLessons.map(
                            ({ to, slug, number, label, summary, focus, icon: Icon }) => (
                                <NavLink className={styles.lessonCard} key={slug} to={to}>
                                    <span className={styles.lessonTop}>
                                        <span>{number}</span>
                                        <Icon aria-hidden="true" />
                                    </span>
                                    <span className={styles.lessonFocus}>{focus}</span>
                                    <b>{label}</b>
                                    <span className={styles.lessonSummary}>{summary}</span>
                                    <span className={styles.lessonAction}>
                                        Open lesson <FiArrowRight aria-hidden="true" />
                                    </span>
                                </NavLink>
                            ),
                        )}
                    </div>
                </section>

                <section className={styles.principles}>
                    <div className={styles.principlesIntro}>
                        <p className={styles.sectionLabel}>02 / FORM DESIGN BASICS</p>
                        <h2>Accessible forms start before the CSS.</h2>
                        <p>
                            Visual polish is useful when every field remains clear, operable, and
                            understandable.
                        </p>
                    </div>
                    <div className={styles.principleList}>
                        <article>
                            <span>01</span>
                            <div>
                                <b>Connect each label to its field</b>
                                <p>
                                    Use matching for and id values so people can identify and focus
                                    the right control.
                                </p>
                            </div>
                            <FiCheck aria-hidden="true" />
                        </article>
                        <article>
                            <span>02</span>
                            <div>
                                <b>Choose a suitable input type</b>
                                <p>
                                    Email, number, date, and search inputs can offer more useful
                                    keyboards and built-in browser behavior.
                                </p>
                            </div>
                            <FiCheck aria-hidden="true" />
                        </article>
                        <article>
                            <span>03</span>
                            <div>
                                <b>Explain errors beside the field</b>
                                <p>
                                    Keep messages specific, identify the affected field, and do not
                                    communicate errors by color alone.
                                </p>
                            </div>
                            <FiCheck aria-hidden="true" />
                        </article>
                        <article>
                            <span>04</span>
                            <div>
                                <b>Validate on the server too</b>
                                <p>
                                    Client-side feedback improves usability, but it does not replace
                                    server-side validation.
                                </p>
                            </div>
                            <FiCheck aria-hidden="true" />
                        </article>
                    </div>
                </section>

                <section className={styles.practice}>
                    <div className={styles.practiceIcon}>
                        <FiUser aria-hidden="true" />
                    </div>
                    <div className={styles.practiceCopy}>
                        <p className={styles.sectionLabel}>MINI PRACTICE</p>
                        <h2>Build a compact profile form.</h2>
                        <p>
                            Add a name, email, preferred contact method, and short bio. Group
                            related fields, show one helpful hint, and add clear feedback after
                            submission.
                        </p>
                    </div>
                    <div className={styles.practiceChecks}>
                        <span>
                            <FiCheck aria-hidden="true" /> Every field has a label
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Choices are easy to compare
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Errors have clear text
                        </span>
                    </div>
                </section>

                <nav className={styles.nextNavigation} aria-label="Forms section navigation">
                    <NavLink to="/components">
                        <span>
                            <small>RELATED SECTION</small>
                            <b>Components</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                    <a
                        href="https://getbootstrap.com/docs/5.3/forms/overview/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <span>
                            <small>OFFICIAL REFERENCE</small>
                            <b>Bootstrap forms</b>
                        </span>
                        <FiExternalLink aria-hidden="true" />
                    </a>
                </nav>
            </div>
        </main>
    );
};

export default Page;
