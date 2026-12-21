import { useState } from "react";
import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiFolder,
    FiGitBranch,
    FiInfo,
    FiLayers,
    FiMap,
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

const simpleCode = [
    '<nav aria-label="breadcrumb">',
    '  <ol class="breadcrumb">',
    '    <li class="breadcrumb-item"><a href="/">Home</a></li>',
    '    <li class="breadcrumb-item"><a href="/library">Library</a></li>',
    '    <li class="breadcrumb-item active" aria-current="page">Data</li>',
    "  </ol>",
    "</nav>",
].join("\n");

const dividerCode = [
    "<nav style=\"--bs-breadcrumb-divider: '›';\"",
    '  aria-label="breadcrumb">',
    '  <ol class="breadcrumb">',
    '    <li class="breadcrumb-item"><a href="/">Home</a></li>',
    '    <li class="breadcrumb-item active" aria-current="page">',
    "      Library",
    "    </li>",
    "  </ol>",
    "</nav>",
].join("\n");

const exercises = [
    {
        title: "Build a trail for Home, Shop, and Shoes",
        answer: 'Use a nav landmark with a useful aria-label. Inside an ordered list, make Home and Shop linked breadcrumb items, then make Shoes the final active item with aria-current="page".',
    },
    {
        title: "Should the current page usually be a link?",
        answer: 'The current page is usually plain text rather than a link to itself. Mark the final item with aria-current="page" so assistive technology can identify it as the current location.',
    },
    {
        title: "Where should the slash separators come from?",
        answer: "Bootstrap creates separators with CSS. Do not put slash characters into each list item text. This avoids announcing repeated punctuation and lets the divider be styled or changed centrally.",
    },
    {
        title: "Change the divider to a chevron",
        answer: "Set --bs-breadcrumb-divider to a quoted chevron, for example --bs-breadcrumb-divider: '›'; on the breadcrumb or its container. Check the direction and spacing in right-to-left layouts too.",
    },
    {
        title: "A page has two navigation landmarks. How do you name the breadcrumb?",
        answer: 'Give the breadcrumb navigation its own descriptive label such as aria-label="Breadcrumb" or connect it to a visible heading with aria-labelledby. This distinguishes it from the primary site navigation.',
    },
];

const dividerOptions = [
    { label: "Slash", value: '"/"' },
    { label: "Chevron", value: "'›'" },
    { label: "Dot", value: "'·'" },
    { label: "No divider", value: '""' },
];

