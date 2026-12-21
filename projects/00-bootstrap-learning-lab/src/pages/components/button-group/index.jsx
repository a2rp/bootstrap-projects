import { useEffect, useRef, useState } from "react";
import {
    FiArrowDown,
    FiArrowRight,
    FiBold,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiGrid,
    FiInfo,
    FiItalic,
    FiList,
    FiPlus,
    FiRotateCcw,
    FiUnderline,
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

const Toolbar = ({ label, className, children }) => {
    const toolbarRef = useRef(null);

    useEffect(() => {
        const buttons = toolbarRef.current?.querySelectorAll("button:not(:disabled)");
        buttons?.forEach((button, index) => {
            button.tabIndex = index === 0 ? 0 : -1;
        });
    }, []);

    const syncTabStops = (event) => {
        const buttons = toolbarRef.current?.querySelectorAll("button:not(:disabled)");
        buttons?.forEach((button) => {
            button.tabIndex = button === event.target ? 0 : -1;
        });
    };

    const moveFocus = (event) => {
        const direction = window.getComputedStyle(event.currentTarget).direction;
        const buttons = Array.from(event.currentTarget.querySelectorAll("button:not(:disabled)"));
        const currentIndex = buttons.indexOf(document.activeElement);
        if (!buttons.length || currentIndex < 0) return;

        let nextIndex = currentIndex;
        if (event.key === (direction === "rtl" ? "ArrowRight" : "ArrowLeft")) {
            nextIndex = (currentIndex - 1 + buttons.length) % buttons.length;
        } else if (event.key === (direction === "rtl" ? "ArrowLeft" : "ArrowRight")) {
            nextIndex = (currentIndex + 1) % buttons.length;
        } else if (event.key === "Home") {
            nextIndex = 0;
        } else if (event.key === "End") {
            nextIndex = buttons.length - 1;
        } else {
            return;
        }

        event.preventDefault();
        buttons.forEach((button, index) => {
            button.tabIndex = index === nextIndex ? 0 : -1;
        });
        buttons[nextIndex].focus();
    };

    return (
        <div
            ref={toolbarRef}
            className={className}
            role="toolbar"
            aria-label={label}
            onFocusCapture={syncTabStops}
            onKeyDown={moveFocus}
        >
            {children}
        </div>
    );
};

const basicCode = [
    '<div class="btn-group" role="group"',
    '  aria-label="Text alignment">',
    '  <button type="button" class="btn btn-outline-primary">Left</button>',
    '  <button type="button" class="btn btn-outline-primary">Center</button>',
    '  <button type="button" class="btn btn-outline-primary">Right</button>',
    "</div>",
].join("\n");

const mixedCode = [
    '<div class="btn-group" role="group" aria-label="Review decision">',
    '  <button type="button" class="btn btn-success">Approve</button>',
    '  <button type="button" class="btn btn-warning">Request changes</button>',
    '  <button type="button" class="btn btn-danger">Reject</button>',
    "</div>",
].join("\n");

const toggleCode = [
    "<fieldset>",
    "  <legend>Choose content view</legend>",
    '  <div class="btn-group" role="group">',
    '    <input type="radio" class="btn-check" name="view"',
    '      id="view-list" autocomplete="off" checked>',
    '    <label class="btn btn-outline-primary" for="view-list">List</label>',
    '    <input type="radio" class="btn-check" name="view"',
    '      id="view-grid" autocomplete="off">',
    '    <label class="btn btn-outline-primary" for="view-grid">Grid</label>',
    "  </div>",
    "</fieldset>",
].join("\n");

const toolbarCode = [
    '<div class="btn-toolbar" role="toolbar"',
    '  aria-label="Text formatting toolbar">',
    '  <div class="btn-group" role="group" aria-label="Text style">',
    '    <button type="button" class="btn btn-outline-secondary"',
    '      aria-label="Bold"><svg aria-hidden="true">...</svg></button>',
    '    <button type="button" class="btn btn-outline-secondary"',
    '      aria-label="Italic"><svg aria-hidden="true">...</svg></button>',
    "  </div>",
    '  <div class="btn-group" role="group" aria-label="Text alignment">',
    "    <!-- Related alignment buttons -->",
    "  </div>",
    "</div>",
].join("\n");

const verticalCode = [
    '<div class="btn-group-vertical" role="group"',
    '  aria-label="Document actions">',
    '  <button type="button" class="btn btn-outline-primary">Open</button>',
    '  <button type="button" class="btn btn-outline-primary">Rename</button>',
    '  <button type="button" class="btn btn-outline-primary">Archive</button>',
    "</div>",
].join("\n");

const nestedCode = [
    '<div class="btn-group" role="group"',
    '  aria-label="Document actions">',
    '  <button type="button" class="btn btn-primary">Open</button>',
    '  <div class="btn-group" role="group"',
    '    aria-label="More document actions">',
    '    <button type="button" class="btn btn-primary dropdown-toggle"',
    '      data-bs-toggle="dropdown" aria-expanded="false">More</button>',
    '    <ul class="dropdown-menu">',
    '      <li><a class="dropdown-item" href="/rename">Rename</a></li>',
    '      <li><a class="dropdown-item" href="/archive">Archive</a></li>',
    "    </ul>",
    "  </div>",
    "</div>",
].join("\n");

const exercises = [
    {
        title: "Group three alignment buttons",
        answer: 'Wrap the buttons in an element with class="btn-group", role="group", and a descriptive label such as aria-label="Text alignment". Give each button its own clear name.',
    },
    {
        title: "Make a formatting toolbar with two sets of controls",
        answer: 'Use a wrapper with class="btn-toolbar", role="toolbar", and an accessible label. Inside it, create separately labelled btn-group elements, such as Text style and Text alignment.',
    },
    {
        title: "Create one choice from List and Grid",
        answer: "Use radio inputs that share the same name, each associated with a label styled as a button. Put the set in a fieldset with a legend. Bootstrap button styles do not create the radio behavior on their own.",
    },
    {
        title: "Let a user choose several filters",
        answer: "Use checkbox inputs with distinct ids and associated labels. Group the controls with a fieldset and legend or an appropriately labelled group. Checkboxes allow more than one option to remain selected.",
    },
    {
        title: "Add a vertical group for document actions",
        answer: 'Use class="btn-group-vertical" with role="group" and an accessible label such as aria-label="Document actions". Keep the buttons in an order that makes sense for the task.',
    },
];

const ButtonGroup = () => {
    const [view, setView] = useState("list");
    const [filters, setFilters] = useState({ guides: true, examples: false, exercises: false });
    const [toolbarMessage, setToolbarMessage] = useState("Choose a formatting control.");
    const [action, setAction] = useState("none");

    const toggleFilter = (name) =>
        setFilters((current) => ({ ...current, [name]: !current[name] }));

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/components">Components</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Button group</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiGrid aria-hidden="true" /> COMPONENTS / 06
                        </p>
                        <h1>Keep related controls together.</h1>
                        <p className={styles.heroText}>
                            Button groups bring related actions or choices into a compact set. Learn
                            Bootstrap's horizontal and vertical layouts, accessible group names,
                            toggle inputs, sizing, and toolbars.
                        </p>
                        <div className={styles.heroActions}>
                            <a href="#group-basics" className={styles.primaryAction}>
                                Explore button groups <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/components/button-group/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="A compact group of related document formatting controls"
                    >
                        <div className={styles.visualTop}>
                            <span>TEXT TOOLBAR</span>
                            <span>THREE RELATED ACTIONS</span>
                        </div>
                        <div className={styles.editorCard}>
                            <div className={styles.editorLine}>
                                <span />
                                <span />
                                <span />
                            </div>
                            <p>Make this heading stand out</p>
                            <div
                                className={styles.previewToolbar}
                                role="group"
                                aria-label="Text formatting preview"
                            >
                                <button
                                    type="button"
                                    aria-label="Bold preview"
                                    onClick={() => setToolbarMessage("Bold formatting selected.")}
                                >
                                    <FiBold aria-hidden="true" />
                                </button>
                                <button
                                    type="button"
                                    aria-label="Italic preview"
                                    onClick={() => setToolbarMessage("Italic formatting selected.")}
                                >
                                    <FiItalic aria-hidden="true" />
                                </button>
                                <button
                                    type="button"
                                    aria-label="Underline preview"
                                    onClick={() =>
                                        setToolbarMessage("Underline formatting selected.")
                                    }
                                >
                                    <FiUnderline aria-hidden="true" />
                                </button>
                            </div>
                            <p className={styles.toolbarStatus} aria-live="polite">
                                {toolbarMessage}
                            </p>
                        </div>
                        <div className={styles.heroFoot}>
                            <FiCheck aria-hidden="true" />
                            <span>One group, one clear name, related controls.</span>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection} id="group-basics">
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Group controls when they belong to the same task.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            Bootstrap's <code>.btn-group</code> joins buttons on one line.{" "}
                            <code>.btn-group-vertical</code> stacks them. Use a group for related
                            actions or choices such as text alignment, document actions, and view
                            modes.
                        </p>
                        <p>
                            Grouping is visual structure. It does not automatically give the group
                            an accessible name or turn ordinary buttons into a radio selection. Add
                            the right semantics and interaction behavior for the kind of control you
                            are building.
                        </p>
                    </div>
                    <div className={styles.anatomy}>
                        <span>
                            <b>related controls</b>
                            <small>belong to one task</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>group container</b>
                            <small>joined or stacked layout</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>accessible name</b>
                            <small>explains the group purpose</small>
                        </span>
                    </div>
                </section>

                <section className={styles.basicSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / BASIC GROUP</p>
                            <h2>Join a short set of related buttons.</h2>
                        </div>
                        <p>
                            Wrap buttons with <code>.btn-group</code>. Add role="group" and a label
                            so assistive technology can identify the controls as one named set.
                        </p>
                    </div>
                    <div className={styles.basicGrid}>
                        <div className={styles.basicDemo}>
                            <span className={styles.previewLabel}>TEXT ALIGNMENT</span>
                            <div
                                className={styles.demoGroup}
                                role="group"
                                aria-label="Text alignment"
                            >
                                {["Left", "Center", "Right"].map((item) => (
                                    <button
                                        type="button"
                                        className={action === item ? styles.active : ""}
                                        aria-pressed={action === item}
                                        key={item}
                                        onClick={() => setAction(item)}
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>
                            <p aria-live="polite">
                                {action === "none"
                                    ? "Choose an alignment."
                                    : `${action} alignment selected.`}
                            </p>
                        </div>
                        <CodeBlock label="Label a basic button group">{basicCode}</CodeBlock>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Keep each group focused. Unrelated controls are harder to understand
                            when they are visually joined under one label.
                        </p>
                    </div>
                </section>

                <section className={styles.variantsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / MIXED AND OUTLINED STYLES</p>
                            <h2>Keep the grouped buttons visually consistent.</h2>
                        </div>
                        <p>
                            Groups can combine contextual styles or use outline variants. Use mixed
                            colors only when each action has a distinct meaning and the labels
                            remain clear.
                        </p>
                    </div>
                    <div className={styles.variantGrid}>
                        <div className={styles.variantCard}>
                            <span className={styles.previewLabel}>MIXED REVIEW OUTCOMES</span>
                            <div
                                className={styles.mixedGroup}
                                role="group"
                                aria-label="Review decision"
                            >
                                <button type="button" onClick={() => setAction("Approve")}>
                                    Approve
                                </button>
                                <button type="button" onClick={() => setAction("Request changes")}>
                                    Request changes
                                </button>
                                <button type="button" onClick={() => setAction("Reject")}>
                                    Reject
                                </button>
                            </div>
                            <p aria-live="polite">
                                {["Approve", "Request changes", "Reject"].includes(action)
                                    ? `${action} selected.`
                                    : "Choose a review outcome."}
                            </p>
                        </div>
                        <div className={styles.variantCard}>
                            <span className={styles.previewLabel}>OUTLINE NAVIGATION</span>
                            <div
                                className={styles.outlineGroup}
                                role="group"
                                aria-label="Report range"
                            >
                                <button type="button" onClick={() => setAction("Day")}>
                                    Day
                                </button>
                                <button type="button" onClick={() => setAction("Week")}>
                                    Week
                                </button>
                                <button type="button" onClick={() => setAction("Month")}>
                                    Month
                                </button>
                            </div>
                            <p>One shared outline style keeps the range choices cohesive.</p>
                        </div>
                    </div>
                    <div className={styles.codeColumns}>
                        <CodeBlock label="Mix styles for distinct outcomes">{mixedCode}</CodeBlock>
                        <CodeBlock label="Use outline styles for a quieter set">
                            {
                                '<div class="btn-group" role="group" aria-label="Report range">\n  <button class="btn btn-outline-primary">Day</button>\n  <button class="btn btn-outline-primary">Week</button>\n  <button class="btn btn-outline-primary">Month</button>\n</div>'
                            }
                        </CodeBlock>
                    </div>
                </section>

                <section className={styles.toggleSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / RADIO AND CHECKBOX TOGGLES</p>
                            <h2>Use native inputs when a selection should stay selected.</h2>
                        </div>
                        <p>
                            For one choice, use radio inputs that share a name. For multiple
                            choices, use checkboxes. Bootstrap's <code>.btn-check</code> visually
                            hides the input while keeping a label styled as a button.
                        </p>
                    </div>
                    <div className={styles.toggleGrid}>
                        <div className={styles.toggleDemo}>
                            <fieldset className={styles.choiceSet}>
                                <legend>Choose content view</legend>
                                <div className={styles.toggleGroup}>
                                    <input
                                        className={styles.nativeToggle}
                                        type="radio"
                                        id="view-list"
                                        name="content-view"
                                        value="list"
                                        checked={view === "list"}
                                        onChange={() => setView("list")}
                                    />
                                    <label htmlFor="view-list">
                                        <FiList aria-hidden="true" /> List
                                    </label>
                                    <input
                                        className={styles.nativeToggle}
                                        type="radio"
                                        id="view-grid"
                                        name="content-view"
                                        value="grid"
                                        checked={view === "grid"}
                                        onChange={() => setView("grid")}
                                    />
                                    <label htmlFor="view-grid">
                                        <FiGrid aria-hidden="true" /> Grid
                                    </label>
                                </div>
                            </fieldset>
                            <p aria-live="polite">Showing the {view} view.</p>
                            <fieldset className={styles.choiceSet}>
                                <legend>Filter topics</legend>
                                <div className={styles.toggleGroup}>
                                    {[
                                        { id: "guides", label: "Guides" },
                                        { id: "examples", label: "Examples" },
                                        { id: "exercises", label: "Exercises" },
                                    ].map((filter) => (
                                        <span className={styles.checkboxChoice} key={filter.id}>
                                            <input
                                                className={styles.nativeToggle}
                                                type="checkbox"
                                                id={`filter-${filter.id}`}
                                                checked={filters[filter.id]}
                                                onChange={() => toggleFilter(filter.id)}
                                            />
                                            <label htmlFor={`filter-${filter.id}`}>
                                                {filter.label}
                                            </label>
                                        </span>
                                    ))}
                                </div>
                            </fieldset>
                            <p aria-live="polite">
                                Selected filters:{" "}
                                {Object.entries(filters)
                                    .filter(([, selected]) => selected)
                                    .map(([name]) => name)
                                    .join(", ") || "none"}
                            </p>
                        </div>
                        <CodeBlock label="One choice with labelled radio inputs">
                            {toggleCode}
                        </CodeBlock>
                    </div>
                </section>

                <section className={styles.toolbarSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / TOOLBARS</p>
                            <h2>Combine labelled groups for a larger toolbar.</h2>
                        </div>
                        <p>
                            A toolbar contains several groups of controls. Give the toolbar a name
                            and label each group so the overall purpose and each subgroup are
                            discoverable.
                        </p>
                    </div>
                    <div className={styles.toolbarGrid}>
                        <div className={styles.toolbarDemo}>
                            <span className={styles.previewLabel}>EDITOR TOOLBAR</span>
                            <Toolbar className={styles.toolbar} label="Editor toolbar">
                                <div
                                    className={styles.demoGroup}
                                    role="group"
                                    aria-label="Text style"
                                >
                                    <button
                                        type="button"
                                        aria-label="Bold"
                                        onClick={() =>
                                            setToolbarMessage("Bold formatting selected.")
                                        }
                                    >
                                        <FiBold aria-hidden="true" />
                                    </button>
                                    <button
                                        type="button"
                                        aria-label="Italic"
                                        onClick={() =>
                                            setToolbarMessage("Italic formatting selected.")
                                        }
                                    >
                                        <FiItalic aria-hidden="true" />
                                    </button>
                                    <button
                                        type="button"
                                        aria-label="Underline"
                                        onClick={() =>
                                            setToolbarMessage("Underline formatting selected.")
                                        }
                                    >
                                        <FiUnderline aria-hidden="true" />
                                    </button>
                                </div>
                                <div
                                    className={styles.demoGroup}
                                    role="group"
                                    aria-label="Editor actions"
                                >
                                    <button
                                        type="button"
                                        aria-label="Add content"
                                        onClick={() => setToolbarMessage("Add content selected.")}
                                    >
                                        <FiPlus aria-hidden="true" />
                                    </button>
                                    <button
                                        type="button"
                                        aria-label="Undo"
                                        onClick={() => setToolbarMessage("Undo selected.")}
                                    >
                                        <FiRotateCcw aria-hidden="true" />
                                    </button>
                                </div>
                            </Toolbar>
                            <p aria-live="polite">{toolbarMessage}</p>
                        </div>
                        <CodeBlock label="Toolbar with named button groups">
                            {toolbarCode}
                        </CodeBlock>
                    </div>
                </section>

                <section className={styles.layoutSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / SIZE AND DIRECTION</p>
                            <h2>Set a group size or stack buttons vertically.</h2>
                        </div>
                        <p>
                            Use <code>.btn-group-lg</code> or <code>.btn-group-sm</code> on the
                            group to size its buttons together. Use <code>.btn-group-vertical</code>{" "}
                            for a vertical set.
                        </p>
                    </div>
                    <div className={styles.layoutGrid}>
                        <div className={styles.layoutDemo}>
                            <span className={styles.previewLabel}>BUTTON GROUP SIZES</span>
                            <div
                                className={`${styles.demoGroup} ${styles.largeGroup}`}
                                role="group"
                                aria-label="Large group"
                            >
                                <button type="button">Large</button>
                                <button type="button">Group</button>
                            </div>
                            <div
                                className={styles.demoGroup}
                                role="group"
                                aria-label="Default group"
                            >
                                <button type="button">Default</button>
                                <button type="button">Group</button>
                            </div>
                            <div
                                className={`${styles.demoGroup} ${styles.smallGroup}`}
                                role="group"
                                aria-label="Small group"
                            >
                                <button type="button">Small</button>
                                <button type="button">Group</button>
                            </div>
                        </div>
                        <div className={styles.verticalDemo}>
                            <span className={styles.previewLabel}>VERTICAL ACTIONS</span>
                            <div
                                className={styles.verticalGroup}
                                role="group"
                                aria-label="Document actions"
                            >
                                <button type="button" onClick={() => setAction("Open")}>
                                    Open
                                </button>
                                <button type="button" onClick={() => setAction("Rename")}>
                                    Rename
                                </button>
                                <button type="button" onClick={() => setAction("Archive")}>
                                    Archive
                                </button>
                            </div>
                            <p aria-live="polite">
                                {["Open", "Rename", "Archive"].includes(action)
                                    ? `${action} action selected.`
                                    : "Choose a document action."}
                            </p>
                        </div>
                    </div>
                    <div className={styles.codeColumns}>
                        <CodeBlock label="Apply sizing on the group">
                            {
                                '<div class="btn-group btn-group-lg" role="group" aria-label="Large group">\n  <button class="btn btn-outline-primary">One</button>\n  <button class="btn btn-outline-primary">Two</button>\n</div>'
                            }
                        </CodeBlock>
                        <CodeBlock label="Stack a group vertically">{verticalCode}</CodeBlock>
                    </div>
                    <div className={styles.nestedInfo}>
                        <div>
                            <span className={styles.previewLabel}>NESTED GROUPS</span>
                            <p>
                                A group can contain another group for combined controls, such as
                                actions beside a dropdown. Each nested group still needs its own
                                purpose and label. Dropdown behavior comes from Bootstrap's dropdown
                                plugin.
                            </p>
                        </div>
                        <CodeBlock label="A group with a nested dropdown">{nestedCode}</CodeBlock>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.accessIcon}>
                        <FiCheck aria-hidden="true" />
                    </div>
                    <div className={styles.accessCopy}>
                        <p className={styles.eyebrow}>ACCESSIBILITY CHECK</p>
                        <h2>Give each group a purpose and behavior.</h2>
                        <p>
                            Use a meaningful label for every group and toolbar. Use radio inputs for
                            one selection, checkboxes for multiple selections, and buttons for
                            actions. A toolbar has one Tab stop and arrow keys move among its
                            controls. Ensure icon-only buttons have accessible names and keyboard
                            focus stays visible.
                        </p>
                    </div>
                    <div className={styles.accessList}>
                        <span>
                            <FiCheck aria-hidden="true" /> Label every group
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Choose native input behavior
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Keep focus visible
                        </span>
                    </div>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.practiceHeader}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your group structure.</h2>
                            <p>
                                Think through the relationship between controls before you reveal
                                the answer.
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
                            <p className={styles.eyebrow}>CHALLENGE / BUILD A PAGE TOOLBAR</p>
                            <h2>Create a toolbar for a small document editor.</h2>
                            <p>
                                Build a toolbar with a Text style group for Bold and Italic, plus a
                                History group for Undo. Label the toolbar and each group. Give
                                icon-only buttons accessible names and keep decorative icons hidden.
                            </p>
                        </div>
                        <span className={styles.challengeIcon}>
                            <FiGrid aria-hidden="true" />
                        </span>
                    </div>
                    <div className={styles.challengeGrid}>
                        <div className={styles.challengePreview}>
                            <span className={styles.previewLabel}>CHALLENGE SOLUTION</span>
                            <Toolbar className={styles.toolbar} label="Document editor toolbar">
                                <div
                                    className={styles.demoGroup}
                                    role="group"
                                    aria-label="Text style"
                                >
                                    <button type="button" aria-label="Bold">
                                        <FiBold aria-hidden="true" />
                                    </button>
                                    <button type="button" aria-label="Italic">
                                        <FiItalic aria-hidden="true" />
                                    </button>
                                </div>
                                <div className={styles.demoGroup} role="group" aria-label="History">
                                    <button type="button" aria-label="Undo">
                                        <FiRotateCcw aria-hidden="true" />
                                    </button>
                                </div>
                            </Toolbar>
                            <p>
                                Each subgroup has a clear label and the icon controls have
                                accessible names.
                            </p>
                        </div>
                        <CodeBlock label="Challenge solution">
                            {[
                                '<div class="btn-toolbar" role="toolbar"',
                                '  aria-label="Document editor toolbar">',
                                '  <div class="btn-group" role="group" aria-label="Text style">',
                                '    <button type="button" class="btn btn-outline-secondary"',
                                '      aria-label="Bold"><svg aria-hidden="true">...</svg></button>',
                                '    <button type="button" class="btn btn-outline-secondary"',
                                '      aria-label="Italic"><svg aria-hidden="true">...</svg></button>',
                                "  </div>",
                                '  <div class="btn-group" role="group" aria-label="History">',
                                '    <button type="button" class="btn btn-outline-secondary"',
                                '      aria-label="Undo"><svg aria-hidden="true">...</svg></button>',
                                "  </div>",
                                "</div>",
                            ].join("\n")}
                        </CodeBlock>
                    </div>
                    <p className={styles.challengeNote}>
                        <FiCheck aria-hidden="true" /> Each control belongs to a named group inside
                        a named toolbar.
                    </p>
                </section>

                <section className={styles.referenceSection}>
                    <div>
                        <p className={styles.eyebrow}>KEEP LEARNING</p>
                        <h2>Review group patterns and related controls.</h2>
                        <p>
                            Bootstrap's documentation includes mixed styles, outline groups,
                            checkbox and radio toggles, toolbars, sizing, nested groups, and
                            vertical layouts.
                        </p>
                    </div>
                    <div className={styles.referenceLinks}>
                        <a
                            href="https://getbootstrap.com/docs/5.3/components/button-group/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Button group documentation <FiExternalLink aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/components/buttons/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Button documentation <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </section>

                <nav className={styles.pageNavigation} aria-label="Components topic navigation">
                    <NavLink to="/components/buttons" className={styles.previousLink}>
                        <span>PREVIOUS TOPIC</span>
                        <b>
                            <FiArrowRight aria-hidden="true" /> Buttons
                        </b>
                    </NavLink>
                    <NavLink to="/components/cards" className={styles.nextLink}>
                        <span>NEXT TOPIC</span>
                        <b>
                            Cards <FiArrowRight aria-hidden="true" />
                        </b>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default ButtonGroup;
