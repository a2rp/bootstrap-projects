import { useState } from "react";
import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCheckCircle,
    FiCode,
    FiExternalLink,
    FiInfo,
    FiLayers,
    FiMenu,
    FiMoon,
    FiSearch,
    FiSun,
    FiX,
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
    '<nav class="navbar navbar-expand-lg bg-body-tertiary">',
    '  <div class="container">',
    '    <a class="navbar-brand" href="/">Studio</a>',
    '    <button class="navbar-toggler" type="button"',
    '      data-bs-toggle="collapse"',
    '      data-bs-target="#siteNavigation"',
    '      aria-controls="siteNavigation"',
    '      aria-expanded="false"',
    '      aria-label="Toggle navigation">',
    '      <span class="navbar-toggler-icon"></span>',
    "    </button>",
    '    <div class="collapse navbar-collapse" id="siteNavigation">',
    '      <ul class="navbar-nav ms-auto">',
    '        <li class="nav-item">',
    '          <a class="nav-link active" aria-current="page"',
    '            href="/">Home</a>',
    "        </li>",
    '        <li class="nav-item">',
    '          <a class="nav-link" href="/work">Work</a>',
    "        </li>",
    "      </ul>",
    "    </div>",
    "  </div>",
    "</nav>",
].join("\n");

const contentsCode = [
    '<nav class="navbar navbar-expand-lg">',
    '  <div class="container-fluid">',
    '    <a class="navbar-brand" href="/">Brand</a>',
    '    <div class="navbar-text">A short status message</div>',
    '    <form class="d-flex" role="search">',
    '      <label class="visually-hidden" for="site-search">',
    "        Search this site",
    "      </label>",
    '      <input id="site-search" class="form-control"',
    '        type="search" placeholder="Search">',
    '      <button class="btn btn-outline-primary"',
    '        type="submit">Search</button>',
    "    </form>",
    "  </div>",
    "</nav>",
].join("\n");

const themeCode = [
    '<nav class="navbar navbar-expand-lg bg-dark"',
    '  data-bs-theme="dark">',
    '  <div class="container-fluid">',
    '    <a class="navbar-brand" href="/">Night Studio</a>',
    '    <div class="navbar-nav">',
    '      <a class="nav-link active" aria-current="page"',
    '        href="/">Overview</a>',
    '      <a class="nav-link" href="/archive">Archive</a>',
    "    </div>",
    "  </div>",
    "</nav>",
].join("\n");

const placementCode = [
    '<nav class="navbar sticky-top bg-body-tertiary">',
    '  <div class="container-fluid">',
    '    <a class="navbar-brand" href="/">Sticky header</a>',
    "  </div>",
    "</nav>",
    "",
    "<!-- Other placement choices -->",
    '<nav class="navbar fixed-top">...</nav>',
    '<nav class="navbar fixed-bottom">...</nav>',
].join("\n");

const exercises = [
    {
        question: "What makes a navbar collapse at the large breakpoint?",
        answer: "The navbar-expand-lg class keeps the expanded navigation at the large breakpoint and wider. Below that width, the collapse plugin hides the menu behind the navbar-toggler button.",
    },
    {
        question: "Which values must match for the toggler to control the menu?",
        answer: "The button's data-bs-target selector must point to the id on the collapse navbar-collapse element. aria-controls should name that same id.",
    },
    {
        question: "Why should the current page link have aria-current?",
        answer: 'The active class gives a visual cue, while aria-current communicates the current destination to assistive technology. Use aria-current="page" for the current page.',
    },
    {
        question: "When is fixed-top a poor choice?",
        answer: "A fixed navbar is removed from the normal document flow. It can cover the page content unless you add appropriate space above the content. Prefer static positioning or sticky-top when that better fits the design.",
    },
    {
        question: "How do you make a Bootstrap 5.3 navbar dark?",
        answer: 'Place data-bs-theme="dark" on the navbar and choose a matching background. The older navbar-dark class has been deprecated in favor of the component color mode.',
    },
    {
        question: "Does navbar-expand-lg load the collapse JavaScript?",
        answer: "No. It describes responsive styling. The toggler's data attributes need Bootstrap's JavaScript collapse plugin, usually through the Bootstrap bundle, to open and close the menu.",
    },
];

