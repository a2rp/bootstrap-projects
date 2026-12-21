import { useRef, useState } from "react";
import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCheckCircle,
    FiCode,
    FiExternalLink,
    FiFileText,
    FiInfo,
    FiLayers,
    FiMenu,
    FiPlus,
    FiShoppingBag,
    FiSliders,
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
    '<button class="btn btn-primary" type="button"',
    '  data-bs-toggle="offcanvas"',
    '  data-bs-target="#resourceDrawer"',
    '  aria-controls="resourceDrawer">',
    "  Open resources",
    "</button>",
    "",
    '<aside class="offcanvas offcanvas-end" tabindex="-1"',
    '  id="resourceDrawer"',
    '  aria-labelledby="resourceDrawerTitle">',
    '  <div class="offcanvas-header">',
    '    <h2 class="offcanvas-title" id="resourceDrawerTitle">',
    "      Resources",
    "    </h2>",
    '    <button type="button" class="btn-close"',
    '      data-bs-dismiss="offcanvas" aria-label="Close">',
    "    </button>",
    "  </div>",
    '  <div class="offcanvas-body">',
    "    Drawer content goes here.",
    "  </div>",
    "</aside>",
].join("\n");

const placementCode = [
    '<div class="offcanvas offcanvas-start">...</div>',
    '<div class="offcanvas offcanvas-end">...</div>',
    '<div class="offcanvas offcanvas-top">...</div>',
    '<div class="offcanvas offcanvas-bottom">...</div>',
].join("\n");

const behaviorCode = [
    "<!-- Backdrop and page scroll both enabled -->",
    '<div class="offcanvas offcanvas-start"',
    '  data-bs-scroll="true" data-bs-backdrop="true">',
    "  ...",
    "</div>",
    "",
    "<!-- Static backdrop stays until dismissed inside -->",
    '<div class="offcanvas offcanvas-start"',
    '  data-bs-backdrop="static">',
    "  ...",
    "</div>",
    "",
    "<!-- Responsive drawer below the large breakpoint -->",
    '<div class="offcanvas-lg offcanvas-end" id="siteMenu">',
    "  ...",
    "</div>",
].join("\n");

const apiCode = [
    'import { Offcanvas } from "bootstrap";',
    "",
    'const element = document.getElementById("resourceDrawer");',
    "const drawer = Offcanvas.getOrCreateInstance(element);",
    "",
    "drawer.show();",
    "// Later, close it after the chosen action:",
    "drawer.hide();",
].join("\n");

const drawerLinks = [
    { label: "Overview", icon: FiLayers, detail: "Your workspace" },
    { label: "Saved guides", icon: FiFileText, detail: "Reading list" },
    { label: "Preferences", icon: FiSliders, detail: "Personal settings" },
    { label: "Your basket", icon: FiShoppingBag, detail: "3 saved items" },
];

const exercises = [
    {
        question: "What is an offcanvas component useful for?",
        answer: "It reveals supporting content in a panel attached to an edge of the viewport. Common examples include a mobile navigation menu, a filter panel, a cart summary, or a contextual settings drawer.",
    },
    {
        question: "What connects the trigger to the drawer?",
        answer: 'Use data-bs-toggle="offcanvas" on the trigger and set data-bs-target to the drawer\'s id selector. aria-controls should name that same id.',
    },
    {
        question: "How do you choose which edge the panel enters from?",
        answer: "Add one placement modifier to the offcanvas element: offcanvas-start, offcanvas-end, offcanvas-top, or offcanvas-bottom.",
    },
    {
        question: "What does data-bs-scroll change?",
        answer: "It allows the page body to keep scrolling while the offcanvas is open. By default the page is locked while the drawer is open. Test the backdrop and scroll combination deliberately.",
    },
    {
        question: 'What happens with data-bs-backdrop="static"?',
        answer: "Clicking outside does not dismiss the panel. The panel should still provide a visible close or cancel control, and the Escape key behavior should match the chosen task.",
    },
    {
        question: "How is a responsive offcanvas different from a normal drawer?",
        answer: "A responsive variant such as offcanvas-lg behaves as an offcanvas at that breakpoint and below, then becomes ordinary in-flow content above the breakpoint. It can turn a mobile filter drawer into a desktop sidebar.",
    },
    {
        question: "Can two offcanvas panels be open at once?",
        answer: "Bootstrap supports one offcanvas at a time. Avoid stacking drawers because backdrops, focus, and close behavior become difficult to understand.",
    },
];

