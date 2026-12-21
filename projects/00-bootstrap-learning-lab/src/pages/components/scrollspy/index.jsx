import { useEffect, useRef, useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiEye,
    FiInfo,
    FiLayers,
    FiMove,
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

const demoSections = [
    {
        id: "overview",
        number: "01",
        title: "Start with a clear page map",
        tag: "FOUNDATION",
        text: "Scrollspy connects a list of links to matching sections on the same page. As a section comes into view, its navigation link receives the active state. This is useful for long guides, product details, and documentation pages.",
    },
    {
        id: "targets",
        number: "02",
        title: "Match every link to a real target",
        tag: "ANCHORS",
        text: 'A navigation link such as href="#targets" needs an element with id="targets". IDs must be unique, and the target must be visible. If a section is hidden, Scrollspy ignores its corresponding link.',
    },
    {
        id: "container",
        number: "03",
        title: "Choose what actually scrolls",
        tag: "SCROLL CONTAINER",
        text: "The scrollable element can be the document body or a fixed-height region with vertical overflow. Put the data-bs-spy setting on that scrolling element and point data-bs-target at the navigation element's unique id.",
    },
    {
        id: "tuning",
        number: "04",
        title: "Tune the activation line",
        tag: "ROOT MARGIN",
        text: "Use rootMargin to adjust where the active section changes within the scroll area. A negative bottom margin can create an activation band higher in the viewport. Check the result with short and long sections.",
    },
    {
        id: "refresh",
        number: "05",
        title: "Refresh after the page changes",
        tag: "DYNAMIC CONTENT",
        text: "If sections are added or removed after initialization, refresh the ScrollSpy instance. This lets Bootstrap recalculate its observable targets and keep the active navigation state accurate.",
    },
];

const basicCode = [
    '<nav id="guide-nav" aria-label="Guide sections">',
    '  <a class="nav-link" href="#intro">Introduction</a>',
    '  <a class="nav-link" href="#setup">Setup</a>',
    '  <a class="nav-link" href="#examples">Examples</a>',
    "</nav>",
    "",
    '<main data-bs-spy="scroll"',
    '  data-bs-target="#guide-nav"',
    '  data-bs-root-margin="0px 0px -35%"',
    '  data-bs-smooth-scroll="true"',
    '  tabindex="0">',
    '  <section id="intro"><h2>Introduction</h2>...</section>',
    '  <section id="setup"><h2>Setup</h2>...</section>',
    '  <section id="examples"><h2>Examples</h2>...</section>',
    "</main>",
].join("\n");

const nestedCode = [
    '<nav id="guide-nav" aria-label="Guide sections">',
    '  <a class="nav-link" href="#layout">Layout</a>',
    '  <nav class="nav flex-column">',
    '    <a class="nav-link" href="#grid">Grid</a>',
    '    <a class="nav-link" href="#spacing">Spacing</a>',
    "  </nav>",
    '  <a class="nav-link" href="#components">Components</a>',
    "</nav>",
    "",
    '<div data-bs-spy="scroll" data-bs-target="#guide-nav"',
    '  class="scroll-region" tabindex="0">',
    '  <section id="layout">...</section>',
    '  <section id="grid">...</section>',
    '  <section id="spacing">...</section>',
    '  <section id="components">...</section>',
    "</div>",
].join("\n");

const apiCode = [
    'import { ScrollSpy } from "bootstrap";',
    "",
    'const element = document.querySelector("#guide-content");',
    "const spy = ScrollSpy.getOrCreateInstance(element, {",
    '  target: "#guide-nav",',
    '  rootMargin: "0px 0px -35%",',
    "  smoothScroll: true,",
    "});",
    "",
    "// After adding or removing section targets:",
    "spy.refresh();",
    "",
    "// When the region is removed from the page:",
    "spy.dispose();",
].join("\n");

const exercises = [
    {
        question: "What does Scrollspy update as the page scrolls?",
        answer: "It adds and removes the active class on links in the associated navigation as matching target sections enter the active observation area.",
    },
    {
        question: "What two things does Scrollspy need?",
        answer: "It needs a navigation or list of links and a scrollable container. The scroll container can be the body or a fixed-height element with vertical scrolling enabled.",
    },
    {
        question: "How do you connect a navigation link to its section?",
        answer: "Give the link an href fragment such as #setup and give the target section the matching unique id setup. Every link target must resolve to a visible element.",
    },
    {
        question: "Where do data-bs-spy and data-bs-target go?",
        answer: 'Put data-bs-spy="scroll" on the element that scrolls. Point data-bs-target to the unique id of the associated navigation wrapper.',
    },
    {
        question: "What does rootMargin change?",
        answer: "It adjusts the effective observation area used to determine active sections. In Bootstrap 5.3 it replaces the older offset and method options, which are deprecated.",
    },
    {
        question: "Why does a custom scrolling region need tabindex=0?",
        answer: "It makes a scroll container keyboard-focusable when it has no naturally focusable child. Keyboard users can then focus the region and scroll its contents.",
    },
    {
        question: "What should happen after sections are added dynamically?",
        answer: "Call refresh on the ScrollSpy instance after the DOM changes so Bootstrap can recalculate its target positions.",
    },
    {
        question: "Why might a navigation link fail to become active?",
        answer: "The target id may be missing or duplicated, the target may not be visible, the wrong element may be configured as the scroll container, or the ScrollSpy instance may need a refresh.",
    },
];

const ScrollspyPage = () => {
    const [activeId, setActiveId] = useState(demoSections[0].id);
    const scrollRef = useRef(null);

    useEffect(() => {
        const container = scrollRef.current;
        if (!container) return undefined;

        const sections = Array.from(container.querySelectorAll("[data-scroll-section]"));
        const updateActiveSection = () => {
            const bounds = container.getBoundingClientRect();
            const activationLine = bounds.top + 92;
            let current = sections[0];

            for (const section of sections) {
                if (section.getBoundingClientRect().top <= activationLine) current = section;
            }

            if (container.scrollTop + container.clientHeight >= container.scrollHeight - 4)
                current = sections[sections.length - 1];
            if (current) setActiveId(current.id.replace("demo-", ""));
        };

        updateActiveSection();
        container.addEventListener("scroll", updateActiveSection, { passive: true });
        return () => container.removeEventListener("scroll", updateActiveSection);
    }, []);

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/components">Components</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Scrollspy</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> COMPONENTS / SCROLLSPY
                        </p>
                        <h1>Keep the page map in sync with the section in view.</h1>
                        <p className={styles.heroText}>
                            Scrollspy updates navigation as people move through a long page. Learn
                            how links map to section IDs, choose the correct scroll container, tune
                            root margins, handle nested navigation, and refresh after content
                            changes.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#scrollspy-preview">
                                Try the live scroll area <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/components/scrollspy/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Illustration of active navigation following a scrolling document"
                    >
                        <div className={styles.heroTop}>
                            <span>
                                <i /> FIELD GUIDE / 05 SECTIONS
                            </span>
                            <FiEye aria-hidden="true" />
                        </div>
                        <div className={styles.heroMap}>
                            <div className={styles.heroNav}>
                                <span>01 Introduction</span>
                                <span className={styles.heroNavActive}>02 Setup</span>
                                <span>03 Examples</span>
                                <span>04 Notes</span>
                            </div>
                            <div className={styles.heroDocument}>
                                <small>SECTION 02</small>
                                <b>Scroll position</b>
                                <i />
                                <i />
                                <i />
                                <i />
                                <span>
                                    <FiMove aria-hidden="true" /> ACTIVE SECTION
                                </span>
                            </div>
                        </div>
                        <div className={styles.heroBottom}>
                            <span>SCROLL / OBSERVE / ACTIVATE</span>
                            <FiArrowRight aria-hidden="true" />
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Navigation that follows the reader.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            Scrollspy watches a scrollable page or panel and marks the corresponding
                            navigation link active as its target section enters view. The active
                            state gives readers a useful sense of where they are in a long document.
                        </p>
                        <p>
                            Every navigation fragment must point to a real, unique, visible element.
                            The selected scroll container must be the element that actually scrolls,
                            and the ScrollSpy target must point to the navigation that owns those
                            links.
                        </p>
                    </div>
                    <div className={styles.anatomy}>
                        <span>
                            <b>Navigation</b>
                            <small>Contains section links</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>Scroll container</b>
                            <small>Observes section targets</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>Active link</b>
                            <small>Marks the current section</small>
                        </span>
                    </div>
                </section>

                <section className={styles.previewSection} id="scrollspy-preview">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>LIVE PREVIEW / FIELD GUIDE</p>
                            <h2>Scroll the reading pane and follow its section.</h2>
                        </div>
                        <p>
                            This preview uses a small React scroll listener to demonstrate the
                            relationship. The Bootstrap markup and plugin setup are shown below; the
                            preview itself does not initialize Bootstrap ScrollSpy.
                        </p>
                    </div>
                    <div className={styles.demoSurface}>
                        <div className={styles.demoToolbar}>
                            <span>
                                <span className={styles.liveDot} /> FIELD GUIDE / SCROLLSPY BASICS
                            </span>
                            <span>SCROLLABLE REGION</span>
                        </div>
                        <div className={styles.demoLayout}>
                            <nav className={styles.demoNav} aria-label="Field guide sections">
                                <p>ON THIS PAGE</p>
                                {demoSections.map((section) => (
                                    <a
                                        className={
                                            activeId === section.id ? styles.demoNavActive : ""
                                        }
                                        href={`#demo-${section.id}`}
                                        key={section.id}
                                        aria-current={
                                            activeId === section.id ? "location" : undefined
                                        }
                                    >
                                        <span>{section.number}</span>
                                        {section.tag}
                                    </a>
                                ))}
                                <small>Scroll the pane to update the active item.</small>
                            </nav>
                            <div
                                className={styles.scrollPane}
                                ref={scrollRef}
                                tabIndex={0}
                                aria-label="Scrollspy demonstration content"
                            >
                                {demoSections.map((section) => (
                                    <section
                                        className={styles.demoSection}
                                        id={`demo-${section.id}`}
                                        data-scroll-section
                                        key={section.id}
                                    >
                                        <small>
                                            {section.number} / {section.tag}
                                        </small>
                                        <h3>{section.title}</h3>
                                        <p>{section.text}</p>
                                        <div className={styles.sectionSketch}>
                                            <span />
                                            <span />
                                            <span />
                                        </div>
                                    </section>
                                ))}
                            </div>
                        </div>
                        <div className={styles.demoFooter}>
                            <span>
                                <FiMousePointer aria-hidden="true" /> Keyboard: focus the reading
                                pane, then use arrow or page keys.
                            </span>
                            <span>
                                ACTIVE / {demoSections.find((item) => item.id === activeId)?.number}
                            </span>
                        </div>
                    </div>
                    <CodeBlock label="Navigation, scroll container, and matching section IDs">
                        {basicCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            The links point to section IDs inside the scrolling region. Put
                            data-bs-spy on that region, data-bs-target on the navigation wrapper's
                            selector, and tabindex=&quot;0&quot; on the custom region so keyboard
                            users can focus and scroll it.
                        </p>
                    </div>
                </section>

                <section className={styles.targetsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / LINKS AND TARGETS</p>
                            <h2>Make a reliable one-to-one connection.</h2>
                        </div>
                        <p>
                            Scrollspy reads the href fragment of each anchor and looks for an
                            element with the same id. A missing target, duplicate id, or hidden
                            section can make the matching link appear to do nothing.
                        </p>
                    </div>
                    <div className={styles.targetFlow}>
                        <article>
                            <span>LINK</span>
                            <code>href=&quot;#setup&quot;</code>
                            <p>The link names a target fragment.</p>
                        </article>
                        <FiArrowRight aria-hidden="true" />
                        <article>
                            <span>SECTION</span>
                            <code>id=&quot;setup&quot;</code>
                            <p>The visible target uses that exact id.</p>
                        </article>
                        <FiArrowRight aria-hidden="true" />
                        <article>
                            <span>ACTIVE STATE</span>
                            <code>.active</code>
                            <p>Scrollspy updates the matching link.</p>
                        </article>
                    </div>
                    <div className={styles.targetChecks}>
                        <div>
                            <FiCheck aria-hidden="true" />
                            <span>
                                <b>Unique ids</b>
                                <small>Never reuse the same id on a page.</small>
                            </span>
                        </div>
                        <div>
                            <FiCheck aria-hidden="true" />
                            <span>
                                <b>Visible targets</b>
                                <small>
                                    Hidden tabs and collapsed content are ignored until visible.
                                </small>
                            </span>
                        </div>
                        <div>
                            <FiCheck aria-hidden="true" />
                            <span>
                                <b>Stable target names</b>
                                <small>Keep link fragments and section ids aligned.</small>
                            </span>
                        </div>
                    </div>
                </section>

                <section className={styles.containerSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / SCROLL CONTAINER</p>
                            <h2>Attach the spy to the element that scrolls.</h2>
                        </div>
                        <p>
                            For a page-level guide, the body can be the scroll container. For a
                            split layout or embedded panel, set a height and overflow-y on the
                            panel, then attach Scrollspy to that element.
                        </p>
                    </div>
                    <div className={styles.containerCompare}>
                        <article>
                            <span className={styles.containerIcon}>
                                <FiMove aria-hidden="true" />
                            </span>
                            <b>Document scroll</b>
                            <p>The body scrolls as the reader moves through the page.</p>
                            <code>data-bs-spy on body</code>
                        </article>
                        <article>
                            <span className={styles.containerIcon}>
                                <FiLayers aria-hidden="true" />
                            </span>
                            <b>Contained scroll</b>
                            <p>A fixed-height panel scrolls independently from the document.</p>
                            <code>height + overflow-y: auto</code>
                        </article>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            When a custom scroll element has no naturally focusable content, add
                            tabindex=&quot;0&quot;. This gives keyboard users a way to focus that
                            scroll area.
                        </p>
                    </div>
                </section>

                <section className={styles.nestedSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / NESTED NAVIGATION</p>
                            <h2>Reflect the document's hierarchy.</h2>
                        </div>
                        <p>
                            Nested navigation can represent main sections and their subsections.
                            Bootstrap activates the matching child and can activate its parent
                            navigation item as well.
                        </p>
                    </div>
                    <div className={styles.nestedLayout}>
                        <nav aria-label="Nested guide sections">
                            <a className={styles.nestedActive} href="#layout">
                                Layout
                            </a>
                            <div>
                                <a href="#grid">Grid system</a>
                                <a href="#spacing">Spacing</a>
                            </div>
                            <a href="#components">Components</a>
                            <div>
                                <a href="#buttons">Buttons</a>
                                <a href="#forms">Forms</a>
                            </div>
                        </nav>
                        <div className={styles.nestedPreview}>
                            <span>
                                <FiLayers aria-hidden="true" /> NAV TREE
                            </span>
                            <b>Parent sections stay connected</b>
                            <p>
                                Match each child link to its own section id. Keep the visual
                                indentation consistent with the document structure.
                            </p>
                        </div>
                    </div>
                    <CodeBlock label="Nested links with matching section targets">
                        {nestedCode}
                    </CodeBlock>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Bootstrap notes that multiple visible targets at the same time may make
                            target selection less predictable. Give sections enough structure and
                            avoid ambiguous overlapping target regions.
                        </p>
                    </div>
                </section>

                <section className={styles.tuningSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / ROOT MARGIN AND SMOOTH SCROLL</p>
                            <h2>Choose where a section becomes current.</h2>
                        </div>
                        <p>
                            Bootstrap 5.3 uses rootMargin, based on IntersectionObserver, to adjust
                            the effective observation area. smoothScroll enables smooth scrolling
                            when a user follows a link to a target.
                        </p>
                    </div>
                    <div className={styles.marginDemo}>
                        <div className={styles.marginTrack}>
                            <span className={styles.marginViewport}>VISIBLE SCROLL AREA</span>
                            <span className={styles.marginBand}>ACTIVATION BAND</span>
                            <i />
                        </div>
                        <div>
                            <b>rootMargin: 0px 0px -35%</b>
                            <p>
                                Trim the bottom of the observer region to activate links before a
                                target reaches the very bottom.
                            </p>
                        </div>
                    </div>
                    <div className={styles.optionCards}>
                        <article>
                            <span>ROOT MARGIN</span>
                            <b>Observation region</b>
                            <p>Adjust the top, right, bottom, and left observation boundaries.</p>
                            <code>data-bs-root-margin</code>
                        </article>
                        <article>
                            <span>SMOOTH SCROLL</span>
                            <b>Anchor movement</b>
                            <p>Animate the scroll when a navigation link is selected.</p>
                            <code>data-bs-smooth-scroll</code>
                        </article>
                        <article>
                            <span>REFRESH</span>
                            <b>Updated targets</b>
                            <p>Recalculate when dynamic content changes the section layout.</p>
                            <code>scrollSpy.refresh()</code>
                        </article>
                    </div>
                    <CodeBlock label="Create, refresh, and dispose a ScrollSpy instance">
                        {apiCode}
                    </CodeBlock>
                    <div className={styles.usageCallout}>
                        <FiCheck aria-hidden="true" />
                        <p>
                            Use rootMargin instead of the older offset and method options. Bootstrap
                            5.3 deprecates those older options for a future removal.
                        </p>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / ACCESSIBILITY AND TESTING</p>
                            <h2>Keep location, focus, and scroll behavior clear.</h2>
                        </div>
                        <p>
                            Scrollspy is a navigation enhancement. The page must still work if
                            JavaScript is unavailable, and keyboard users need to reach both the
                            navigation links and the scroll area.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Name the navigation</b>
                                    <small>
                                        Use a useful accessible label such as Guide sections.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Keep anchor links meaningful</b>
                                    <small>Each link should navigate to a real section id.</small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Focus custom scroll regions</b>
                                    <small>
                                        Add tabindex=&quot;0&quot; when the panel otherwise has no
                                        focusable elements.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Show active state beyond color</b>
                                    <small>
                                        Use background, weight, indicator, or another visible cue.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Test keyboard and touch</b>
                                    <small>
                                        Check anchor movement, active state, and focus visibility.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <div className={styles.accessNote}>
                            <FiInfo aria-hidden="true" />
                            <b>Navigation still works without active tracking.</b>
                            <p>
                                The anchor links themselves should remain valid and useful if
                                Scrollspy fails to initialize. Active tracking adds context, but it
                                should not be the only way to move through the page.
                            </p>
                        </div>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your Scrollspy wiring.</h2>
                        </div>
                        <p>Try each question first, then expand it for a suggested answer.</p>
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
                            <FiEye aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Add a contents rail to a long guide.</h2>
                        <p>
                            Create a navigation list for Overview, Installation, Configuration, and
                            Troubleshooting. Make it follow a fixed-height content region and
                            identify the active section while scrolling.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE ANSWER</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <ol>
                            <li>
                                Give the contents nav a unique id such as guide-nav and an
                                accessible name.
                            </li>
                            <li>
                                Add links whose fragment ids match the four visible section ids
                                exactly.
                            </li>
                            <li>
                                Set the article region to a useful height and overflow-y: auto, then
                                add data-bs-spy=&quot;scroll&quot; and
                                data-bs-target=&quot;#guide-nav&quot;.
                            </li>
                            <li>
                                Add tabindex=&quot;0&quot; to the region so keyboard users can focus
                                and scroll it.
                            </li>
                            <li>
                                Use data-bs-root-margin to tune the active line and
                                data-bs-smooth-scroll if animated link movement is appropriate.
                            </li>
                            <li>
                                Initialize Bootstrap JavaScript and call refresh if asynchronous
                                content changes the target layout.
                            </li>
                        </ol>
                        <p>
                            Check that every link still moves to the right section and that the
                            active state is visible without relying on color alone.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Real targets, correct container, useful active state.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> Put data-bs-spy on the element that
                            actually scrolls.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Point data-bs-target to the navigation
                            wrapper.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Match every link fragment to a unique,
                            visible section id.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Use rootMargin to tune activation and
                            refresh after dynamic changes.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Keep the navigation usable and visible to
                            keyboard users.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Component topic navigation">
                    <NavLink to="/components/progress">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowLeft aria-hidden="true" /> Progress
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/components/spinners">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Spinners <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default ScrollspyPage;
