import { useState } from "react";
import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiInfo,
    FiLayers,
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

const questions = [
    {
        title: "What is an accordion useful for?",
        body: "An accordion hides supporting details until a person asks for them. It can make a long FAQ or settings page easier to scan, as long as the headings clearly describe what each panel contains.",
    },
    {
        title: "Can more than one answer stay open?",
        body: "Yes. Bootstrap's default accordion behavior closes the previously open item when another opens because the panels share a data-bs-parent. For an always-open group, omit data-bs-parent so each panel can be opened independently.",
    },
    {
        title: "Where should the trigger button go?",
        body: "Place a real button inside a heading element. Connect its aria-controls value to the panel id, and update aria-expanded whenever that panel opens or closes.",
    },
];

const basicCode = [
    '<div class="accordion" id="helpAccordion">',
    '  <div class="accordion-item">',
    '    <h2 class="accordion-header">',
    '      <button class="accordion-button" type="button"',
    '        data-bs-toggle="collapse" data-bs-target="#answerOne"',
    '        aria-expanded="true" aria-controls="answerOne">',
    "        Where do I begin?",
    "      </button>",
    "    </h2>",
    '    <div id="answerOne" class="accordion-collapse collapse show"',
    '      data-bs-parent="#helpAccordion">',
    '      <div class="accordion-body">Start with the first lesson.</div>',
    "    </div>",
    "  </div>",
    "</div>",
].join("\n");

const singleOpenCode = [
    '<div class="accordion" id="faqAccordion">',
    "  <!-- Each accordion-collapse panel uses the same parent id. -->",
    '  <div id="faqAnswerOne" class="accordion-collapse collapse show"',
    '       data-bs-parent="#faqAccordion">',
    '    <div class="accordion-body">Only one panel stays open.</div>',
    "  </div>",
    "</div>",
].join("\n");

const alwaysOpenCode = [
    '<div class="accordion" id="independentAccordion">',
    "  <!-- Omit data-bs-parent to allow independent panels. -->",
    '  <div id="independentAnswerOne" class="accordion-collapse collapse">',
    '    <div class="accordion-body">This panel opens independently.</div>',
    "  </div>",
    "</div>",
].join("\n");

const flushCode = [
    '<div class="accordion accordion-flush" id="flushFaq">',
    '  <div class="accordion-item">',
    '    <h2 class="accordion-header">',
    '      <button class="accordion-button collapsed" type="button"',
    '        data-bs-toggle="collapse" data-bs-target="#flushAnswer"',
    '        aria-expanded="false" aria-controls="flushAnswer">',
    "        How do I reset my password?",
    "      </button>",
    "    </h2>",
    '    <div id="flushAnswer" class="accordion-collapse collapse"',
    '      data-bs-parent="#flushFaq">',
    '      <div class="accordion-body">Use the password reset link.</div>',
    "    </div>",
    "  </div>",
    "</div>",
].join("\n");

const exercises = [
    {
        title: "Make the first panel open when the page loads",
        answer: 'Add show to the panel class, remove collapsed from its trigger button, and set aria-expanded="true". These three pieces must agree about the initial state.',
    },
    {
        title: "Let people open two panels at the same time",
        answer: "Remove data-bs-parent from each accordion-collapse panel. Without the parent relationship, Bootstrap does not automatically close the other panels.",
    },
    {
        title: "Connect a trigger with its panel",
        answer: "Give the panel a unique id, set the button data-bs-target to # followed by that id, set aria-controls to the id without #, and keep aria-expanded synchronized with visibility.",
    },
    {
        title: "Remove the outer borders and rounded corners",
        answer: "Add accordion-flush alongside accordion on the outer wrapper. Keep the normal accordion-item, accordion-header, accordion-button, and accordion-collapse structure.",
    },
    {
        title: "What makes data-bs-toggle actually work?",
        answer: "The Bootstrap Collapse JavaScript plugin listens for the data attribute and switches collapse state classes. Include Bootstrap JavaScript, commonly the bundle, or initialize the Collapse plugin yourself. CSS alone does not make the button interactive.",
    },
];