const OffcanvasPage = () => {
    const drawerRef = useRef(null);
    const [staticBackdrop, setStaticBackdrop] = useState(false);
    const [selectedLink, setSelectedLink] = useState("Overview");

    const openDrawer = (useStaticBackdrop = false) => {
        setStaticBackdrop(useStaticBackdrop);
        if (!drawerRef.current?.open) drawerRef.current?.showModal();
    };

    const closeDrawer = () => drawerRef.current?.close();

    const handleBackdropClick = (event) => {
        if (event.target === drawerRef.current && !staticBackdrop) closeDrawer();
    };

    const handleCancel = (event) => {
        if (staticBackdrop) event.preventDefault();
    };

    const chooseDrawerLink = (event, label) => {
        event.preventDefault();
        setSelectedLink(label);
        closeDrawer();
    };

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/components">Components</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Offcanvas</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> COMPONENTS / OFFCANVAS
                        </p>
                        <h1>Bring useful supporting content in from the edge.</h1>
                        <p className={styles.heroText}>
                            An offcanvas panel keeps secondary navigation, filters, or a compact
                            task close at hand without using permanent page space. Learn its
                            placement options, backdrop and scroll behavior, responsive variants,
                            and accessible structure.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#offcanvas-preview">
                                Open the drawer demo <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/components/offcanvas/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Illustration of a drawer sliding over a page"
                    >
                        <div className={styles.heroBrowser}>
                            <div className={styles.heroBrowserBar}>
                                <span />
                                <span />
                                <span />
                                <i />
                            </div>
                            <div className={styles.heroPageHeader}>
                                <b>
                                    <FiLayers aria-hidden="true" /> FIELDNOTES
                                </b>
                                <FiMenu aria-hidden="true" />
                            </div>
                            <div className={styles.heroPageContent}>
                                <small>WORKSPACE</small>
                                <b>A little room to focus.</b>
                                <i />
                                <i />
                                <div>
                                    <span />
                                    <span />
                                    <span />
                                </div>
                            </div>
                        </div>
                        <div className={styles.heroShade} />
                        <div className={styles.heroDrawer}>
                            <div>
                                <b>QUICK MENU</b>
                                <FiX aria-hidden="true" />
                            </div>
                            <span />
                            <span />
                            <span />
                            <span />
                        </div>
                        <div className={styles.heroCaption}>
                            <span /> DRAWER / BACKDROP / RETURN
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>A temporary panel for secondary content.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            Bootstrap's offcanvas component reveals content from the start, end,
                            top, or bottom of the viewport. A trigger opens the panel, a backdrop
                            separates it from the page, and a dismissal action returns the user to
                            the previous context.
                        </p>
                        <p>
                            Use a drawer for a mobile menu, product filters, a cart summary, or
                            supporting settings. Keep the main page focused and make the panel's
                            purpose clear in its title. For a permanent desktop sidebar, use
                            ordinary layout instead of leaving an offcanvas open at all times.
                        </p>
                    </div>
                    <div className={styles.anatomy}>
                        <span>
                            <b>Trigger</b>
                            <small>Opens the supporting task</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>Drawer</b>
                            <small>Holds related content</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>Dismiss</b>
                            <small>Returns to the page</small>
                        </span>
                    </div>
                </section>

                <section className={styles.previewSection} id="offcanvas-preview">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>LIVE PREVIEW / RESOURCE DRAWER</p>
                            <h2>Open the panel and choose a destination.</h2>
                        </div>
                        <p>
                            This local React demo uses the browser's native dialog to provide a
                            labeled, keyboard-operable drawer. Bootstrap's own offcanvas classes and
                            plugin are shown in the examples below. Use the second trigger to try a
                            static backdrop.
                        </p>
                    </div>
                    <div className={styles.demoSurface}>
                        <div className={styles.demoToolbar}>
                            <span>
                                <span className={styles.liveDot} /> FIELDNOTES WORKSPACE
                            </span>
                            <span>LOCAL INTERACTION</span>
                        </div>
                        <div className={styles.demoWorkspace}>
                            <div className={styles.workspaceRail}>
                                <span className={styles.railLogo}>F</span>
                                <span />
                                <span />
                                <span />
                                <span />
                            </div>
                            <div className={styles.workspaceMain}>
                                <div className={styles.workspaceHeading}>
                                    <div>
                                        <small>RESOURCE CENTER</small>
                                        <h3>{selectedLink}</h3>
                                    </div>
                                    <button
                                        type="button"
                                        className={styles.openButton}
                                        onClick={() => openDrawer(false)}
                                    >
                                        <FiMenu aria-hidden="true" /> Open drawer
                                    </button>
                                </div>
                                <p>
                                    The drawer keeps secondary destinations nearby while this page
                                    stays in view. It closes after you choose a destination.
                                </p>
                                <div className={styles.workspaceCards}>
                                    <div>
                                        <span />
                                        <b>Saved guides</b>
                                        <small>Continue reading</small>
                                    </div>
                                    <div>
                                        <span />
                                        <b>Preferences</b>
                                        <small>Adjust your workspace</small>
                                    </div>
                                    <div>
                                        <span />
                                        <b>Your basket</b>
                                        <small>3 saved items</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className={styles.demoFooter}>
                            <span>
                                <FiInfo aria-hidden="true" /> Selected: {selectedLink}
                            </span>
                            <button
                                type="button"
                                className={styles.staticTrigger}
                                onClick={() => openDrawer(true)}
                            >
                                Try static backdrop
                            </button>
                        </div>
                    </div>
                    <dialog
                        ref={drawerRef}
                        className={styles.drawerDialog}
                        aria-labelledby="drawer-title"
                        onClick={handleBackdropClick}
                        onCancel={handleCancel}
                        onClose={() => setStaticBackdrop(false)}
                    >
                        <div className={styles.drawerPanel}>
                            <header className={styles.drawerHeader}>
                                <div>
                                    <p>FIELDNOTES / WORKSPACE</p>
                                    <h2 id="drawer-title">Quick menu</h2>
                                </div>
                                <button
                                    type="button"
                                    className={styles.closeButton}
                                    aria-label="Close quick menu"
                                    onClick={closeDrawer}
                                >
                                    <FiX aria-hidden="true" />
                                </button>
                            </header>
                            <div className={styles.drawerBody}>
                                {staticBackdrop && (
                                    <div className={styles.staticNotice}>
                                        <FiInfo aria-hidden="true" />
                                        <span>
                                            Static backdrop is on. Close this panel with the close
                                            button or choose a destination.
                                        </span>
                                    </div>
                                )}
                                <p className={styles.drawerLabel}>YOUR WORKSPACE</p>
                                <nav
                                    aria-label="Workspace destinations"
                                    className={styles.drawerNav}
                                >
                                    {drawerLinks.map((item) => {
                                        const Icon = item.icon;
                                        return (
                                            <a
                                                href="#drawer-destination"
                                                key={item.label}
                                                className={
                                                    selectedLink === item.label
                                                        ? styles.drawerLinkActive
                                                        : styles.drawerLink
                                                }
                                                aria-current={
                                                    selectedLink === item.label ? "page" : undefined
                                                }
                                                onClick={(event) =>
                                                    chooseDrawerLink(event, item.label)
                                                }
                                            >
                                                <Icon aria-hidden="true" />
                                                <span>
                                                    <b>{item.label}</b>
                                                    <small>{item.detail}</small>
                                                </span>
                                                <FiArrowRight aria-hidden="true" />
                                            </a>
                                        );
                                    })}
                                </nav>
                                <div className={styles.drawerHelp}>
                                    <FiInfo aria-hidden="true" />
                                    <span>
                                        <b>Need a hand?</b>
                                        <small>
                                            Help and support are available from your workspace.
                                        </small>
                                    </span>
                                </div>
                            </div>
                            <footer className={styles.drawerFooter}>
                                <span>ESC TO CLOSE</span>
                                <button type="button" onClick={closeDrawer}>
                                    Done
                                </button>
                            </footer>
                        </div>
                    </dialog>
                    <CodeBlock label="Trigger and end-position Bootstrap offcanvas">
                        {basicCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            The trigger selector, drawer id, and aria-controls value should agree.
                            The drawer also needs a label, commonly through aria-labelledby and a
                            visible heading.
                        </p>
                    </div>
                </section>

                <section className={styles.placementSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / FOUR PLACEMENTS</p>
                            <h2>Choose the edge that matches the task.</h2>
                        </div>
                        <p>
                            Start and end suit navigation, filters, or carts. Top and bottom can
                            work for compact notices and selection panels. Keep the direction
                            predictable.
                        </p>
                    </div>
                    <div className={styles.placementGrid}>
                        <article>
                            <span className={styles.placementNumber}>01</span>
                            <h3>Start</h3>
                            <p>
                                Use it for a left-side menu in left-to-right layouts or a leading
                                navigation panel.
                            </p>
                            <code>offcanvas-start</code>
                        </article>
                        <article>
                            <span className={styles.placementNumber}>02</span>
                            <h3>End</h3>
                            <p>
                                Use it for filters, details, or a cart that should appear from the
                                right edge.
                            </p>
                            <code>offcanvas-end</code>
                        </article>
                        <article>
                            <span className={styles.placementNumber}>03</span>
                            <h3>Top or bottom</h3>
                            <p>
                                Use a horizontal panel when the task is compact and benefits from a
                                full-width surface.
                            </p>
                            <code>offcanvas-top / bottom</code>
                        </article>
                    </div>
                    <CodeBlock label="Placement modifier classes">{placementCode}</CodeBlock>
                    <div className={styles.usageCallout}>
                        <FiCheckCircle aria-hidden="true" />
                        <p>
                            Bootstrap requires a placement modifier. Add exactly one of start, end,
                            top, or bottom to describe where the panel enters.
                        </p>
                    </div>
                </section>

                <section className={styles.behaviorSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / BACKDROP AND SCROLL</p>
                            <h2>Decide what happens outside the panel.</h2>
                        </div>
                        <p>
                            The default backdrop and body scroll lock focus attention on the drawer.
                            Other combinations can be useful, but should be chosen to fit the
                            interaction.
                        </p>
                    </div>
                    <div className={styles.behaviorGrid}>
                        <article>
                            <span className={styles.behaviorIcon}>
                                <FiLayers aria-hidden="true" />
                            </span>
                            <b>Backdrop and locked page</b>
                            <p>
                                Default behavior. Clicking the backdrop closes the drawer and body
                                scrolling is disabled.
                            </p>
                            <code>data-bs-backdrop=&quot;true&quot;</code>
                        </article>
                        <article>
                            <span className={styles.behaviorIcon}>
                                <FiArrowDown aria-hidden="true" />
                            </span>
                            <b>Backdrop with page scroll</b>
                            <p>
                                Keep the backdrop while allowing the page to scroll. Check whether
                                this makes the active context confusing.
                            </p>
                            <code>data-bs-scroll=&quot;true&quot;</code>
                        </article>
                        <article>
                            <span className={styles.behaviorIcon}>
                                <FiX aria-hidden="true" />
                            </span>
                            <b>Static backdrop</b>
                            <p>
                                Outside clicks do not close the drawer. Provide a visible, clearly
                                named way to close it.
                            </p>
                            <code>data-bs-backdrop=&quot;static&quot;</code>
                        </article>
                    </div>
                    <CodeBlock label="Backdrop, scrolling, and static behavior">
                        {behaviorCode}
                    </CodeBlock>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Only one Bootstrap offcanvas can be shown at a time. Do not stack two
                            drawers or open a modal over a drawer unless the interaction has been
                            deliberately designed and tested.
                        </p>
                    </div>
                </section>

                <section className={styles.responsiveSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / RESPONSIVE OFFCANVAS</p>
                            <h2>Turn a mobile drawer into desktop layout.</h2>
                        </div>
                        <p>
                            Bootstrap 5.2 added breakpoint variants. An offcanvas-lg panel behaves
                            as a drawer below the large breakpoint and as normal visible content
                            above it.
                        </p>
                    </div>
                    <div className={styles.responsiveCompare}>
                        <article className={styles.mobileCompare}>
                            <span>
                                <FiMenu aria-hidden="true" /> SMALL SCREEN
                            </span>
                            <div className={styles.phoneFrame}>
                                <div />
                                <div />
                                <div />
                            </div>
                            <b>Hidden until opened</b>
                            <p>A toggler reveals the navigation or filter panel.</p>
                        </article>
                        <span className={styles.compareArrow}>
                            <FiArrowRight aria-hidden="true" />
                        </span>
                        <article className={styles.desktopCompare}>
                            <span>
                                <FiLayers aria-hidden="true" /> LARGE SCREEN
                            </span>
                            <div className={styles.desktopFrame}>
                                <div>
                                    <i />
                                    <i />
                                    <i />
                                </div>
                                <span>
                                    <i />
                                    <i />
                                </span>
                            </div>
                            <b>Visible in page flow</b>
                            <p>The same content can become a regular sidebar.</p>
                        </article>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            For responsive offcanvas variants, the close button should include an
                            explicit data-bs-target so it can close the panel after the breakpoint
                            changes its layout behavior.
                        </p>
                    </div>
                </section>

                <section className={styles.apiSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / BOOTSTRAP JAVASCRIPT API</p>
                            <h2>Open a drawer after your app decides.</h2>
                        </div>
                        <p>
                            Data attributes cover common triggers. Use the JavaScript API when
                            opening the panel depends on another action or when your code needs to
                            close it after work completes.
                        </p>
                    </div>
                    <div className={styles.apiSteps}>
                        <article>
                            <span>01</span>
                            <b>Include the plugin</b>
                            <p>
                                Load Bootstrap's JavaScript bundle or the offcanvas plugin alongside
                                the component CSS.
                            </p>
                        </article>
                        <article>
                            <span>02</span>
                            <b>Get an instance</b>
                            <p>
                                Use getOrCreateInstance so the element has one Bootstrap controller.
                            </p>
                        </article>
                        <article>
                            <span>03</span>
                            <b>Call show or hide</b>
                            <p>
                                Open or close the drawer in response to the right application event.
                            </p>
                        </article>
                    </div>
                    <CodeBlock label="Control offcanvas with the JavaScript API">
                        {apiCode}
                    </CodeBlock>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            In a React application, do not let React state and the Bootstrap plugin
                            control the same drawer at once. Pick one owner for its open state and
                            keep the markup and behavior in sync.
                        </p>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / ACCESSIBILITY CHECK</p>
                            <h2>Make the drawer's purpose and exit obvious.</h2>
                        </div>
                        <p>
                            A drawer is more than an animated box. It changes what is prominent and
                            may limit access to the content behind it, so users need a label,
                            keyboard access, and a reliable way back.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Give it a visible heading</b>
                                    <small>Connect aria-labelledby to the heading id.</small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Make it focusable</b>
                                    <small>
                                        Use tabindex=-1 on the offcanvas element as shown in
                                        Bootstrap examples.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Name the open control</b>
                                    <small>
                                        Use a real button with a label that says what it opens.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Provide a close button</b>
                                    <small>
                                        Use a button with data-bs-dismiss and a clear accessible
                                        name.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Return focus after close</b>
                                    <small>
                                        Keep keyboard users near the control that opened the panel.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <div className={styles.accessNote}>
                            <FiInfo aria-hidden="true" />
                            <b>Use a navigation landmark inside menus.</b>
                            <p>
                                If the drawer contains site navigation, place the links in a nav
                                element with a useful accessible name. Keep plain information
                                outside the navigation landmark.
                            </p>
                        </div>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check how offcanvas behavior fits the task.</h2>
                        </div>
                        <p>Try each question first, then expand it to read the answer.</p>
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
                        <h2>Create a product filter drawer.</h2>
                        <p>
                            Make a drawer for category, price range, and availability filters. It
                            should appear from the end edge, show the selected filter count, and
                            include Apply and Clear actions.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE ANSWER</span>
                            <FiCheckCircle aria-hidden="true" />
                        </div>
                        <ol>
                            <li>
                                Use a button trigger with data-bs-toggle=offcanvas and a matching
                                data-bs-target.
                            </li>
                            <li>
                                Give the drawer a unique id, offcanvas and offcanvas-end classes,
                                tabindex=-1, and a heading connected with aria-labelledby.
                            </li>
                            <li>
                                Place the filter controls inside offcanvas-body and associate each
                                input with a visible label.
                            </li>
                            <li>
                                Use React state or form state to track selected filters and
                                calculate the selected count.
                            </li>
                            <li>
                                Use Apply to update the product results, then close the drawer after
                                the update succeeds.
                            </li>
                            <li>
                                Use Clear to reset the controls. Keep a close button so users can
                                leave without applying changes.
                            </li>
                        </ol>
                        <p>
                            On larger screens, consider an offcanvas-lg variant so filters can stay
                            visible beside the results.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Supporting content, in a focused drawer.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> Use offcanvas for supporting content that
                            should temporarily enter the viewport.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Choose one placement modifier: start,
                            end, top, or bottom.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Connect the trigger target, panel id, and
                            aria-controls.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Decide whether to use a backdrop, lock
                            page scrolling, or make dismissal static.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Use responsive variants when the same
                            content should become a desktop sidebar.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Include Bootstrap JavaScript and keep one
                            system in control of open state.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Component topic navigation">
                    <NavLink to="/components/navs-and-tabs">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowRight aria-hidden="true" /> Navs and tabs
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/components/pagination">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Pagination <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default OffcanvasPage;
