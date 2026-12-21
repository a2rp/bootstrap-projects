import { useRef, useState } from "react";
import {
    FiAlignRight,
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiChevronDown,
    FiCode,
    FiExternalLink,
    FiGrid,
    FiInfo,
    FiLayers,
    FiLock,
    FiMoreHorizontal,
    FiMoreVertical,
    FiMove,
    FiSearch,
    FiSliders,
    FiZap,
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
    '<div class="dropdown">',
    '  <button class="btn btn-primary dropdown-toggle"',
    '    type="button" data-bs-toggle="dropdown"',
    '    aria-expanded="false">Project actions</button>',
    '  <ul class="dropdown-menu">',
    '    <li><button class="dropdown-item" type="button">',
    "      Rename project</button></li>",
    '    <li><button class="dropdown-item" type="button">',
    "      Duplicate project</button></li>",
    '    <li><hr class="dropdown-divider"></li>',
    '    <li><button class="dropdown-item" type="button">',
    "      Archive project</button></li>",
    "  </ul>",
    "</div>",
].join("\n");

const splitCode = [
    '<div class="btn-group">',
    '  <button type="button" class="btn btn-success">Save</button>',
    '  <button type="button" class="btn btn-success',
    '    dropdown-toggle dropdown-toggle-split"',
    '    data-bs-toggle="dropdown" aria-expanded="false">',
    '    <span class="visually-hidden">More save options</span>',
    "  </button>",
    '  <ul class="dropdown-menu">',
    '    <li><button class="dropdown-item" type="button">',
    "      Save as draft</button></li>",
    '    <li><button class="dropdown-item" type="button">',
    "      Save and publish</button></li>",
    "  </ul>",
    "</div>",
].join("\n");

const positionCode = [
    '<div class="dropdown dropup">',
    '  <button class="btn btn-outline-primary dropdown-toggle"',
    '    type="button" data-bs-toggle="dropdown"',
    '    aria-expanded="false">More options</button>',
    '  <ul class="dropdown-menu dropdown-menu-end">',
    '    <li><button class="dropdown-item" type="button">',
    "      Open settings</button></li>",
    "  </ul>",
    "</div>",
].join("\n");

const autocloseCode = [
    '<button type="button" class="btn btn-primary dropdown-toggle"',
    '  data-bs-toggle="dropdown"',
    '  data-bs-auto-close="outside"',
    '  aria-expanded="false">Choose filters</button>',
    '<div class="dropdown-menu p-3">',
    '  <label class="form-check">',
    '    <input class="form-check-input" type="checkbox">',
    '    <span class="form-check-label">Include archived</span>',
    "  </label>",
    "</div>",
].join("\n");

const formCode = [
    '<div class="dropdown">',
    '  <button class="btn btn-outline-primary dropdown-toggle"',
    '    type="button" data-bs-toggle="dropdown"',
    '    data-bs-auto-close="outside" aria-expanded="false">',
    "    Quick search</button>",
    '  <form class="dropdown-menu p-3">',
    '    <label for="quickSearch" class="form-label">Search projects</label>',
    '    <input id="quickSearch" class="form-control" type="search">',
    '    <button class="btn btn-primary mt-3" type="submit">Search</button>',
    "  </form>",
    "</div>",
].join("\n");

const darkCode = [
    '<div class="dropdown" data-bs-theme="dark">',
    '  <button class="btn btn-dark dropdown-toggle" type="button"',
    '    data-bs-toggle="dropdown" aria-expanded="false">',
    "    Account</button>",
    '  <ul class="dropdown-menu">',
    '    <li><button class="dropdown-item" type="button">Profile</button></li>',
    '    <li><button class="dropdown-item" type="button">Sign out</button></li>',
    "  </ul>",
    "</div>",
].join("\n");