const Accordion = () => {
    const [singleOpen, setSingleOpen] = useState(0);
    const [independentOpen, setIndependentOpen] = useState([0]);
    const [flushOpen, setFlushOpen] = useState(0);

    const toggleIndependent = (index) => {
        setIndependentOpen((openItems) =>
            openItems.includes(index)
                ? openItems.filter((item) => item !== index)
                : [...openItems, index],
        );
    };

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/components">Components</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Accordion</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> COMPONENTS / 01
                        </p>
                        <h1>Reveal the answer when it is needed.</h1>
                        <p className={styles.heroText}>
                            An accordion groups expandable panels under clear headings. It is useful
                            for FAQs, settings, and supporting details that do not need to be
                            visible all at once. Bootstrap builds it on the Collapse JavaScript
                            plugin.
                        </p>
                        <div className={styles.heroActions}>
                            <a href="#accordion-basics" className={styles.primaryAction}>
                                Explore accordions <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/components/accordion/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Three accordion rows with one panel open"
                    >
                        <div className={styles.visualTop}>
                            <span>CONTENT ON DEMAND</span>
                            <span>FAQ PATTERN</span>
                        </div>
                        <div className={styles.heroAccordion}>
                            <div>
                                <span>How does it work?</span>
                                <FiMinus aria-hidden="true" />
                            </div>
                            <p>One question opens to reveal its answer.</p>
                            <div>
                                <span>Can I open more than one?</span>
                                <FiPlus aria-hidden="true" />
                            </div>
                            <div>
                                <span>Is it keyboard friendly?</span>
                                <FiPlus aria-hidden="true" />
                            </div>
                        </div>
                        <p>
                            <FiCheck aria-hidden="true" /> A clear heading and a real button make
                            each panel easy to discover.
                        </p>
                    </div>
                </header>

                <section className={styles.introSection} id="accordion-basics">
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Show a short list of headings, then reveal the matching content.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            An accordion item contains a heading button and a collapsible panel.
                            Bootstrap uses <code>.collapse</code> to hide the panel and
                            <code> .show</code> to display it. Its JavaScript plugin handles the
                            state and transition.
                        </p>
                        <p>
                            The examples on this page use small React state handlers for their live
                            previews, so they work in this learning site without adding Bootstrap's
                            JavaScript bundle. The code samples show Bootstrap's own data attribute
                            pattern for projects where the plugin is loaded.
                        </p>
                    </div>
                    <div className={styles.anatomy}>
                        <span>
                            <b>accordion-item</b>
                            <small>one question and answer</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>accordion-button</b>
                            <small>discloses panel state</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>accordion-collapse</b>
                            <small>content that opens</small>
                        </span>
                    </div>
                </section>

                <section className={styles.basicSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / A BASIC ACCORDION</p>
                            <h2>Build each item from a heading and a controlled panel.</h2>
                        </div>
                        <p>
                            The button points to the panel id. Keep aria-controls and aria-expanded
                            in sync so the relationship and current state are clear.
                        </p>
                    </div>
                    <div className={styles.basicGrid}>
                        <div className={styles.livePreview}>
                            <span className={styles.previewLabel}>
                                LIVE PREVIEW / ONE OPEN AT A TIME
                            </span>
                            <div className={styles.demoAccordion}>
                                {questions.map((question, index) => {
                                    const isOpen = singleOpen === index;
                                    const panelId = `basic-accordion-panel-${index + 1}`;

                                    return (
                                        <div className={styles.demoItem} key={question.title}>
                                            <h3>
                                                <button
                                                    type="button"
                                                    aria-expanded={isOpen}
                                                    aria-controls={panelId}
                                                    onClick={() =>
                                                        setSingleOpen(isOpen ? -1 : index)
                                                    }
                                                >
                                                    <span>{question.title}</span>
                                                    {isOpen ? (
                                                        <FiMinus aria-hidden="true" />
                                                    ) : (
                                                        <FiPlus aria-hidden="true" />
                                                    )}
                                                </button>
                                            </h3>
                                            <div
                                                className={styles.demoPanel}
                                                id={panelId}
                                                hidden={!isOpen}
                                            >
                                                <p>{question.body}</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                            <p className={styles.previewHint}>
                                <FiInfo aria-hidden="true" /> Click a heading. Opening another
                                closes the current answer.
                            </p>
                        </div>
                        <CodeBlock label="Bootstrap accordion markup">{basicCode}</CodeBlock>
                    </div>
                    <div className={styles.infoStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Load the Bootstrap Collapse plugin for{" "}
                            <code>data-bs-toggle="collapse"</code> and <code>data-bs-target</code>{" "}
                            to work. Those attributes describe the behavior, but they do not run by
                            themselves.
                        </p>
                    </div>
                </section>

                <section className={styles.behaviorSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / CHOOSE THE OPENING BEHAVIOR</p>
                            <h2>Decide whether panels work together or independently.</h2>
                        </div>
                        <p>
                            Choose the behavior that fits the content. A single-open accordion keeps
                            a FAQ compact. Independent panels let people compare more than one
                            answer.
                        </p>
                    </div>
                    <div className={styles.behaviorGrid}>
                        <article className={styles.behaviorCard}>
                            <div className={styles.behaviorHeading}>
                                <span>SINGLE OPEN</span>
                                <FiLayers aria-hidden="true" />
                            </div>
                            <p>
                                Opening a panel closes its sibling. Use the same parent id in each
                                panel's data-bs-parent attribute.
                            </p>
                            <CodeBlock label="Share a parent selector">{singleOpenCode}</CodeBlock>
                        </article>
                        <article className={styles.behaviorCard}>
                            <div className={styles.behaviorHeading}>
                                <span>ALWAYS OPEN</span>
                                <FiPlus aria-hidden="true" />
                            </div>
                            <p>
                                Each panel keeps its own state. Omit data-bs-parent from the
                                collapsible panels.
                            </p>
                            <CodeBlock label="Independent panels">{alwaysOpenCode}</CodeBlock>
                        </article>
                    </div>
                    <div className={styles.independentPreview}>
                        <span className={styles.previewLabel}>
                            LIVE PREVIEW / OPEN MULTIPLE PANELS
                        </span>
                        <div className={styles.demoAccordion}>
                            {questions.map((question, index) => {
                                const isOpen = independentOpen.includes(index);
                                const panelId = `independent-accordion-panel-${index + 1}`;

                                return (
                                    <div className={styles.demoItem} key={question.title}>
                                        <h3>
                                            <button
                                                type="button"
                                                aria-expanded={isOpen}
                                                aria-controls={panelId}
                                                onClick={() => toggleIndependent(index)}
                                            >
                                                <span>{question.title}</span>
                                                {isOpen ? (
                                                    <FiMinus aria-hidden="true" />
                                                ) : (
                                                    <FiPlus aria-hidden="true" />
                                                )}
                                            </button>
                                        </h3>
                                        <div
                                            className={styles.demoPanel}
                                            id={panelId}
                                            hidden={!isOpen}
                                        >
                                            <p>{question.body}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                <section className={styles.flushSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / FLUSH STYLE</p>
                            <h2>
                                Remove some borders when the accordion sits in a larger surface.
                            </h2>
                        </div>
                        <p>
                            Add accordion-flush to the outer accordion. It removes some borders and
                            rounded corners for an edge-to-edge look.
                        </p>
                    </div>
                    <div className={styles.flushGrid}>
                        <div className={styles.flushPreview}>
                            <span className={styles.previewLabel}>FLUSH FAQ</span>
                            <div className={styles.flushDemo}>
                                <button
                                    type="button"
                                    aria-expanded={flushOpen === 0}
                                    aria-controls="flush-demo-panel-1"
                                    onClick={() => setFlushOpen(flushOpen === 0 ? -1 : 0)}
                                >
                                    <span>How do I reset a password?</span>
                                    {flushOpen === 0 ? (
                                        <FiMinus aria-hidden="true" />
                                    ) : (
                                        <FiPlus aria-hidden="true" />
                                    )}
                                </button>
                                <div
                                    className={styles.flushPanel}
                                    id="flush-demo-panel-1"
                                    hidden={flushOpen !== 0}
                                >
                                    <p>
                                        Use the password reset link on the sign-in screen. We will
                                        email a secure link to the address on your account.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    aria-expanded={flushOpen === 1}
                                    aria-controls="flush-demo-panel-2"
                                    onClick={() => setFlushOpen(flushOpen === 1 ? -1 : 1)}
                                >
                                    <span>Can I change my email?</span>
                                    {flushOpen === 1 ? (
                                        <FiMinus aria-hidden="true" />
                                    ) : (
                                        <FiPlus aria-hidden="true" />
                                    )}
                                </button>
                                <div
                                    className={styles.flushPanel}
                                    id="flush-demo-panel-2"
                                    hidden={flushOpen !== 1}
                                >
                                    <p>
                                        Yes. Open your account settings, update the email, then
                                        confirm the verification message sent to your new address.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <CodeBlock label="Add accordion-flush to the wrapper">
                            {flushCode}
                        </CodeBlock>
                    </div>
                </section>

                <section className={styles.structureSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / STRUCTURE AND CONTENT</p>
                            <h2>Keep headings short and answers useful.</h2>
                        </div>
                        <p>
                            The panel body can contain normal HTML, but transition overflow can clip
                            content during animation. Prefer concise answers with links to longer
                            guidance.
                        </p>
                    </div>
                    <div className={styles.structureGrid}>
                        <article>
                            <span>HEADING</span>
                            <b>Ask one direct question</b>
                            <p>
                                Use a descriptive title so people can scan the list and predict the
                                answer.
                            </p>
                        </article>
                        <article>
                            <span>BUTTON</span>
                            <b>Use a real button</b>
                            <p>
                                A native button works with keyboard activation and exposes its
                                expanded state.
                            </p>
                        </article>
                        <article>
                            <span>PANEL</span>
                            <b>Keep the answer focused</b>
                            <p>
                                Put supporting information in the panel and preserve sensible
                                heading levels inside it.
                            </p>
                        </article>
                        <article>
                            <span>GROUP</span>
                            <b>Choose one behavior</b>
                            <p>
                                Use one-open behavior or independent panels consistently within the
                                same group.
                            </p>
                        </article>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.accessibilityIcon}>
                        <FiCheck aria-hidden="true" />
                    </div>
                    <div className={styles.accessibilityCopy}>
                        <p className={styles.eyebrow}>ACCESSIBILITY CHECK</p>
                        <h2>Tell assistive technology which panel is open.</h2>
                        <p>
                            Use a button for each trigger, set aria-expanded to true or false, and
                            point aria-controls at the panel id. Bootstrap's Collapse plugin updates
                            aria-expanded, but it does not add every optional keyboard interaction
                            from the ARIA accordion pattern. Keep a visible focus style and test the
                            component with a keyboard.
                        </p>
                    </div>
                    <div className={styles.accessibilityChecklist}>
                        <span>
                            <FiCheck aria-hidden="true" /> Button inside a heading
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Unique panel id
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Accurate expanded state
                        </span>
                    </div>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.practiceHeader}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check how the accordion is put together.</h2>
                            <p>
                                Try each task from memory, then expand its answer to confirm the
                                markup and behavior.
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
                            <p className={styles.eyebrow}>CHALLENGE / BUILD A HELP CENTER FAQ</p>
                            <h2>Create three helpful answers for new visitors.</h2>
                            <p>
                                Add questions about getting started, account access, and finding
                                support. Use unique ids, heading buttons, aria-controls, and
                                aria-expanded. Make one answer open initially. Choose whether
                                opening another closes the first, then keep the data-bs-parent
                                attributes consistent with that decision.
                            </p>
                        </div>
                        <span className={styles.challengeIcon}>
                            <FiCode aria-hidden="true" />
                        </span>
                    </div>
                    <CodeBlock label="Challenge solution: first open FAQ item">
                        {[
                            '<div class="accordion" id="helpCenterFaq">',
                            '  <div class="accordion-item">',
                            '    <h2 class="accordion-header" id="helpHeadingStart">',
                            '      <button class="accordion-button" type="button"',
                            '        data-bs-toggle="collapse" data-bs-target="#helpStart"',
                            '        aria-expanded="true" aria-controls="helpStart">',
                            "        How do I get started?",
                            "      </button>",
                            "    </h2>",
                            '    <div id="helpStart" class="accordion-collapse collapse show"',
                            '      aria-labelledby="helpHeadingStart"',
                            '      data-bs-parent="#helpCenterFaq">',
                            '      <div class="accordion-body">',
                            "        Open the guide and complete the first lesson.",
                            "      </div>",
                            "    </div>",
                            "  </div>",
                            "</div>",
                        ].join("\n")}
                    </CodeBlock>
                    <p className={styles.challengeNote}>
                        <FiCheck aria-hidden="true" /> Include Bootstrap's JavaScript bundle in a
                        real Bootstrap page so the data attributes operate the panels.
                    </p>
                </section>

                <section className={styles.referenceSection}>
                    <div>
                        <p className={styles.eyebrow}>KEEP LEARNING</p>
                        <h2>Explore the accordion and its Collapse foundation.</h2>
                        <p>
                            Accordion uses the Collapse JavaScript plugin for panel visibility and
                            transitions.
                        </p>
                    </div>
                    <div className={styles.referenceLinks}>
                        <a
                            href="https://getbootstrap.com/docs/5.3/components/accordion/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Accordion docs <FiExternalLink aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/components/collapse/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Collapse docs <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </section>

                <nav className={styles.pageNavigation} aria-label="Components topic navigation">
                    <NavLink to="/components" className={styles.previousLink}>
                        <span>COMPONENTS SECTION</span>
                        <b>
                            <FiArrowRight aria-hidden="true" /> Components overview
                        </b>
                    </NavLink>
                    <NavLink to="/components/alerts" className={styles.nextLink}>
                        <span>NEXT TOPIC</span>
                        <b>
                            Alerts <FiArrowRight aria-hidden="true" />
                        </b>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default Accordion;