const Breadcrumb = () => {
    const [divider, setDivider] = useState(dividerOptions[0].value);

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/components">Components</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Breadcrumb</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiMap aria-hidden="true" /> COMPONENTS / 04
                        </p>
                        <h1>Show people where they are.</h1>
                        <p className={styles.heroText}>
                            A breadcrumb is a short trail of parent pages that shows a person's
                            place in a website hierarchy. Learn to mark up the trail with navigation
                            semantics, identify the current page, and change the divider through
                            CSS.
                        </p>
                        <div className={styles.heroActions}>
                            <a href="#breadcrumb-basics" className={styles.primaryAction}>
                                Explore breadcrumbs <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/components/breadcrumb/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Breadcrumb trail from Home through Guides to Breadcrumbs"
                    >
                        <div className={styles.visualTop}>
                            <span>YOUR LOCATION</span>
                            <span>LEVEL 03 / 04</span>
                        </div>
                        <div className={styles.mapLine}>
                            <span className={styles.mapNode}>
                                <FiLayers aria-hidden="true" />
                                Home
                            </span>
                            <FiArrowRight aria-hidden="true" />
                            <span className={styles.mapNode}>
                                <FiFolder aria-hidden="true" />
                                Guides
                            </span>
                            <FiArrowRight aria-hidden="true" />
                            <span className={`${styles.mapNode} ${styles.currentNode}`}>
                                <FiGitBranch aria-hidden="true" />
                                Breadcrumbs
                            </span>
                        </div>
                        <div className={styles.heroNote}>
                            <FiInfo aria-hidden="true" />
                            <span>Parent links lead back. The final item names this page.</span>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection} id="breadcrumb-basics">
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>A trail describes hierarchy, not every click.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            If a person is viewing <b>Documentation / Components / Breadcrumb</b>,
                            the trail can show the parent locations and the current page. This makes
                            it easier to understand the site's structure and move up a level without
                            using the browser Back button.
                        </p>
                        <p>
                            A breadcrumb complements primary navigation. It is not a stepper, a
                            history of recent pages, or a substitute for a clear page title. Include
                            only meaningful parent locations in the hierarchy.
                        </p>
                    </div>
                    <div className={styles.anatomy}>
                        <span>
                            <b>parent page</b>
                            <small>usually a link</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>parent page</b>
                            <small>another level up</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>current page</b>
                            <small>plain text with aria-current</small>
                        </span>
                    </div>
                </section>

                <section className={styles.structureSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / SEMANTIC STRUCTURE</p>
                            <h2>Use a navigation landmark and an ordered trail.</h2>
                        </div>
                        <p>
                            Bootstrap's basic pattern is a nav element containing an ordered list.
                            Link each parent item, and identify the last item as the current page.
                        </p>
                    </div>
                    <div className={styles.structureGrid}>
                        <div className={styles.exampleCard}>
                            <span className={styles.previewLabel}>LIVE EXAMPLE</span>
                            <nav aria-label="Product location" className={styles.demoBreadcrumb}>
                                <ol>
                                    <li>
                                        <span className={styles.parentLink}>Store</span>
                                    </li>
                                    <li>
                                        <span className={styles.parentLink}>Audio</span>
                                    </li>
                                    <li aria-current="page">Headphones</li>
                                </ol>
                            </nav>
                            <p>
                                The current location is visible as text and programmatically marked.
                            </p>
                        </div>
                        <CodeBlock label="A simple breadcrumb trail">{simpleCode}</CodeBlock>
                    </div>
                    <div className={styles.tipStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Use an <code>ol</code> because the items have a meaningful order from
                            the broad parent to the specific page. A list is also valid when your
                            information architecture does not imply sequence, but follow the
                            Bootstrap pattern consistently.
                        </p>
                    </div>
                </section>

                <section className={styles.currentSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / CURRENT PAGE</p>
                            <h2>Mark the final location clearly.</h2>
                        </div>
                        <p>
                            Use <code>aria-current="page"</code> on the current item. Bootstrap's{" "}
                            <code>.active</code> class styles it, while aria-current conveys its
                            state to assistive technology.
                        </p>
                    </div>
                    <div className={styles.currentGrid}>
                        <div className={styles.currentDemo}>
                            <span className={styles.previewLabel}>CURRENT ITEM IS NOT A LINK</span>
                            <nav
                                aria-label="Current page example"
                                className={styles.demoBreadcrumb}
                            >
                                <ol>
                                    <li>
                                        <span className={styles.parentLink}>Library</span>
                                    </li>
                                    <li>
                                        <span className={styles.parentLink}>Guides</span>
                                    </li>
                                    <li aria-current="page">Grid system</li>
                                </ol>
                            </nav>
                            <p>The last item is plain text, not an unnecessary link to itself.</p>
                        </div>
                        <div className={styles.explanationCard}>
                            <span className={styles.explanationIcon}>
                                <FiCheck aria-hidden="true" />
                            </span>
                            <div>
                                <b>One clear current page</b>
                                <p>
                                    Only the final item represents this page. Keep its label
                                    consistent with the page heading.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.dividerSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / DIVIDERS</p>
                            <h2>Change the separator without changing the page labels.</h2>
                        </div>
                        <p>
                            Bootstrap draws breadcrumb dividers with a CSS pseudo-element. Choose a
                            different character through the local CSS variable instead of adding
                            separator characters to your HTML.
                        </p>
                    </div>
                    <div className={styles.dividerGrid}>
                        <div className={styles.dividerDemo}>
                            <label htmlFor="divider-style">Preview divider</label>
                            <select
                                id="divider-style"
                                value={divider}
                                onChange={(event) => setDivider(event.target.value)}
                            >
                                {dividerOptions.map((option) => (
                                    <option value={option.value} key={option.label}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                            <nav
                                aria-label="Divider style preview"
                                className={styles.demoBreadcrumb}
                                style={{ "--lesson-divider": divider }}
                            >
                                <ol>
                                    <li>
                                        <span className={styles.parentLink}>Home</span>
                                    </li>
                                    <li>
                                        <span className={styles.parentLink}>Components</span>
                                    </li>
                                    <li aria-current="page">Breadcrumb</li>
                                </ol>
                            </nav>
                            <p>
                                Change the option to see the trail update. The labels stay the same.
                            </p>
                        </div>
                        <CodeBlock label="Set a custom Bootstrap divider">{dividerCode}</CodeBlock>
                    </div>
                    <div className={styles.tipStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Bootstrap's Sass setup can customize the divider globally. A local CSS
                            custom property is useful when one breadcrumb needs a different
                            separator. Test custom arrows in right-to-left layouts.
                        </p>
                    </div>
                </section>

                <section className={styles.designSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / DESIGN DECISIONS</p>
                            <h2>Keep the trail short and useful.</h2>
                        </div>
                        <p>
                            Breadcrumbs work best when parent labels are familiar, links have enough
                            room to identify their destination, and each item reflects a real
                            hierarchy.
                        </p>
                    </div>
                    <div className={styles.designGrid}>
                        <article>
                            <span className={styles.designNumber}>01</span>
                            <h3>Start at a useful parent</h3>
                            <p>
                                The trail often begins with the site or section home. Do not include
                                every top-level menu item if it is not part of the current content
                                hierarchy.
                            </p>
                        </article>
                        <article>
                            <span className={styles.designNumber}>02</span>
                            <h3>Use familiar names</h3>
                            <p>
                                Use short labels that match the destination page or section. Avoid
                                abbreviations that only make sense to the implementation team.
                            </p>
                        </article>
                        <article>
                            <span className={styles.designNumber}>03</span>
                            <h3>Plan for narrow screens</h3>
                            <p>
                                Long trails may wrap or overflow. Keep labels concise and test the
                                layout at narrow widths so the current location remains visible.
                            </p>
                        </article>
                    </div>
                    <div className={styles.comparison}>
                        <div>
                            <span className={styles.comparisonLabel}>BREADCRUMB</span>
                            <b>Shows parent locations</b>
                            <p>Home / Learning / Components / Breadcrumb</p>
                        </div>
                        <FiArrowRight aria-hidden="true" />
                        <div>
                            <span className={styles.comparisonLabel}>STEPPER</span>
                            <b>Shows task progress</b>
                            <p>Account details / Delivery / Payment</p>
                        </div>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.accessIcon}>
                        <FiLayers aria-hidden="true" />
                    </div>
                    <div className={styles.accessCopy}>
                        <p className={styles.eyebrow}>ACCESSIBILITY CHECK</p>
                        <h2>Name the navigation and identify the current page.</h2>
                        <p>
                            Place the trail inside a nav landmark with a useful label. Mark the
                            current item with aria-current="page". Separators are decorative, so
                            hide custom separator icons from assistive technology and avoid
                            announcing punctuation as part of every item.
                        </p>
                    </div>
                    <div className={styles.accessList}>
                        <span>
                            <FiCheck aria-hidden="true" /> Label the navigation
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Mark the current page
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Keep parent links descriptive
                        </span>
                    </div>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.practiceHeader}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your breadcrumb decisions.</h2>
                            <p>Try each question first, then expand it to compare your answer.</p>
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
                            <p className={styles.eyebrow}>CHALLENGE / BUILD A RESOURCE TRAIL</p>
                            <h2>Show the location of a Bootstrap card guide.</h2>
                            <p>
                                Create a breadcrumb for Home, Components, Cards, and Card layouts.
                                Link the parent pages, keep Card layouts as the current page, and
                                give the nav landmark a clear accessible label.
                            </p>
                        </div>
                        <span className={styles.challengeIcon}>
                            <FiMap aria-hidden="true" />
                        </span>
                    </div>
                    <div className={styles.challengeLayout}>
                        <div className={styles.challengePreview}>
                            <span className={styles.previewLabel}>CHALLENGE SOLUTION</span>
                            <nav aria-label="Card guide location" className={styles.demoBreadcrumb}>
                                <ol>
                                    <li>
                                        <span className={styles.parentLink}>Home</span>
                                    </li>
                                    <li>
                                        <span className={styles.parentLink}>Components</span>
                                    </li>
                                    <li>
                                        <span className={styles.parentLink}>Cards</span>
                                    </li>
                                    <li aria-current="page">Card layouts</li>
                                </ol>
                            </nav>
                            <h3>Card layouts</h3>
                            <p>This page shows the current location after its parent links.</p>
                        </div>
                        <CodeBlock label="Complete semantic trail">
                            {[
                                '<nav aria-label="Card guide location">',
                                '  <ol class="breadcrumb">',
                                '    <li class="breadcrumb-item"><a href="/">Home</a></li>',
                                '    <li class="breadcrumb-item">',
                                '      <a href="/components">Components</a>',
                                "    </li>",
                                '    <li class="breadcrumb-item"><a href="/components/cards">Cards</a></li>',
                                '    <li class="breadcrumb-item active" aria-current="page">',
                                "      Card layouts",
                                "    </li>",
                                "  </ol>",
                                "</nav>",
                            ].join("\n")}
                        </CodeBlock>
                    </div>
                    <p className={styles.challengeNote}>
                        <FiCheck aria-hidden="true" /> The trail is ordered from broad to specific,
                        and the last item identifies the current page.
                    </p>
                </section>

                <section className={styles.referenceSection}>
                    <div>
                        <p className={styles.eyebrow}>KEEP LEARNING</p>
                        <h2>Review Bootstrap and the WAI breadcrumb pattern.</h2>
                        <p>
                            Compare Bootstrap's markup and divider options with the accessibility
                            guidance for breadcrumb navigation landmarks and current-page state.
                        </p>
                    </div>
                    <div className={styles.referenceLinks}>
                        <a
                            href="https://getbootstrap.com/docs/5.3/components/breadcrumb/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Bootstrap breadcrumb docs <FiExternalLink aria-hidden="true" />
                        </a>
                        <a
                            href="https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            WAI breadcrumb pattern <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </section>

                <nav className={styles.pageNavigation} aria-label="Components topic navigation">
                    <NavLink to="/components/badge" className={styles.previousLink}>
                        <span>PREVIOUS TOPIC</span>
                        <b>
                            <FiArrowRight aria-hidden="true" /> Badge
                        </b>
                    </NavLink>
                    <NavLink to="/components/buttons" className={styles.nextLink}>
                        <span>NEXT TOPIC</span>
                        <b>
                            Buttons <FiArrowRight aria-hidden="true" />
                        </b>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default Breadcrumb;