const NavbarPage = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [darkTheme, setDarkTheme] = useState(false);
    const [activeLink, setActiveLink] = useState("Overview");
    const [search, setSearch] = useState("");

    const chooseLink = (event, label) => {
        event.preventDefault();
        setActiveLink(label);
        setMenuOpen(false);
    };

    const submitSearch = (event) => {
        event.preventDefault();
        if (search.trim()) setActiveLink("Search: " + search.trim());
    };

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/components">Components</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Navbar</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> COMPONENTS / NAVBAR
                        </p>
                        <h1>Give every page a clear place to go next.</h1>
                        <p className={styles.heroText}>
                            A navbar is the responsive header that connects a brand with the
                            important destinations and actions in a site. Learn the Bootstrap
                            structure, responsive collapse, theme options, placement utilities, and
                            accessible navigation states.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#navbar-preview">
                                Try the navigation <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/components/navbar/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="A responsive site header with a brand and navigation items"
                    >
                        <div className={styles.heroBrowser}>
                            <div className={styles.heroBrowserTop}>
                                <span />
                                <span />
                                <span />
                                <i />
                            </div>
                            <div className={styles.heroNav}>
                                <b>
                                    <FiLayers aria-hidden="true" /> FIELDNOTES
                                </b>
                                <div>
                                    <span>Journal</span>
                                    <span>Projects</span>
                                    <span>About</span>
                                </div>
                                <small>
                                    Get in touch <FiArrowRight aria-hidden="true" />
                                </small>
                            </div>
                            <div className={styles.heroContent}>
                                <span>DESIGN / BUILD / SHARE</span>
                                <b>A home for useful ideas.</b>
                                <i />
                                <i />
                                <i />
                            </div>
                        </div>
                        <div className={styles.heroCallout}>
                            <FiMenu aria-hidden="true" />
                            <span>
                                <b>RESPONSIVE NAV</b>
                                <small>Expanded on wide screens</small>
                            </span>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>A navbar connects identity, navigation, and actions.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            The <code>.navbar</code> class gives you a flexible header structure.
                            Add a brand, a <code>.navbar-nav</code> list, and optional content such
                            as a search form or short status message. Bootstrap utilities control
                            spacing and alignment.
                        </p>
                        <p>
                            The header should help people understand where they are and what they
                            can do. Keep the primary destinations visible, make the current page
                            clear, and let the layout adapt when the available width is small.
                        </p>
                    </div>
                    <div className={styles.anatomy}>
                        <span>
                            <b>Brand</b>
                            <small>What site is this?</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>Navigation</b>
                            <small>Where can I go?</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>Action</b>
                            <small>What can I do?</small>
                        </span>
                    </div>
                </section>

                <section className={styles.previewSection} id="navbar-preview">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>LIVE PREVIEW / RESPONSIVE NAVBAR</p>
                            <h2>Try the menu, theme, and search.</h2>
                        </div>
                        <p>
                            This React demo keeps the behaviors local to this lesson. Toggle the
                            menu, change the theme, choose a destination, or submit a search. The
                            Bootstrap snippets below use Bootstrap's real class names and data
                            attributes.
                        </p>
                    </div>
                    <div className={darkTheme ? styles.previewDark : styles.previewSurface}>
                        <div className={styles.previewNavbar}>
                            <a
                                href="#navbar-preview"
                                className={styles.brandLink}
                                onClick={(event) => chooseLink(event, "Overview")}
                            >
                                <span className={styles.brandMark}>F</span>
                                <span>
                                    <b>Fieldnotes</b>
                                    <small>DESIGN JOURNAL</small>
                                </span>
                            </a>
                            <button
                                type="button"
                                className={styles.menuToggle}
                                aria-label={
                                    menuOpen ? "Close navigation menu" : "Open navigation menu"
                                }
                                aria-expanded={menuOpen}
                                aria-controls="preview-navigation"
                                onClick={() => setMenuOpen((open) => !open)}
                            >
                                {menuOpen ? (
                                    <FiX aria-hidden="true" />
                                ) : (
                                    <FiMenu aria-hidden="true" />
                                )}
                            </button>
                            <div
                                className={menuOpen ? styles.previewMenuOpen : styles.previewMenu}
                                id="preview-navigation"
                            >
                                <nav aria-label="Preview site navigation">
                                    {["Overview", "Journal", "Projects", "About"].map((label) => (
                                        <a
                                            href="#navbar-preview"
                                            key={label}
                                            className={
                                                activeLink === label
                                                    ? styles.previewLinkActive
                                                    : styles.previewLink
                                            }
                                            aria-current={activeLink === label ? "page" : undefined}
                                            onClick={(event) => chooseLink(event, label)}
                                        >
                                            {label}
                                        </a>
                                    ))}
                                </nav>
                                <form
                                    className={styles.searchForm}
                                    role="search"
                                    onSubmit={submitSearch}
                                >
                                    <label
                                        className={styles.visuallyHidden}
                                        htmlFor="navbar-search"
                                    >
                                        Search Fieldnotes
                                    </label>
                                    <FiSearch aria-hidden="true" />
                                    <input
                                        id="navbar-search"
                                        type="search"
                                        placeholder="Search"
                                        value={search}
                                        onChange={(event) => setSearch(event.target.value)}
                                    />
                                    <button type="submit">Go</button>
                                </form>
                                <button
                                    type="button"
                                    className={styles.themeButton}
                                    aria-label={
                                        darkTheme
                                            ? "Use light preview theme"
                                            : "Use dark preview theme"
                                    }
                                    onClick={() => setDarkTheme((dark) => !dark)}
                                >
                                    {darkTheme ? (
                                        <FiSun aria-hidden="true" />
                                    ) : (
                                        <FiMoon aria-hidden="true" />
                                    )}
                                </button>
                            </div>
                        </div>
                        <div className={styles.previewPage}>
                            <div className={styles.previewPageEyebrow}>
                                FIELDNOTES / SITE PREVIEW
                            </div>
                            <h3>
                                {activeLink.startsWith("Search:")
                                    ? "Search results preview"
                                    : activeLink}
                            </h3>
                            <p>
                                {activeLink.startsWith("Search:")
                                    ? "Showing a local preview for “" + activeLink.slice(8) + "”."
                                    : "A responsive navbar keeps the brand and useful destinations together, then gives them room to adapt on small screens."}
                            </p>
                            <div className={styles.previewPills}>
                                <span>BRAND</span>
                                <span>LINKS</span>
                                <span>RESPONSIVE</span>
                            </div>
                        </div>
                        <div className={styles.previewFoot}>
                            <span>
                                <span className={styles.previewDot} /> MENU{" "}
                                {menuOpen ? "OPEN" : "CLOSED"}
                            </span>
                            <span>ACTIVE ITEM: {activeLink.toUpperCase()}</span>
                        </div>
                    </div>
                    <CodeBlock label="Responsive navbar with a collapse target">
                        {basicCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            The toggle button needs an accessible label, aria-controls that matches
                            the collapse element id, and an aria-expanded value that reflects
                            whether the menu is open.
                        </p>
                    </div>
                </section>

                <section className={styles.structureSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / BUILD THE STRUCTURE</p>
                            <h2>Start with a navigation landmark.</h2>
                        </div>
                        <p>
                            Use a nav element for the site navigation. Put the brand and collapsible
                            area inside a container, then list destinations as navigation links.
                        </p>
                    </div>
                    <div className={styles.structureGrid}>
                        <article>
                            <span className={styles.structureNumber}>01</span>
                            <h3>Brand</h3>
                            <p>
                                Use a text brand, a logo, or both. Give an image a useful text
                                alternative unless the adjacent text already names it.
                            </p>
                            <code>navbar-brand</code>
                        </article>
                        <article>
                            <span className={styles.structureNumber}>02</span>
                            <h3>Toggler</h3>
                            <p>
                                A button controls the collapsed navigation at smaller widths. Its
                                target must identify the collapsible region.
                            </p>
                            <code>navbar-toggler</code>
                        </article>
                        <article>
                            <span className={styles.structureNumber}>03</span>
                            <h3>Collapse region</h3>
                            <p>
                                The links and optional controls go inside the element that receives
                                the collapse classes.
                            </p>
                            <code>collapse navbar-collapse</code>
                        </article>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiCheckCircle aria-hidden="true" />
                        <p>
                            Use a real heading or link for a brand based on its job. A brand link
                            usually returns to the site's home page.
                        </p>
                    </div>
                </section>

                <section className={styles.contentsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / ADD OPTIONAL CONTENT</p>
                            <h2>Only add tools that help people navigate.</h2>
                        </div>
                        <p>
                            Forms, short text, and buttons can live beside the navigation. On
                            smaller screens, check that these controls still fit and remain usable.
                        </p>
                    </div>
                    <div className={styles.contentsGrid}>
                        <article className={styles.contentExample}>
                            <span className={styles.contentIcon}>
                                <FiSearch aria-hidden="true" />
                            </span>
                            <b>Search form</b>
                            <p>
                                Use role=search and label the input. A placeholder alone is not a
                                reliable accessible label.
                            </p>
                        </article>
                        <article className={styles.contentExample}>
                            <span className={styles.contentIcon}>
                                <FiInfo aria-hidden="true" />
                            </span>
                            <b>Navbar text</b>
                            <p>
                                Use a short account status, environment label, or message that does
                                not need link behavior.
                            </p>
                        </article>
                        <article className={styles.contentExample}>
                            <span className={styles.contentIcon}>
                                <FiCheck aria-hidden="true" />
                            </span>
                            <b>Small action</b>
                            <p>
                                Include a sign-in or contact action only when it is an important
                                next step for this site.
                            </p>
                        </article>
                    </div>
                    <CodeBlock label="Search form and supporting navbar text">
                        {contentsCode}
                    </CodeBlock>
                </section>

                <section className={styles.responsiveSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / RESPONSIVE COLLAPSE</p>
                            <h2>Choose when the links should fold away.</h2>
                        </div>
                        <p>
                            Navbar expansion classes set the breakpoint for the full navigation. The
                            collapse plugin supplies the open and close behavior.
                        </p>
                    </div>
                    <div className={styles.breakpointPanel}>
                        <div className={styles.breakpointLabel}>NAVBAR-EXPAND BREAKPOINTS</div>
                        <div className={styles.breakpointRow}>
                            <b>Always expanded</b>
                            <code>navbar-expand</code>
                            <span>Links stay open at every width.</span>
                        </div>
                        <div className={styles.breakpointRow}>
                            <b>Small</b>
                            <code>navbar-expand-sm</code>
                            <span>Expands from the small breakpoint.</span>
                        </div>
                        <div className={styles.breakpointRow}>
                            <b>Medium / Large</b>
                            <code>navbar-expand-md / -lg</code>
                            <span>Common choices for compact site headers.</span>
                        </div>
                        <div className={styles.breakpointRow}>
                            <b>Extra large</b>
                            <code>navbar-expand-xl / -xxl</code>
                            <span>Keep the menu collapsed until more space is available.</span>
                        </div>
                        <div className={styles.breakpointRow}>
                            <b>Always collapsed</b>
                            <code>navbar without navbar-expand</code>
                            <span>The toggler remains the navigation control.</span>
                        </div>
                    </div>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Try the actual page content at each breakpoint. A navbar that
                            technically expands can still feel crowded if the brand, links, and
                            actions do not fit.
                        </p>
                    </div>
                </section>

                <section className={styles.themeSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / COLOR SCHEMES AND CONTAINERS</p>
                            <h2>Match the navbar to its surrounding surface.</h2>
                        </div>
                        <p>
                            Bootstrap's color mode can change the component's text and icon colors.
                            Use a background that keeps every link and the toggler easy to see.
                        </p>
                    </div>
                    <div className={styles.themeGrid}>
                        <article className={styles.themeCard}>
                            <span className={styles.themeSwatch}>
                                <FiSun aria-hidden="true" />
                            </span>
                            <div>
                                <b>Light surface</b>
                                <p>
                                    Use a light background with dark readable text. Check the active
                                    and hover states.
                                </p>
                            </div>
                        </article>
                        <article className={styles.themeCard}>
                            <span className={styles.themeSwatchDark}>
                                <FiMoon aria-hidden="true" />
                            </span>
                            <div>
                                <b>Dark surface</b>
                                <p>
                                    Use <code>data-bs-theme=&quot;dark&quot;</code> on the navbar in
                                    Bootstrap 5.3.
                                </p>
                            </div>
                        </article>
                        <article className={styles.themeCard}>
                            <span className={styles.themeSwatchFrame}>
                                <FiLayers aria-hidden="true" />
                            </span>
                            <div>
                                <b>Container width</b>
                                <p>
                                    Use a responsive container inside the navbar to align it with
                                    page content.
                                </p>
                            </div>
                        </article>
                    </div>
                    <CodeBlock label="Dark navbar theme in Bootstrap 5.3">{themeCode}</CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            The older navbar-dark class has been deprecated in Bootstrap 5.3. Prefer
                            data-bs-theme=&quot;dark&quot; and verify contrast against your chosen
                            background.
                        </p>
                    </div>
                </section>

                <section className={styles.placementSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / PLACE THE NAVBAR</p>
                            <h2>Static, sticky, and fixed solve different layout needs.</h2>
                        </div>
                        <p>
                            A static navbar takes up normal document space. A sticky navbar stays
                            visible after it reaches an edge. A fixed navbar is removed from normal
                            flow.
                        </p>
                    </div>
                    <div className={styles.placementGrid}>
                        <article>
                            <span className={styles.placementIcon}>
                                <FiLayers aria-hidden="true" />
                            </span>
                            <b>Default</b>
                            <p>
                                Use normal document flow when the header should scroll away with the
                                page.
                            </p>
                            <code>navbar</code>
                        </article>
                        <article>
                            <span className={styles.placementIcon}>
                                <FiArrowDown aria-hidden="true" />
                            </span>
                            <b>Sticky top</b>
                            <p>Keep navigation handy once the page has scrolled to the top edge.</p>
                            <code>sticky-top</code>
                        </article>
                        <article>
                            <span className={styles.placementIcon}>
                                <FiArrowRight aria-hidden="true" />
                            </span>
                            <b>Fixed top</b>
                            <p>
                                Keep it pinned to the viewport and add enough page offset below it.
                            </p>
                            <code>fixed-top</code>
                        </article>
                    </div>
                    <CodeBlock label="Sticky and fixed placement classes">
                        {placementCode}
                    </CodeBlock>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>06 / ACCESSIBILITY CHECK</p>
                            <h2>Navigation should make sense without its styling.</h2>
                        </div>
                        <p>
                            Navbar appearance does not replace semantic HTML. Make the landmark,
                            links, active page, search field, and collapsed state understandable to
                            keyboard and screen reader users.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Use a nav landmark</b>
                                    <small>Use a nav element or provide role=navigation.</small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Name multiple nav regions</b>
                                    <small>
                                        Use aria-label when the page has more than one navigation
                                        landmark.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Mark the current page</b>
                                    <small>Use aria-current=page on the current destination.</small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Label every control</b>
                                    <small>
                                        Give the toggler and search input readable accessible names.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Keep focus visible</b>
                                    <small>
                                        Do not remove the browser focus indicator without replacing
                                        it.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <div className={styles.accessNote}>
                            <FiInfo aria-hidden="true" />
                            <b>One site may have several nav landmarks.</b>
                            <p>
                                Give each one a distinct name, such as Primary navigation and Footer
                                navigation, so assistive technology users can tell them apart.
                            </p>
                        </div>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your navbar decisions.</h2>
                        </div>
                        <p>Try to answer each question before opening the explanation.</p>
                    </div>
                    <div className={styles.exerciseList}>
                        {exercises.map((exercise, index) => (
                            <details className={styles.exercise} key={exercise.question}>
                                <summary>
                                    <span className={styles.exerciseIndex}>
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <span>{exercise.question}</span>
                                    <FiArrowDown aria-hidden="true" />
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
                        <h2>Plan a small responsive course navbar.</h2>
                        <p>
                            Create a brand, three course destinations, a current page state, and a
                            menu button that appears when links no longer fit. Add a search field
                            only if searching is useful on this course site.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE ANSWER</span>
                            <FiCheckCircle aria-hidden="true" />
                        </div>
                        <ol>
                            <li>Use a semantic nav element and a centered Bootstrap container.</li>
                            <li>
                                Add an anchor with navbar-brand for the course name and link it to
                                the course home page.
                            </li>
                            <li>
                                Choose navbar-expand-lg after checking that all three links fit at
                                large widths.
                            </li>
                            <li>
                                Add a button with navbar-toggler, an accessible label,
                                aria-controls, and a matching collapse target.
                            </li>
                            <li>
                                Put the links inside collapse navbar-collapse and list them in a ul
                                with navbar-nav.
                            </li>
                            <li>Mark the current destination with active and aria-current=page.</li>
                            <li>
                                Load Bootstrap's JavaScript bundle so the collapse trigger can
                                operate.
                            </li>
                        </ol>
                        <p>
                            Use a smaller expansion breakpoint if the links feel cramped on a
                            typical laptop viewport.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Identity, destinations, and responsive behavior.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> Start with navbar, a container, a brand,
                            and a navigation list.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Use navbar-expand at the breakpoint where
                            the links fit naturally.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Match toggler target, collapse id,
                            aria-controls, and aria-expanded.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Use data-bs-theme for Bootstrap 5.3 light
                            or dark component colors.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Mark the current page and give every
                            navigation region a useful name.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Component topic navigation">
                    <NavLink to="/components/modal">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowRight aria-hidden="true" /> Modal
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/components/navs-and-tabs">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Navs and tabs <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default NavbarPage;