const exercises = [
    {
        title: "Should a Bootstrap dropdown open on hover?",
        answer: "No. Bootstrap dropdowns open when activated, typically by clicking the trigger. Click activation works more predictably for touch, keyboard, and pointer users than hover-only behavior.",
    },
    {
        title: "Which JavaScript dependency helps position dropdown menus?",
        answer: "Popper handles dynamic placement and viewport detection. Bootstrap's bootstrap.bundle.js includes Popper, so you can load the bundle instead of adding Popper separately.",
    },
    {
        title: "When should a menu item be a button and when should it be a link?",
        answer: "Use a button for an action that changes application state, such as archiving an item. Use a link to navigate to another page or resource.",
    },
    {
        title: "What is the default auto-close behavior?",
        answer: "By default, clicking inside or outside closes the dropdown. data-bs-auto-close can change this to true, inside, outside, or false.",
    },
    {
        title: "Should every Bootstrap dropdown use role=menu?",
        answer: "No. Bootstrap dropdowns can contain generic content, links, inputs, or forms and do not apply ARIA menu roles automatically. Use the full menu-button pattern only for an application-style menu, with its required keyboard and focus behavior.",
    },
];

const closeModes = ["true", "inside", "outside", "false"];

const Dropdowns = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [selectedAction, setSelectedAction] = useState("No action selected yet");
    const [autoCloseMode, setAutoCloseMode] = useState("true");
    const [autoMenuOpen, setAutoMenuOpen] = useState(false);
    const [autoMessage, setAutoMessage] = useState(
        "Choose a close mode, then test inside and outside clicks.",
    );
    const [theme, setTheme] = useState("light");
    const [splitOpen, setSplitOpen] = useState(false);
    const menuTriggerRef = useRef(null);

    const chooseAction = (action) => {
        setSelectedAction(`${action} selected`);
        setMenuOpen(false);
    };

    const handleInsideAction = (action) => {
        setAutoMessage(`${action} clicked inside the menu.`);
        if (autoCloseMode === "true" || autoCloseMode === "inside") setAutoMenuOpen(false);
    };

    const handleOutsideAction = () => {
        setAutoMessage("You clicked outside the dropdown area.");
        if (autoCloseMode === "true" || autoCloseMode === "outside") setAutoMenuOpen(false);
    };

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/components">Components</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Dropdowns</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> COMPONENTS / 11
                        </p>
                        <h1>Keep related actions close, and out of the way.</h1>
                        <p className={styles.heroText}>
                            Bootstrap dropdowns reveal contextual lists of actions, links, or
                            compact content. A trigger opens the menu on activation, and Popper
                            helps place it near the trigger while respecting the viewport.
                        </p>
                        <div className={styles.heroActions}>
                            <a href="#dropdown-preview" className={styles.primaryAction}>
                                Open the preview <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/components/dropdowns/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div className={styles.heroVisual} aria-hidden="true">
                        <div className={styles.heroRings}>
                            <span />
                            <span />
                            <span />
                        </div>
                        <div className={styles.heroMenu}>
                            <div>
                                <span className={styles.heroMenuDot} /> QUICK ACTIONS{" "}
                                <FiMoreHorizontal />
                            </div>
                            <b>
                                One trigger.
                                <br />
                                Useful choices.
                            </b>
                            <span className={styles.heroMenuItem}>
                                <FiGrid /> View workspace
                            </span>
                            <span className={styles.heroMenuItem}>
                                <FiSliders /> Edit settings
                            </span>
                            <span className={styles.heroMenuItem}>
                                <FiZap /> Run workflow
                            </span>
                        </div>
                        <span className={styles.heroLabel}>CLICK / CHOOSE / CONTINUE</span>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>A dropdown is a contextual overlay, not a hover effect.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            The trigger, menu, and menu items form one control. Bootstrap's dropdown
                            plugin uses JavaScript to open and close the menu. Click activation is
                            intentional, and Popper positions menus when they need viewport-aware
                            placement.
                        </p>
                        <p>
                            Choose links for navigation and buttons for actions. A dropdown can also
                            contain text, separators, or a small form, so use semantics that match
                            what each item does.
                        </p>
                    </div>
                    <div className={styles.anatomy}>
                        <span>
                            <b>trigger</b>
                            <small>button with dropdown toggle</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>menu</b>
                            <small>contextual choices</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>selection</b>
                            <small>navigate or perform an action</small>
                        </span>
                    </div>
                </section>

                <section className={styles.previewSection} id="dropdown-preview">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>LIVE PREVIEW / ACTION MENU</p>
                            <h2>Choose an action from a compact menu.</h2>
                        </div>
                        <p>
                            This preview uses React state to demonstrate trigger and selection
                            states. Bootstrap markup examples below use its data API and dropdown
                            classes.
                        </p>
                    </div>
                    <div className={styles.previewSurface}>
                        <div className={styles.previewToolbar}>
                            <span>WORKSPACE / NORTHSTAR</span>
                            <span>3 AVAILABLE ACTIONS</span>
                        </div>
                        <div className={styles.workspaceRow}>
                            <div className={styles.workspaceBadge}>
                                <FiGrid aria-hidden="true" />
                            </div>
                            <div className={styles.workspaceCopy}>
                                <b>Product design workspace</b>
                                <span>Updated a few minutes ago</span>
                            </div>
                            <div
                                className={styles.actionDropdown}
                                onKeyDown={(event) => {
                                    if (event.key === "Escape") {
                                        setMenuOpen(false);
                                        menuTriggerRef.current?.focus();
                                    }
                                }}
                            >
                                <button
                                    ref={menuTriggerRef}
                                    type="button"
                                    id="workspace-menu-trigger"
                                    aria-expanded={menuOpen}
                                    aria-controls="workspace-menu"
                                    onClick={() => setMenuOpen((value) => !value)}
                                >
                                    Actions <FiChevronDown aria-hidden="true" />
                                </button>
                                {menuOpen && (
                                    <ul
                                        className={styles.actionMenu}
                                        id="workspace-menu"
                                        aria-labelledby="workspace-menu-trigger"
                                    >
                                        <li>
                                            <button
                                                type="button"
                                                onClick={() => chooseAction("Open workspace")}
                                            >
                                                <FiGrid aria-hidden="true" /> Open workspace
                                            </button>
                                        </li>
                                        <li>
                                            <button
                                                type="button"
                                                onClick={() => chooseAction("Edit settings")}
                                            >
                                                <FiSliders aria-hidden="true" /> Edit settings
                                            </button>
                                        </li>
                                        <li className={styles.menuDivider} role="separator" />
                                        <li>
                                            <button
                                                type="button"
                                                onClick={() => chooseAction("Archive workspace")}
                                            >
                                                <FiLayers aria-hidden="true" /> Archive workspace
                                            </button>
                                        </li>
                                    </ul>
                                )}
                            </div>
                        </div>
                        <div className={styles.previewStatus} aria-live="polite">
                            <FiCheck aria-hidden="true" /> {selectedAction}
                        </div>
                    </div>
                    <CodeBlock label="Single button dropdown">{basicCode}</CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Bootstrap dropdowns open on click, not hover. The trigger should be a
                            button when it controls visibility. Use a real URL for menu links
                            instead of a placeholder href.
                        </p>
                    </div>
                </section>

                <section className={styles.foundationSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / MARKUP AND DEPENDENCIES</p>
                            <h2>Connect a button, menu, and Bootstrap JavaScript.</h2>
                        </div>
                        <p>
                            Wrap the trigger and menu in a dropdown container, or another positioned
                            parent. Add data-bs-toggle="dropdown" to the trigger and use
                            dropdown-menu for the choices.
                        </p>
                    </div>
                    <div className={styles.foundationGrid}>
                        <div className={styles.foundationNotes}>
                            <article>
                                <span>01</span>
                                <div>
                                    <b>Positioning context</b>
                                    <p>
                                        Use a .dropdown wrapper so the menu has a predictable
                                        anchor.
                                    </p>
                                </div>
                            </article>
                            <article>
                                <span>02</span>
                                <div>
                                    <b>Interactive plugin</b>
                                    <p>
                                        Include Bootstrap JavaScript. The Bootstrap bundle contains
                                        Popper.
                                    </p>
                                </div>
                            </article>
                            <article>
                                <span>03</span>
                                <div>
                                    <b>Viewport placement</b>
                                    <p>
                                        Popper can adjust menu placement when the viewport has
                                        limited space.
                                    </p>
                                </div>
                            </article>
                        </div>
                        <CodeBlock label="Minimal dropdown structure">
                            {[
                                '<div class="dropdown">',
                                '  <button class="btn btn-secondary dropdown-toggle"',
                                '    type="button" data-bs-toggle="dropdown"',
                                '    aria-expanded="false">Open menu</button>',
                                '  <ul class="dropdown-menu">',
                                '    <li><button class="dropdown-item" type="button">',
                                "      Edit profile</button></li>",
                                "  </ul>",
                                "</div>",
                            ].join("\n")}
                        </CodeBlock>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Popper positions dropdowns dynamically in most contexts. Navbar
                            dropdowns do not use Popper because their placement is handled by the
                            navbar layout.
                        </p>
                    </div>
                </section>

                <section className={styles.itemsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / MENU CONTENT</p>
                            <h2>Choose links, buttons, headings, and dividers by purpose.</h2>
                        </div>
                        <p>
                            Menu items are not all navigation. Use anchors for destinations and
                            buttons for actions. Add a header to name a group, and a divider only
                            when it clarifies the grouping.
                        </p>
                    </div>
                    <div className={styles.itemsGrid}>
                        <div className={styles.menuAnatomy}>
                            <div className={styles.menuMock}>
                                <small>WORKSPACE</small>
                                <span>
                                    <FiGrid /> Open workspace
                                </span>
                                <span>
                                    <FiSliders /> Preferences
                                </span>
                                <i />
                                <span>
                                    <FiLayers /> Archive
                                </span>
                                <span className={styles.menuDisabled}>
                                    <FiLock /> Delete permanently
                                </span>
                            </div>
                            <div className={styles.menuLabels}>
                                <article>
                                    <b>dropdown-header</b>
                                    <p>Briefly name the group.</p>
                                </article>
                                <article>
                                    <b>dropdown-item</b>
                                    <p>Use an anchor or button by purpose.</p>
                                </article>
                                <article>
                                    <b>dropdown-divider</b>
                                    <p>Separate distinct action groups.</p>
                                </article>
                                <article>
                                    <b>disabled item</b>
                                    <p>Show unavailable actions clearly.</p>
                                </article>
                            </div>
                        </div>
                        <CodeBlock label="Action items and a divider">{basicCode}</CodeBlock>
                    </div>
                </section>

                <section className={styles.splitSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / SPLIT BUTTON</p>
                            <h2>Separate the main action from its extra choices.</h2>
                        </div>
                        <p>
                            A split button keeps the primary action available immediately and gives
                            a separate caret button access to alternate actions. Use
                            dropdown-toggle-split to space the toggle affordance appropriately.
                        </p>
                    </div>
                    <div className={styles.splitGrid}>
                        <div className={styles.splitDemo}>
                            <div className={styles.splitButton}>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSelectedAction("Saved changes");
                                        setSplitOpen(false);
                                    }}
                                >
                                    Save changes
                                </button>
                                <button
                                    type="button"
                                    aria-label="Show save options"
                                    aria-expanded={splitOpen}
                                    aria-controls="split-save-menu"
                                    onClick={() => setSplitOpen((value) => !value)}
                                >
                                    <FiChevronDown aria-hidden="true" />
                                </button>
                            </div>
                            {splitOpen && (
                                <div className={styles.splitChoices} id="split-save-menu">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSelectedAction("Saved as a draft");
                                            setSplitOpen(false);
                                        }}
                                    >
                                        Save as draft
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSelectedAction("Saved and published");
                                            setSplitOpen(false);
                                        }}
                                    >
                                        Save and publish
                                    </button>
                                </div>
                            )}
                            <span className={styles.splitStatus} aria-live="polite">
                                {selectedAction}
                            </span>
                        </div>
                        <CodeBlock label="Primary action plus a split toggle">
                            {splitCode}
                        </CodeBlock>
                    </div>
                </section>

                <section className={styles.positionSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / SIZE, ALIGNMENT, AND DIRECTION</p>
                            <h2>Place the menu where space and reading flow allow.</h2>
                        </div>
                        <p>
                            Bootstrap provides menu alignment, responsive alignment, centered menus,
                            dropup, dropend, and dropstart directions. Popper can flip placement to
                            keep a menu inside the viewport.
                        </p>
                    </div>
                    <div className={styles.positionGrid}>
                        <div className={styles.positionMap}>
                            <article>
                                <span className={styles.mapTrigger}>TRIGGER</span>
                                <span className={styles.mapMenu}>dropdown-menu</span>
                                <small>DEFAULT / BELOW</small>
                            </article>
                            <article>
                                <span className={styles.mapMenu}>dropdown-menu</span>
                                <span className={styles.mapTrigger}>TRIGGER</span>
                                <small>DROPUP / ABOVE</small>
                            </article>
                            <article>
                                <span className={styles.mapTrigger}>TRIGGER</span>
                                <span className={styles.mapMenuSide}>MENU</span>
                                <small>DROPEND / SIDE</small>
                            </article>
                            <article>
                                <span className={styles.mapMenuSide}>MENU</span>
                                <span className={styles.mapTrigger}>TRIGGER</span>
                                <small>DROPSTART / SIDE</small>
                            </article>
                        </div>
                        <div className={styles.positionNotes}>
                            <article>
                                <FiAlignRight aria-hidden="true" />
                                <div>
                                    <b>Align the menu</b>
                                    <p>
                                        Use dropdown-menu-end to align its right edge with the
                                        trigger.
                                    </p>
                                </div>
                            </article>
                            <article>
                                <FiGrid aria-hidden="true" />
                                <div>
                                    <b>Adapt at breakpoints</b>
                                    <p>
                                        Responsive alignment classes change menu alignment at a
                                        chosen breakpoint.
                                    </p>
                                </div>
                            </article>
                            <article>
                                <FiMove aria-hidden="true" />
                                <div>
                                    <b>Choose a direction</b>
                                    <p>
                                        Use dropup, dropend, or dropstart when the available space
                                        suggests it.
                                    </p>
                                </div>
                            </article>
                            <CodeBlock label="Dropup with right alignment">
                                {positionCode}
                            </CodeBlock>
                        </div>
                    </div>
                </section>

                <section className={styles.autoSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / AUTO-CLOSE BEHAVIOR</p>
                            <h2>Keep a menu open when a form needs several choices.</h2>
                        </div>
                        <p>
                            By default, a dropdown closes after a click inside or outside. Set
                            data-bs-auto-close to true, inside, outside, or false to change that
                            behavior.
                        </p>
                    </div>
                    <div className={styles.autoGrid}>
                        <div className={styles.autoDemo}>
                            <div className={styles.autoHeader}>
                                <span>TRY A CLOSE MODE</span>
                                <span>INTERACTIVE SAMPLE</span>
                            </div>
                            <div
                                className={styles.modeChoices}
                                role="group"
                                aria-label="Choose dropdown auto-close mode"
                            >
                                {closeModes.map((mode) => (
                                    <button
                                        type="button"
                                        key={mode}
                                        className={
                                            autoCloseMode === mode ? styles.modeSelected : ""
                                        }
                                        aria-pressed={autoCloseMode === mode}
                                        onClick={() => setAutoCloseMode(mode)}
                                    >
                                        {mode}
                                    </button>
                                ))}
                            </div>
                            <div className={styles.autoStage}>
                                <div className={styles.autoDropdown}>
                                    <button
                                        type="button"
                                        aria-expanded={autoMenuOpen}
                                        aria-controls="auto-close-menu"
                                        onClick={() => setAutoMenuOpen((value) => !value)}
                                    >
                                        Open test menu <FiChevronDown aria-hidden="true" />
                                    </button>
                                    {autoMenuOpen && (
                                        <div className={styles.autoMenu} id="auto-close-menu">
                                            <b>Inside the menu</b>
                                            <button
                                                type="button"
                                                onClick={() => handleInsideAction("Filter option")}
                                            >
                                                Toggle a filter option
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleInsideAction("Another option")}
                                            >
                                                Choose another option
                                            </button>
                                        </div>
                                    )}
                                </div>
                                <button
                                    type="button"
                                    className={styles.outsideAction}
                                    onClick={handleOutsideAction}
                                >
                                    Click outside
                                </button>
                            </div>
                            <p className={styles.autoMessage} aria-live="polite">
                                {autoMessage}
                            </p>
                        </div>
                        <CodeBlock label="Keep a dropdown open for its form">
                            {autocloseCode}
                        </CodeBlock>
                    </div>
                    <div className={styles.modeLegend}>
                        <span>
                            <b>true</b> close inside and outside
                        </span>
                        <span>
                            <b>inside</b> close on menu selection
                        </span>
                        <span>
                            <b>outside</b> close on outside click
                        </span>
                        <span>
                            <b>false</b> close only by toggle or code
                        </span>
                    </div>
                </section>

                <section className={styles.formSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>06 / FORMS AND FREEFORM CONTENT</p>
                            <h2>A dropdown can hold more than a list of choices.</h2>
                        </div>
                        <p>
                            Bootstrap allows text and form controls inside a dropdown. For a form
                            menu, outside-only auto-close is useful so clicking fields does not
                            dismiss it before the user finishes.
                        </p>
                    </div>
                    <div className={styles.formGrid}>
                        <div className={styles.formMock}>
                            <div className={styles.formMockHead}>
                                <FiSearch aria-hidden="true" />
                                <span>QUICK SEARCH</span>
                            </div>
                            <label htmlFor="dropdown-search">Project name</label>
                            <input
                                id="dropdown-search"
                                type="search"
                                placeholder="Search projects"
                            />
                            <label className={styles.checkLabel}>
                                <input type="checkbox" /> Include archived
                            </label>
                            <button
                                type="button"
                                onClick={() =>
                                    setAutoMessage("Search submitted from the dropdown form.")
                                }
                            >
                                Search projects <FiArrowRight aria-hidden="true" />
                            </button>
                        </div>
                        <CodeBlock label="Search form inside a menu">{formCode}</CodeBlock>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Keep dropdown forms short and focused. For a large or multi-step form, a
                            dedicated page, dialog, or offcanvas surface may be easier to use.
                        </p>
                    </div>
                </section>

                <section className={styles.darkSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>07 / COLOR MODES</p>
                            <h2>Set the menu color mode on its container.</h2>
                        </div>
                        <p>
                            For Bootstrap 5.3, use data-bs-theme="dark" on a dropdown or its parent.
                            The older dropdown-menu-dark class is deprecated.
                        </p>
                    </div>
                    <div className={styles.darkGrid}>
                        <div className={styles.darkPreview}>
                            <div
                                className={styles.darkControls}
                                role="group"
                                aria-label="Choose menu color mode"
                            >
                                <button
                                    type="button"
                                    className={theme === "dark" ? styles.darkChoiceActive : ""}
                                    aria-pressed={theme === "dark"}
                                    onClick={() => setTheme("dark")}
                                >
                                    Dark
                                </button>
                                <button
                                    type="button"
                                    className={theme !== "dark" ? styles.darkChoiceActive : ""}
                                    aria-pressed={theme !== "dark"}
                                    onClick={() => setTheme("light")}
                                >
                                    Light
                                </button>
                            </div>
                            <div
                                className={`${styles.menuTheme} ${theme === "dark" ? styles.darkMenu : ""}`}
                                data-bs-theme={theme}
                            >
                                <small>APPEARANCE / {theme.toUpperCase()}</small>
                                <button type="button">
                                    <FiLayers aria-hidden="true" /> Account settings
                                </button>
                                <button type="button">
                                    <FiGrid aria-hidden="true" /> Switch workspace
                                </button>
                                <i />
                                <button type="button">
                                    <FiZap aria-hidden="true" /> Sign out
                                </button>
                            </div>
                        </div>
                        <CodeBlock label="Dark color mode">{darkCode}</CodeBlock>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.accessIcon}>
                        <FiCheck aria-hidden="true" />
                    </div>
                    <div className={styles.accessCopy}>
                        <p className={styles.eyebrow}>ACCESSIBILITY CHECK</p>
                        <h2>Use semantics that fit the actual contents.</h2>
                        <p>
                            Bootstrap supports standard keyboard interactions such as navigating
                            dropdown items with arrow keys and closing with Escape. Generic
                            dropdowns do not automatically receive role=menu or all ARIA menu
                            attributes. Add the full menu-button pattern only if the contents are
                            truly application commands and you implement its focus and keyboard
                            behavior.
                        </p>
                    </div>
                    <div className={styles.accessList}>
                        <span>
                            <FiCheck aria-hidden="true" /> Trigger has a clear name
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Expanded state updates
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Menu items use links or buttons
                        </span>
                    </div>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.practiceHeader}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your dropdown decisions.</h2>
                            <p>Try to answer before opening the explanation.</p>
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
                            <p className={styles.eyebrow}>CHALLENGE / ACCOUNT MENU</p>
                            <h2>Build a compact account menu that can grow with the app.</h2>
                            <p>
                                Add a named trigger, account summary text, profile and settings
                                destinations, a divider, and a sign-out action. Use links for pages,
                                a button for sign out, and test the menu with a keyboard.
                            </p>
                        </div>
                        <span className={styles.challengeIcon}>
                            <FiMoreVertical aria-hidden="true" />
                        </span>
                    </div>
                    <div className={styles.challengeGrid}>
                        <div className={styles.solutionCard}>
                            <span>IMPLEMENTATION CHECKLIST</span>
                            <h3>Keep each choice clear</h3>
                            <p>
                                <FiCheck aria-hidden="true" /> Button trigger with expanded state
                            </p>
                            <p>
                                <FiCheck aria-hidden="true" /> Links for profile and settings
                            </p>
                            <p>
                                <FiCheck aria-hidden="true" /> Button for sign out
                            </p>
                            <p>
                                <FiCheck aria-hidden="true" /> Header and divider for grouping
                            </p>
                            <p>
                                <FiCheck aria-hidden="true" /> Escape closes the menu
                            </p>
                        </div>
                        <CodeBlock label="A menu with both links and actions">
                            {[
                                '<ul class="dropdown-menu">',
                                '  <li><h6 class="dropdown-header">',
                                "    Signed in as Ashish</h6></li>",
                                '  <li><a class="dropdown-item" href="/profile">',
                                "    View profile</a></li>",
                                '  <li><a class="dropdown-item" href="/settings">',
                                "    Account settings</a></li>",
                                '  <li><hr class="dropdown-divider"></li>',
                                '  <li><button class="dropdown-item" type="button">',
                                "    Sign out</button></li>",
                                "</ul>",
                            ].join("\n")}
                        </CodeBlock>
                    </div>
                    <p className={styles.challengeNote}>
                        <FiCheck aria-hidden="true" /> If this were a true application menu,
                        implement the menu-button roles and full keyboard model. A generic Bootstrap
                        dropdown can keep ordinary navigation and controls semantics.
                    </p>
                </section>

                <section className={styles.referenceSection}>
                    <div>
                        <p className={styles.eyebrow}>KEEP LEARNING</p>
                        <h2>Review Bootstrap behavior and menu-button semantics.</h2>
                        <p>
                            Bootstrap documents placement, menu content, auto-close modes, Popper,
                            and keyboard support. W3C ARIA guidance explains the extra interaction
                            model required for a true application menu button.
                        </p>
                    </div>
                    <div className={styles.referenceLinks}>
                        <a
                            href="https://getbootstrap.com/docs/5.3/components/dropdowns/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Bootstrap dropdown docs <FiExternalLink aria-hidden="true" />
                        </a>
                        <a
                            href="https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            W3C menu button pattern <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </section>

                <nav className={styles.pageNavigation} aria-label="Components topic navigation">
                    <NavLink to="/components/collapse" className={styles.previousLink}>
                        <span>PREVIOUS TOPIC</span>
                        <b>
                            <FiArrowRight aria-hidden="true" /> Collapse
                        </b>
                    </NavLink>
                    <NavLink to="/components/list-group" className={styles.nextLink}>
                        <span>NEXT TOPIC</span>
                        <b>
                            List group <FiArrowRight aria-hidden="true" />
                        </b>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default Dropdowns;
