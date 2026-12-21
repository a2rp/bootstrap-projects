import { useState } from "react";
import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiChevronDown,
    FiCode,
    FiExternalLink,
    FiInfo,
    FiLayers,
    FiMove,
    FiPlus,
    FiMinus,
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
    '  data-bs-toggle="collapse"',
    '  data-bs-target="#projectDetails"',
    '  aria-expanded="false"',
    '  aria-controls="projectDetails">',
    "  Show project details",
    "</button>",
    '<div class="collapse" id="projectDetails">',
    '  <div class="card card-body">',
    "    The project details appear here.",
    "  </div>",
    "</div>",
].join("\n");

const accordionCode = [
    '<div class="accordion" id="courseAccordion">',
    '  <div class="accordion-item">',
    '    <h2 class="accordion-header">',
    '      <button class="accordion-button" type="button"',
    '        data-bs-toggle="collapse"',
    '        data-bs-target="#courseOverview"',
    '        aria-expanded="true"',
    '        aria-controls="courseOverview">Overview</button>',
    "    </h2>",
    '    <div id="courseOverview" class="accordion-collapse collapse show"',
    '      data-bs-parent="#courseAccordion">',
    '      <div class="accordion-body">Course overview content.</div>',
    "    </div>",
    "  </div>",
    "</div>",
].join("\n");

const horizontalCode = [
    '<button class="btn btn-outline-primary" type="button"',
    '  data-bs-toggle="collapse"',
    '  data-bs-target="#projectSummary"',
    '  aria-expanded="false"',
    '  aria-controls="projectSummary">Show summary</button>',
    '<div class="collapse collapse-horizontal" id="projectSummary">',
    '  <div class="card card-body" style="width: 280px;">',
    "    This panel expands across its width.",
    "  </div>",
    "</div>",
].join("\n");

const multiCode = [
    '<button type="button" data-bs-toggle="collapse"',
    '  data-bs-target="#detailOne" aria-controls="detailOne">',
    "  Toggle the first panel",
    "</button>",
    '<button type="button" data-bs-toggle="collapse"',
    '  data-bs-target="#detailTwo" aria-controls="detailTwo">',
    "  Toggle the second panel",
    "</button>",
    '<div class="collapse" id="detailOne">First panel content</div>',
    '<div class="collapse" id="detailTwo">Second panel content</div>',
].join("\n");

const exercises = [
    {
        title: "What does the collapse class do before a panel is opened?",
        answer: "The collapse class hides the panel. When Bootstrap opens it, the plugin applies show after the transition. The temporary collapsing class is used during the animation.",
    },
    {
        title: "How do you connect a trigger to its target panel?",
        answer: 'Give the panel a unique id. Put data-bs-toggle="collapse" and data-bs-target="#thatId" on a button, then set aria-controls to the id and keep aria-expanded synchronized with the panel state.',
    },
    {
        title: "How does a Bootstrap accordion close the other open panel?",
        answer: "Place data-bs-parent with the accordion container selector on each accordion-collapse target. The parent option coordinates panels in that group.",
    },
    {
        title: "What must be sized for a horizontal collapse?",
        answer: "Use collapse-horizontal on the collapse wrapper and set a width on its immediate child. The plugin transitions width instead of height.",
    },
    {
        title: "Does Bootstrap automatically provide every accordion keyboard behavior?",
        answer: "No. The collapse plugin updates visibility and aria-expanded, but Bootstrap documents that optional keyboard interactions from the ARIA accordion pattern need custom JavaScript.",
    },
];

