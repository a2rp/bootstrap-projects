import { useRef, useState } from "react";
import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCheckCircle,
    FiCode,
    FiExternalLink,
    FiFileText,
    FiGrid,
    FiInfo,
    FiLayers,
    FiMessageSquare,
    FiPlus,
    FiUser,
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

const basicNavCode = [
    '<nav aria-label="Account pages">',
    '  <ul class="nav">',
    '    <li class="nav-item">',
    '      <a class="nav-link active" aria-current="page"',
    '        href="/account">Overview</a>',
    "    </li>",
    '    <li class="nav-item">',
    '      <a class="nav-link" href="/account/security">',
    "        Security",
    "      </a>",
    "    </li>",
    "  </ul>",
    "</nav>",
].join("\n");

const stylesCode = [
    '<ul class="nav nav-tabs">',
    '  <li class="nav-item">',
    '    <a class="nav-link active" aria-current="page"',
    '      href="/docs/start">Getting started</a>',
    "  </li>",
    "</ul>",
    "",
    '<ul class="nav nav-pills">',
    '  <li class="nav-item">',
    '    <a class="nav-link active" aria-current="page"',
    '      href="/account">Overview</a>',
    "  </li>",
    "</ul>",
].join("\n");

const flexCode = [
    '<nav class="nav nav-pills flex-column flex-sm-row"',
    '  aria-label="Course chapters">',
    '  <a class="flex-sm-fill text-sm-center nav-link active"',
    '    aria-current="page" href="/course/intro">',
    "    Introduction",
    "  </a>",
    '  <a class="flex-sm-fill text-sm-center nav-link"',
    '    href="/course/layout">Layout</a>',
    '  <a class="flex-sm-fill text-sm-center nav-link"',
    '    href="/course/forms">Forms</a>',
    "</nav>",
].join("\n");

const tabsCode = [
    '<div class="nav nav-tabs" id="account-tabs" role="tablist">',
    '  <button class="nav-link active" id="overview-tab"',
    '    data-bs-toggle="tab" data-bs-target="#overview-pane"',
    '    type="button" role="tab" aria-controls="overview-pane"',
    '    aria-selected="true">',
    "    Overview",
    "  </button>",
    '  <button class="nav-link" id="security-tab"',
    '    data-bs-toggle="tab" data-bs-target="#security-pane"',
    '    type="button" role="tab" aria-controls="security-pane"',
    '    aria-selected="false">',
    "    Security",
    "  </button>",
    "</div>",
    '<div class="tab-content">',
    '  <section class="tab-pane fade show active"',
    '    id="overview-pane" role="tabpanel"',
    '    aria-labelledby="overview-tab" tabindex="0">',
    "    Overview panel content",
    "  </section>",
    '  <section class="tab-pane fade" id="security-pane"',
    '    role="tabpanel" aria-labelledby="security-tab" tabindex="0">',
    "    Security panel content",
    "  </section>",
    "</div>",
].join("\n");

const apiCode = [
    'import { Tab } from "bootstrap";',
    "",
    'const trigger = document.querySelector("#security-tab");',
    "const tab = Tab.getOrCreateInstance(trigger);",
    "tab.show();",
].join("\n");

const tabItems = [
    {
        id: "overview",
        label: "Overview",
        icon: FiGrid,
        title: "Your workspace at a glance",
        text: "The overview panel summarizes the account. Put the content that most people need first, and keep the tab label short enough to scan.",
        facts: ["3 active projects", "8 saved resources", "Updated just now"],
    },
    {
        id: "profile",
        label: "Profile",
        icon: FiUser,
        title: "Profile details",
        text: "A profile panel could show personal details and account preferences. Use a tab only when these panels are alternate views of the same local context.",
        facts: ["Display name", "Contact details", "Profile visibility"],
    },
    {
        id: "messages",
        label: "Messages",
        icon: FiMessageSquare,
        title: "Recent messages",
        text: "A messages panel can show a short inbox summary. If the full inbox has its own route, use a navigation link instead of hiding it inside a tab.",
        facts: ["2 unread messages", "Last message today", "Notifications enabled"],
    },
];

const exercises = [
    {
        question: "What is the difference between a nav link and a tab?",
        answer: "A navigation link moves to another URL or page location. A tab switches between related panels in the same local context. Use an anchor for navigation and a button with tab semantics for a dynamic tab interface.",
    },
    {
        question: "Does nav-tabs by itself create a working tab panel?",
        answer: "No. nav-tabs changes the visual style. To switch panels, add Bootstrap's tab JavaScript plugin and the matching data attributes, or implement the accessible tab behavior in your application.",
    },
    {
        question: "Should a navigation list styled with nav-tabs use role=tablist?",
        answer: "No. If the links navigate to pages, keep them as navigation links inside a nav landmark and do not add tablist, tab, or tabpanel roles. Those roles are for a dynamic tabbed interface that switches associated panels.",
    },
    {
        question: "What should aria-controls point to on a tab button?",
        answer: "It should name the id of that button's associated panel. The panel should also use aria-labelledby to point back to the tab button.",
    },
    {
        question: "How should arrow keys work in a horizontal tablist?",
        answer: "Right Arrow moves focus to the next tab and Left Arrow to the previous tab, wrapping at the ends. Home moves focus to the first tab and End to the last. In an automatic activation pattern, focusing a tab also selects it.",
    },
    {
        question: "When would pills be a better visual choice than tabs?",
        answer: "Pills work well for compact local section choices or filter-like navigation. Choose the style that makes the relationship clear, and keep the interaction and semantic role appropriate to whether it navigates or switches panels.",
    },
];