const Collapse = () => {
    const [basicOpen, setBasicOpen] = useState(false);
    const [activeAccordion, setActiveAccordion] = useState(0);
    const [horizontalOpen, setHorizontalOpen] = useState(false);
    const [independentPanels, setIndependentPanels] = useState([false, false]);
    const [parentOpen, setParentOpen] = useState(false);
    const [childOpen, setChildOpen] = useState(false);

    const toggleIndependent = (index) =>
        setIndependentPanels((current) =>
            current.map((value, itemIndex) => (itemIndex === index ? !value : value)),
        );

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/components">Components</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Collapse</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> COMPONENTS / 10
                        </p>
                        <h1>Reveal the detail when someone asks for it.</h1>
                        <p className={styles.heroText}>
                            Collapse shows or hides a content region with a short transition.
                            Connect a trigger to a panel, keep its state accessible, and choose
                            whether panels act independently or as one accordion group.
                        </p>
                        <div className={styles.heroActions}>
                            <a href="#collapse-preview" className={styles.primaryAction}>
                                Try a collapse <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/components/collapse/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div className={styles.heroVisual} aria-hidden="true">
                        <div className={styles.heroOrbit}>
                            <span />
                            <span />
                            <span />
                        </div>
                        <div className={styles.heroStack}>
                            <div>
                                <span>01 / CLOSED</span>
                                <FiPlus />
                            </div>
                            <div>
                                <span>02 / OPEN</span>
                                <FiMinus />
                            </div>
                            <div>
                                <span>03 / DETAILS</span>
                                <FiChevronDown />
                            </div>
                        </div>
                        <span className={styles.heroLabel}>HIDE / REVEAL</span>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Keep secondary content nearby, but out of the way.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            Collapse is a visibility component controlled by Bootstrap's JavaScript
                            plugin. A button or link points to one or more target panels. The plugin
                            changes classes and animates the panel's height.
                        </p>
                        <p>
                            Use it for extra details, filters, help text, or a compact FAQ. Keep
                            essential instructions visible when hiding them would make the page
                            harder to understand.
                        </p>
                    </div>
                    <div className={styles.anatomy}>
                        <span>
                            <b>trigger</b>
                            <small>button or link</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>target selector</b>
                            <small>unique panel id</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>collapse state</b>
                            <small>hidden, transitioning, shown</small>
                        </span>
                    </div>
                </section>

                <section className={styles.previewSection} id="collapse-preview">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>LIVE PREVIEW / BASIC COLLAPSE</p>
                            <h2>Open the project details when you need them.</h2>
                        </div>
                        <p>
                            This preview uses React state to demonstrate the same relationship
                            between the trigger and panel. The code below shows the Bootstrap data
                            attributes.
                        </p>
                    </div>
                    <div className={styles.demoSurface}>
                        <div className={styles.demoHeader}>
                            <span>PROJECT BRIEF</span>
                            <span>OPTIONAL DETAIL</span>
                        </div>
                        <div className={styles.basicTriggerRow}>
                            <div>
                                <b>Small business website refresh</b>
                                <p>A focused project with an optional delivery plan.</p>
                            </div>
                            <button
                                type="button"
                                aria-expanded={basicOpen}
                                aria-controls="brief-details"
                                onClick={() => setBasicOpen((value) => !value)}
                            >
                                {basicOpen ? "Hide details" : "Show details"}
                                <FiChevronDown aria-hidden="true" />
                            </button>
                        </div>
                        <div id="brief-details" className={styles.basicPanel} hidden={!basicOpen}>
                            <div>
                                <span className={styles.panelIcon}>
                                    <FiInfo aria-hidden="true" />
                                </span>
                                <div>
                                    <b>Delivery plan</b>
                                    <p>
                                        Confirm the audience, review the current pages, and share a
                                        first layout for feedback. This panel stays in the document
                                        and its visibility changes with the control.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className={styles.demoFooter}>
                            <span>
                                Trigger state:{" "}
                                <code>aria-expanded="{basicOpen ? "true" : "false"}"</code>
                            </span>
                            <span>
                                Panel id: <code>brief-details</code>
                            </span>
                        </div>
                    </div>
                    <CodeBlock label="Button trigger and target panel">{basicCode}</CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Use a button for an action that changes visibility. An anchor can work,
                            but then it needs role="button" and must not navigate away from the
                            panel.
                        </p>
                    </div>
                </section>

                <section className={styles.statesSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / THREE VISUAL STATES</p>
                            <h2>Understand hidden, transitioning, and shown.</h2>
                        </div>
                        <p>
                            Bootstrap uses classes to represent the panel's current phase. You
                            generally do not add the temporary transition class yourself. The plugin
                            applies and removes it while animating.
                        </p>
                    </div>
                    <div className={styles.stateGrid}>
                        <article>
                            <span className={styles.stateBadge}>.collapse</span>
                            <div className={styles.stateLine}>
                                <i />
                            </div>
                            <b>Closed</b>
                            <p>Content is hidden until a trigger opens it.</p>
                        </article>
                        <article>
                            <span className={styles.stateBadge}>.collapsing</span>
                            <div className={styles.stateLine}>
                                <i />
                            </div>
                            <b>Transitioning</b>
                            <p>Height animates between zero and the content height.</p>
                        </article>
                        <article>
                            <span className={`${styles.stateBadge} ${styles.stateBadgeOpen}`}>
                                .collapse.show
                            </span>
                            <div className={`${styles.stateLine} ${styles.stateLineOpen}`}>
                                <i />
                            </div>
                            <b>Open</b>
                            <p>Content is visible and the trigger reports expanded.</p>
                        </article>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            The collapse wrapper should not have padding because the plugin animates
                            its height. Put padding on an inner element such as a card body.
                        </p>
                    </div>
                </section>

                <section className={styles.accordionSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / ACCORDION GROUP</p>
                            <h2>Let one expanded item close its siblings.</h2>
                        </div>
                        <p>
                            An accordion is a familiar pattern built from collapse panels. In
                            Bootstrap, data-bs-parent on each target tells the plugin which group
                            should close other open targets.
                        </p>
                    </div>
                    <div className={styles.accordionGrid}>
                        <div className={styles.accordionDemo}>
                            {[
                                "Plan the page structure",
                                "Choose a responsive grid",
                                "Check before publishing",
                            ].map((title, index) => (
                                <article className={styles.accordionItem} key={title}>
                                    <h3>
                                        <button
                                            type="button"
                                            aria-expanded={activeAccordion === index}
                                            aria-controls={`accordion-panel-${index}`}
                                            onClick={() =>
                                                setActiveAccordion((current) =>
                                                    current === index ? -1 : index,
                                                )
                                            }
                                        >
                                            <span className={styles.accordionCount}>
                                                0{index + 1}
                                            </span>
                                            <span>{title}</span>
                                            <FiChevronDown aria-hidden="true" />
                                        </button>
                                    </h3>
                                    <div
                                        id={`accordion-panel-${index}`}
                                        className={styles.accordionPanel}
                                        hidden={activeAccordion !== index}
                                    >
                                        <p>
                                            {
                                                [
                                                    "Start with the audience and the information they need. Group related content before deciding how it should look.",
                                                    "Use a container, row, and columns to adapt the layout to available screen width. Test where columns stack.",
                                                    "Review keyboard focus, text contrast, page links, and the narrow layout before sharing the finished page.",
                                                ][index]
                                            }
                                        </p>
                                    </div>
                                </article>
                            ))}
                        </div>
                        <CodeBlock label="Accordion target with a shared parent">
                            {accordionCode}
                        </CodeBlock>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            For a formal accordion, use an appropriate heading around each trigger
                            and follow the keyboard behavior expected by the ARIA accordion pattern.
                            Bootstrap's collapse plugin does not add all optional accordion keyboard
                            shortcuts for you.
                        </p>
                    </div>
                </section>

                <section className={styles.horizontalSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / HORIZONTAL COLLAPSE</p>
                            <h2>Reveal a panel sideways when the layout calls for it.</h2>
                        </div>
                        <p>
                            Add collapse-horizontal to animate the width instead of the height. Set
                            a width on the immediate child inside the collapse wrapper so the
                            transition has a measurable target.
                        </p>
                    </div>
                    <div className={styles.horizontalDemo}>
                        <div className={styles.horizontalTrigger}>
                            <span>
                                <FiMove aria-hidden="true" /> WIDE DETAILS PANEL
                            </span>
                            <button
                                type="button"
                                aria-expanded={horizontalOpen}
                                aria-controls="horizontal-preview"
                                onClick={() => setHorizontalOpen((value) => !value)}
                            >
                                {horizontalOpen ? "Close panel" : "Open panel"}
                                <FiArrowRight aria-hidden="true" />
                            </button>
                        </div>
                        <div className={styles.horizontalViewport}>
                            <div
                                id="horizontal-preview"
                                className={`${styles.horizontalPanel} ${horizontalOpen ? styles.horizontalPanelOpen : ""}`}
                                hidden={!horizontalOpen}
                            >
                                <b>Additional project notes</b>
                                <p>
                                    A horizontal panel can hold a compact filter, a short detail, or
                                    a side explanation. Give the inner panel a deliberate width.
                                </p>
                            </div>
                            <div className={styles.horizontalGuide}>
                                <span>WIDTH TRANSITION</span>
                                <i />
                            </div>
                        </div>
                    </div>
                    <CodeBlock label="Horizontal collapse with a sized child">
                        {horizontalCode}
                    </CodeBlock>
                </section>

                <section className={styles.multipleSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / MULTIPLE TARGETS</p>
                            <h2>Open independent panels or connect several to one trigger.</h2>
                        </div>
                        <p>
                            A trigger can point at multiple targets with a selector. Several
                            triggers can also point to the same target. Set aria-controls to
                            describe the controlled panel ids.
                        </p>
                    </div>
                    <div className={styles.multipleGrid}>
                        <div className={styles.multipleDemo}>
                            <div className={styles.multipleActions}>
                                <button
                                    type="button"
                                    aria-expanded={independentPanels[0]}
                                    aria-controls="multi-one"
                                    onClick={() => toggleIndependent(0)}
                                >
                                    {independentPanels[0] ? "Hide" : "Show"} plan
                                </button>
                                <button
                                    type="button"
                                    aria-expanded={independentPanels[1]}
                                    aria-controls="multi-two"
                                    onClick={() => toggleIndependent(1)}
                                >
                                    {independentPanels[1] ? "Hide" : "Show"} review
                                </button>
                                <button
                                    type="button"
                                    aria-expanded={independentPanels.some(Boolean)}
                                    aria-controls="multi-one multi-two"
                                    onClick={() =>
                                        setIndependentPanels((current) =>
                                            current.some(Boolean) ? [false, false] : [true, true],
                                        )
                                    }
                                >
                                    {independentPanels.some(Boolean) ? "Hide both" : "Show both"}
                                </button>
                            </div>
                            <div className={styles.multiPanels}>
                                <div id="multi-one" hidden={!independentPanels[0]}>
                                    <span>PLAN / 01</span>
                                    <b>Set the next milestone.</b>
                                </div>
                                <div id="multi-two" hidden={!independentPanels[1]}>
                                    <span>REVIEW / 02</span>
                                    <b>Check the result with the team.</b>
                                </div>
                            </div>
                        </div>
                        <CodeBlock label="Two independent collapse targets">{multiCode}</CodeBlock>
                    </div>
                </section>

                <section className={styles.nestedSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / NESTED CONTENT</p>
                            <h2>Reveal details progressively when they belong together.</h2>
                        </div>
                        <p>
                            A collapse target can include another collapse trigger. Use unique ids
                            and keep each trigger's aria-expanded and aria-controls connected to its
                            own panel.
                        </p>
                    </div>
                    <div className={styles.nestedDemo}>
                        <button
                            type="button"
                            className={styles.parentTrigger}
                            aria-expanded={parentOpen}
                            aria-controls="nested-parent"
                            onClick={() => {
                                setParentOpen((value) => !value);
                                if (parentOpen) setChildOpen(false);
                            }}
                        >
                            {parentOpen ? (
                                <FiMinus aria-hidden="true" />
                            ) : (
                                <FiPlus aria-hidden="true" />
                            )}{" "}
                            {parentOpen ? "Hide implementation notes" : "Show implementation notes"}
                        </button>
                        <div id="nested-parent" className={styles.parentPanel} hidden={!parentOpen}>
                            <div>
                                <span>IMPLEMENTATION NOTES</span>
                                <p>
                                    First expose the steps. Then open a specific step to see its
                                    details.
                                </p>
                            </div>
                            <button
                                type="button"
                                aria-expanded={childOpen}
                                aria-controls="nested-child"
                                onClick={() => setChildOpen((value) => !value)}
                            >
                                {childOpen ? "Hide step detail" : "Show step detail"}
                                <FiChevronDown aria-hidden="true" />
                            </button>
                            <div
                                id="nested-child"
                                className={styles.childPanel}
                                hidden={!childOpen}
                            >
                                <b>Step detail</b>
                                <p>
                                    Keep the child panel inside its parent and give it a separate id
                                    so each disclosure remains independently understandable.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.accessIcon}>
                        <FiCheck aria-hidden="true" />
                    </div>
                    <div className={styles.accessCopy}>
                        <p className={styles.eyebrow}>ACCESSIBILITY CHECK</p>
                        <h2>Keep the control state in sync with the panel.</h2>
                        <p>
                            Set aria-expanded on every trigger and update it when the panel opens or
                            closes. For a single target, add aria-controls with the target id. Use a
                            button where possible, and ensure each trigger is keyboard operable and
                            clearly named.
                        </p>
                    </div>
                    <div className={styles.accessList}>
                        <span>
                            <FiCheck aria-hidden="true" /> Use a unique target id
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Update aria-expanded
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Preserve visible focus
                        </span>
                    </div>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.practiceHeader}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your collapse setup.</h2>
                            <p>Try to answer each question, then expand its solution.</p>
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
                            <p className={styles.eyebrow}>CHALLENGE / PROJECT FAQ</p>
                            <h2>Build a compact FAQ with one open answer at a time.</h2>
                            <p>
                                Create three questions about a small project. Connect each button to
                                its answer panel, use a shared accordion parent, keep the expanded
                                state clear, and verify the content remains comfortable to read on a
                                narrow screen.
                            </p>
                        </div>
                        <span className={styles.challengeIcon}>
                            <FiLayers aria-hidden="true" />
                        </span>
                    </div>
                    <div className={styles.solutionGrid}>
                        <div className={styles.solutionChecklist}>
                            <span>COMPLETION CHECKLIST</span>
                            <b>Each question has:</b>
                            <p>
                                <FiCheck aria-hidden="true" /> A semantic button inside a heading
                            </p>
                            <p>
                                <FiCheck aria-hidden="true" /> A unique aria-controls target
                            </p>
                            <p>
                                <FiCheck aria-hidden="true" /> Accurate aria-expanded state
                            </p>
                            <p>
                                <FiCheck aria-hidden="true" /> A readable answer panel
                            </p>
                            <p>
                                <FiCheck aria-hidden="true" /> Shared parent behavior
                            </p>
                        </div>
                        <CodeBlock label="Example question and answer">
                            {[
                                '<h3 class="accordion-header">',
                                '  <button class="accordion-button collapsed" type="button"',
                                '    data-bs-toggle="collapse" data-bs-target="#faqTimeline"',
                                '    aria-expanded="false" aria-controls="faqTimeline">',
                                "    How long does the first version take?",
                                "  </button>",
                                "</h3>",
                                '<div id="faqTimeline" class="accordion-collapse collapse"',
                                '  data-bs-parent="#projectFaq">',
                                '  <div class="accordion-body">',
                                "    Agree on the scope and review date before estimating.",
                                "  </div>",
                                "</div>",
                            ].join("\n")}
                        </CodeBlock>
                    </div>
                    <p className={styles.challengeNote}>
                        <FiCheck aria-hidden="true" /> A solid collapse pattern has a clear trigger,
                        a unique target, synchronized state, and a reason to hide the content.
                    </p>
                </section>

                <section className={styles.referenceSection}>
                    <div>
                        <p className={styles.eyebrow}>KEEP LEARNING</p>
                        <h2>Review collapse behavior and accordion guidance.</h2>
                        <p>
                            Bootstrap explains the collapse classes, horizontal mode, data API,
                            parent option, methods, and events. Its accessibility notes call out the
                            keyboard behavior that needs additional implementation.
                        </p>
                    </div>
                    <div className={styles.referenceLinks}>
                        <a
                            href="https://getbootstrap.com/docs/5.3/components/collapse/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Bootstrap collapse docs <FiExternalLink aria-hidden="true" />
                        </a>
                        <a
                            href="https://www.w3.org/WAI/ARIA/apg/patterns/accordion/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            W3C ARIA accordion pattern <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </section>

                <nav className={styles.pageNavigation} aria-label="Components topic navigation">
                    <NavLink to="/components/close-button" className={styles.previousLink}>
                        <span>PREVIOUS TOPIC</span>
                        <b>
                            <FiArrowRight aria-hidden="true" /> Close button
                        </b>
                    </NavLink>
                    <NavLink to="/components/dropdowns" className={styles.nextLink}>
                        <span>NEXT TOPIC</span>
                        <b>
                            Dropdowns <FiArrowRight aria-hidden="true" />
                        </b>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default Collapse;