const NavsTabsPage = () => {
    const [activeTab, setActiveTab] = useState("overview");
    const [navStyle, setNavStyle] = useState("tabs");
    const [activeNav, setActiveNav] = useState("Overview");
    const tabListRef = useRef(null);
    const activePanel = tabItems.find((item) => item.id === activeTab);

    const activateTab = (id, moveFocus = false) => {
        setActiveTab(id);
        if (moveFocus) {
            requestAnimationFrame(() => {
                tabListRef.current?.querySelector('[data-tab-id="' + id + '"]')?.focus();
            });
        }
    };

    const handleTabKeyDown = (event, currentIndex) => {
        let nextIndex;
        if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabItems.length;
        else if (event.key === "ArrowLeft")
            nextIndex = (currentIndex - 1 + tabItems.length) % tabItems.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = tabItems.length - 1;
        else return;
        event.preventDefault();
        activateTab(tabItems[nextIndex].id, true);
    };

    const selectNavLink = (event, label) => {
        event.preventDefault();
        setActiveNav(label);
    };

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/components">Components</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Navs and tabs</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> COMPONENTS / NAVS AND TABS
                        </p>
                        <h1>Help people move around or switch views with confidence.</h1>
                        <p className={styles.heroText}>
                            Bootstrap navs provide a flexible base for navigation links, tabs, and
                            pills. The visual patterns can look similar, but the right HTML and
                            accessibility behavior depend on whether a choice changes the URL or
                            switches a local panel.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#tabs-preview">
                                Try the tab interface <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/components/navs-tabs/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Illustration comparing page navigation with a local tab panel"
                    >
                        <div className={styles.heroCard}>
                            <div className={styles.heroCardHeading}>
                                <span>
                                    <FiLayers aria-hidden="true" />
                                </span>
                                <b>ACCOUNT CENTER</b>
                                <small>LOCAL VIEW</small>
                            </div>
                            <div className={styles.heroTabRow}>
                                <span>Overview</span>
                                <span>Profile</span>
                                <span>Messages</span>
                            </div>
                            <div className={styles.heroCardBody}>
                                <b>One context, several panels.</b>
                                <i />
                                <i />
                                <i />
                            </div>
                        </div>
                        <div className={styles.heroNavCard}>
                            <span>
                                <FiArrowRight aria-hidden="true" />
                            </span>
                            <div>
                                <b>Page navigation</b>
                                <small>Changes the destination</small>
                            </div>
                        </div>
                        <div className={styles.heroCaption}>
                            <span /> NAV LINKS / TAB PANELS
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Similar appearance can describe two different interactions.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            The base <code>.nav</code> class creates a flex layout for navigation
                            items. Add <code>.nav-tabs</code> or <code>.nav-pills</code> to change
                            how links look. Those classes alone do not load behavior or turn links
                            into tabs.
                        </p>
                        <p>
                            Use normal links when the user goes to a different page, route, or
                            section. Use a tab interface when the user stays in the same context and
                            switches between related panels. Choosing the semantic behavior first
                            makes the markup and keyboard interaction much clearer.
                        </p>
                    </div>
                    <div className={styles.decisionRow}>
                        <span>
                            <b>Does it change location?</b>
                            <small>
                                Use a navigation link and aria-current for the current destination.
                            </small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>Does it swap a local panel?</b>
                            <small>
                                Use a tablist, tab buttons, and matching tabpanel elements.
                            </small>
                        </span>
                    </div>
                </section>

                <section className={styles.navPreviewSection} id="nav-preview">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>LIVE PREVIEW / NAVIGATION LINKS</p>
                            <h2>Style the nav; keep it as navigation.</h2>
                        </div>
                        <p>
                            These links represent destinations in a site. Pick an item and the
                            preview marks the current destination with aria-current. Change the
                            visual style from tabs to pills without changing the semantic behavior.
                        </p>
                    </div>
                    <div className={styles.previewSurface}>
                        <div className={styles.previewToolbar}>
                            <span>
                                <span className={styles.liveDot} /> DOCUMENTATION NAVIGATION
                            </span>
                            <span>DESTINATIONS</span>
                        </div>
                        <div
                            className={styles.stylePicker}
                            role="group"
                            aria-label="Choose navigation style"
                        >
                            <button
                                type="button"
                                className={
                                    navStyle === "tabs"
                                        ? styles.styleChoiceActive
                                        : styles.styleChoice
                                }
                                aria-pressed={navStyle === "tabs"}
                                onClick={() => setNavStyle("tabs")}
                            >
                                Tab style
                            </button>
                            <button
                                type="button"
                                className={
                                    navStyle === "pills"
                                        ? styles.styleChoiceActive
                                        : styles.styleChoice
                                }
                                aria-pressed={navStyle === "pills"}
                                onClick={() => setNavStyle("pills")}
                            >
                                Pill style
                            </button>
                        </div>
                        <nav
                            className={
                                navStyle === "tabs" ? styles.linkNavTabs : styles.linkNavPills
                            }
                            aria-label="Documentation sections"
                        >
                            {["Overview", "Installation", "Examples", "Reference"].map((label) => (
                                <a
                                    href="#nav-preview-result"
                                    key={label}
                                    className={
                                        activeNav === label
                                            ? styles.navDestinationActive
                                            : styles.navDestination
                                    }
                                    aria-current={activeNav === label ? "page" : undefined}
                                    onClick={(event) => selectNavLink(event, label)}
                                >
                                    {label}
                                </a>
                            ))}
                        </nav>
                        <div className={styles.navigationResult} id="nav-preview-result">
                            <FiFileText aria-hidden="true" />
                            <span>
                                <small>CURRENT DESTINATION</small>
                                <b>{activeNav}</b>
                                <p>
                                    Changing a navigation link changes which destination is current.
                                </p>
                            </span>
                        </div>
                    </div>
                    <CodeBlock label="Page links with a current page state">
                        {basicNavCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Styling page links with nav-tabs does not make them a tab interface.
                            Keep them in a nav landmark and use aria-current to mark the current
                            page.
                        </p>
                    </div>
                </section>

                <section className={styles.stylesSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / BASE NAV, TABS, AND PILLS</p>
                            <h2>Choose a presentation that fits the relationship.</h2>
                        </div>
                        <p>
                            Bootstrap offers a base nav, bordered tabs, and filled pills. Flex
                            utilities can align, center, right-align, stack, or distribute items
                            evenly.
                        </p>
                    </div>
                    <div className={styles.styleGrid}>
                        <article className={styles.styleCard}>
                            <span className={styles.styleNumber}>A</span>
                            <h3>Base nav</h3>
                            <p>A flexible starting point for a simple set of navigation links.</p>
                            <code>nav</code>
                        </article>
                        <article className={styles.styleCard}>
                            <span className={styles.styleNumber}>B</span>
                            <h3>Tabs</h3>
                            <p>
                                A visible underline and border connect the current item to nearby
                                content.
                            </p>
                            <code>nav nav-tabs</code>
                        </article>
                        <article className={styles.styleCard}>
                            <span className={styles.styleNumber}>C</span>
                            <h3>Pills</h3>
                            <p>
                                A filled active item is useful for compact local navigation or view
                                selectors.
                            </p>
                            <code>nav nav-pills</code>
                        </article>
                    </div>
                    <CodeBlock label="Bootstrap nav styles">{stylesCode}</CodeBlock>
                    <div className={styles.alignmentPanel}>
                        <span>
                            <FiGrid aria-hidden="true" />
                        </span>
                        <div>
                            <b>Alignment and stacking</b>
                            <p>
                                Use Bootstrap flex utilities such as justify-content-center,
                                justify-content-end, flex-column, flex-sm-row, and flex-fill when a
                                standard pattern needs a different arrangement.
                            </p>
                        </div>
                    </div>
                    <CodeBlock label="Responsive pill navigation with flex utilities">
                        {flexCode}
                    </CodeBlock>
                </section>

                <section className={styles.tabsPreviewSection} id="tabs-preview">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / LIVE DYNAMIC TABS</p>
                            <h2>Switch panels inside one account context.</h2>
                        </div>
                        <p>
                            Choose a tab or use the arrow keys, Home, and End while focus is on the
                            tab row. This example is controlled with React state. The Bootstrap code
                            below uses its tab plugin instead.
                        </p>
                    </div>
                    <div className={styles.tabDemo}>
                        <div className={styles.tabDemoHeader}>
                            <div>
                                <span className={styles.accountMark}>AC</span>
                                <span>
                                    <b>Account center</b>
                                    <small>Profile and workspace details</small>
                                </span>
                            </div>
                            <span className={styles.tabDemoLabel}>3 PANELS</span>
                        </div>
                        <div
                            className={styles.reactTabList}
                            role="tablist"
                            aria-label="Account center panels"
                            ref={tabListRef}
                            onKeyDown={(event) =>
                                handleTabKeyDown(
                                    event,
                                    tabItems.findIndex((item) => item.id === activeTab),
                                )
                            }
                        >
                            {tabItems.map((item) => {
                                const Icon = item.icon;
                                const selected = activeTab === item.id;
                                return (
                                    <button
                                        type="button"
                                        role="tab"
                                        id={"react-" + item.id + "-tab"}
                                        data-tab-id={item.id}
                                        aria-controls={"react-" + item.id + "-panel"}
                                        aria-selected={selected}
                                        tabIndex={selected ? 0 : -1}
                                        className={
                                            selected ? styles.reactTabActive : styles.reactTab
                                        }
                                        key={item.id}
                                        onClick={() => activateTab(item.id)}
                                    >
                                        <Icon aria-hidden="true" />
                                        {item.label}
                                    </button>
                                );
                            })}
                        </div>
                        <section
                            className={styles.reactTabPanel}
                            role="tabpanel"
                            id={"react-" + activePanel.id + "-panel"}
                            aria-labelledby={"react-" + activePanel.id + "-tab"}
                            tabIndex="0"
                        >
                            <div className={styles.panelEyebrow}>
                                <span className={styles.panelDot} /> ACTIVE PANEL /{" "}
                                {activePanel.label.toUpperCase()}
                            </div>
                            <h3>{activePanel.title}</h3>
                            <p>{activePanel.text}</p>
                            <ul>
                                {activePanel.facts.map((fact) => (
                                    <li key={fact}>
                                        <FiCheckCircle aria-hidden="true" />
                                        {fact}
                                    </li>
                                ))}
                            </ul>
                        </section>
                        <div className={styles.tabDemoFooter}>
                            <span>KEYBOARD: ← → HOME END</span>
                            <span>SELECTED: {activePanel.label.toUpperCase()}</span>
                        </div>
                    </div>
                    <CodeBlock label="Bootstrap tab buttons and associated panels">
                        {tabsCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            A dynamic tab interface needs tablist, tab, and tabpanel roles with
                            matching ids. Do not add those roles to ordinary links just because they
                            have a tab-like appearance.
                        </p>
                    </div>
                </section>

                <section className={styles.semanticsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / SEMANTICS AND ACCESSIBILITY</p>
                            <h2>Keep the role aligned with what the control does.</h2>
                        </div>
                        <p>
                            Bootstrap gives you appearance classes; your markup communicates the
                            interaction. A semantic mismatch can make the component confusing for
                            keyboard and screen reader users.
                        </p>
                    </div>
                    <div className={styles.semanticsGrid}>
                        <article className={styles.semanticCard}>
                            <span className={styles.semanticIcon}>
                                <FiArrowRight aria-hidden="true" />
                            </span>
                            <b>Page navigation</b>
                            <p>
                                Use a nav landmark with anchors. Mark the current page using
                                aria-current=&quot;page&quot;. Keep the links in normal tab order.
                            </p>
                            <code>nav + a + aria-current</code>
                        </article>
                        <article className={styles.semanticCard}>
                            <span className={styles.semanticIcon}>
                                <FiLayers aria-hidden="true" />
                            </span>
                            <b>Panel tabs</b>
                            <p>
                                Use buttons in a tablist. Each tab controls a tabpanel, and the
                                selected state is communicated with aria-selected.
                            </p>
                            <code>tablist + tab + tabpanel</code>
                        </article>
                    </div>
                    <div className={styles.accessChecklist}>
                        <div>
                            <FiCheck aria-hidden="true" />
                            <span>
                                <b>Keep each name short</b>
                                <small>
                                    Tab labels should help a person predict the panel they will see.
                                </small>
                            </span>
                        </div>
                        <div>
                            <FiCheck aria-hidden="true" />
                            <span>
                                <b>Connect tabs and panels</b>
                                <small>
                                    Match aria-controls and aria-labelledby with unique ids.
                                </small>
                            </span>
                        </div>
                        <div>
                            <FiCheck aria-hidden="true" />
                            <span>
                                <b>Support keyboard movement</b>
                                <small>
                                    Move focus with arrow keys and allow Home and End shortcuts.
                                </small>
                            </span>
                        </div>
                        <div>
                            <FiCheck aria-hidden="true" />
                            <span>
                                <b>Make focus visible</b>
                                <small>
                                    Ensure active focus is distinguishable from the selected
                                    styling.
                                </small>
                            </span>
                        </div>
                    </div>
                </section>

                <section className={styles.pluginSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / BOOTSTRAP TAB PLUGIN</p>
                            <h2>Let Bootstrap manage a data-attribute tab set.</h2>
                        </div>
                        <p>
                            Bootstrap's tab plugin switches the active tab and pane when a trigger
                            is activated. Include Bootstrap's JavaScript bundle or the tab plugin,
                            not just the CSS.
                        </p>
                    </div>
                    <div className={styles.pluginGrid}>
                        <article>
                            <span className={styles.pluginNumber}>01</span>
                            <b>Connect each trigger</b>
                            <p>
                                Give every trigger a unique id and a data-bs-target that identifies
                                its panel.
                            </p>
                        </article>
                        <article>
                            <span className={styles.pluginNumber}>02</span>
                            <b>Describe relationships</b>
                            <p>Set aria-controls on each tab and aria-labelledby on each panel.</p>
                        </article>
                        <article>
                            <span className={styles.pluginNumber}>03</span>
                            <b>Initialize behavior</b>
                            <p>
                                Load Bootstrap JavaScript. Use Tab.show when code needs to select a
                                panel.
                            </p>
                        </article>
                    </div>
                    <CodeBlock label="Show a Bootstrap tab with its JavaScript API">
                        {apiCode}
                    </CodeBlock>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            In a React application, avoid having Bootstrap's plugin and React state
                            both control the same tab set. Let one system own the selected state so
                            the visual state and ARIA attributes do not drift apart.
                        </p>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Review nav and tab behavior.</h2>
                        </div>
                        <p>Try each question before opening the answer.</p>
                    </div>
                    <div className={styles.exerciseList}>
                        {exercises.map((exercise, index) => (
                            <details className={styles.exercise} key={exercise.question}>
                                <summary>
                                    <span className={styles.exerciseIndex}>
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <span>{exercise.question}</span>
                                    <FiPlus aria-hidden="true" />
                                </summary>
                                <p>{exercise.answer}</p>
                            </details>
                        ))}
                    </div>
                </section>

                <section className={styles.challengeSection}>
                    <div className={styles.challengeIntro}>
                        <span className={styles.challengeIcon}>
                            <FiLayers aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Build a settings view with three panels.</h2>
                        <p>
                            Create Profile, Notifications, and Privacy tabs. Each tab needs a short
                            form or useful panel, keyboard movement, a selected state, and a visible
                            panel title.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE ANSWER</span>
                            <FiCheckCircle aria-hidden="true" />
                        </div>
                        <ol>
                            <li>
                                Use a tablist with three button elements and a single selected tab.
                            </li>
                            <li>
                                Give each button role=tab, a unique id, aria-selected, tabIndex, and
                                aria-controls.
                            </li>
                            <li>
                                Give every panel role=tabpanel, a unique id, aria-labelledby, and
                                tabIndex=0.
                            </li>
                            <li>
                                Use state to select a panel and update aria-selected and visibility
                                together.
                            </li>
                            <li>
                                Support Left Arrow, Right Arrow, Home, and End on the tab controls.
                            </li>
                            <li>
                                Keep the visible title inside each panel so the content remains
                                understandable.
                            </li>
                        </ol>
                        <p>
                            If the three choices navigate to separate settings URLs instead, use
                            links in a nav landmark and omit tab roles.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Choose semantics first, then choose the style.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> Use nav and links when an item changes
                            the page or URL.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Use tablist, tab buttons, and tabpanels
                            when a choice switches local content.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> nav-tabs and nav-pills are visual
                            classes, not behavior by themselves.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Connect tab buttons and panels with ids
                            and ARIA attributes.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Load Bootstrap JavaScript for the
                            Bootstrap plugin, or let React own state.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Component topic navigation">
                    <NavLink to="/components/navbar">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowRight aria-hidden="true" /> Navbar
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/components/offcanvas">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Offcanvas <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default NavsTabsPage;
