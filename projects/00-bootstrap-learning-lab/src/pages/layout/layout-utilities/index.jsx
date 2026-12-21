import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiEye,
    FiGrid,
    FiLayers,
    FiMove,
    FiSliders,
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

const displayExample = [
    '<div class="d-none d-md-block">',
    "  Visible from md and wider",
    "</div>",
    "",
    '<div class="d-block d-lg-flex">',
    "  Flex layout begins at lg",
    "</div>",
].join("\n");

const flexExample = [
    '<div class="d-flex flex-column flex-md-row',
    '            justify-content-between align-items-md-center gap-3">',
    "  <div>Profile details</div>",
    '  <button class="btn btn-primary">Follow</button>',
    "</div>",
].join("\n");

const spacingExample = [
    '<section class="p-3 p-md-4 mb-4">',
    '  <h2 class="mb-2">Section title</h2>',
    '  <p class="mb-0">Content with consistent spacing.</p>',
    "</section>",
    "",
    '<div class="d-flex gap-2">',
    '  <button class="btn btn-primary">Save</button>',
    '  <button class="btn btn-outline-secondary">Cancel</button>',
    "</div>",
].join("\n");

const sizingExample = [
    '<div class="w-100 mw-100">',
    "  Responsive width that stays inside its parent",
    "</div>",
    "",
    '<div class="min-vh-100 d-flex flex-column">',
    '  <main class="flex-grow-1">Page content</main>',
    "  <footer>Footer</footer>",
    "</div>",
].join("\n");

const positioningExample = [
    '<div class="position-relative">',
    '  <img class="img-fluid" src="cover.jpg" alt="Book cover">',
    '  <span class="position-absolute top-0 end-0 badge text-bg-success">',
    "    New",
    "  </span>",
    "</div>",
].join("\n");

const overflowExample = [
    '<div class="overflow-auto" style="max-height: 12rem;">',
    "  <p>Long content can scroll inside this region.</p>",
    "  <p>Keep the page itself from growing too tall.</p>",
    "</div>",
].join("\n");

const LayoutUtilities = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/layout">Layout</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Layout utilities</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiSliders aria-hidden="true" /> LAYOUT / 07
                    </p>
                    <h1>Compose useful layouts with small utility classes.</h1>
                    <p className={styles.heroText}>
                        Bootstrap utilities let you set display, flex behavior, spacing, size,
                        position, and overflow right where you need them. Combine a few carefully to
                        make common layouts responsive.
                    </p>
                    <div className={styles.heroActions}>
                        <a href="#utility-groups" className={styles.primaryAction}>
                            Explore utility groups <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/layout/utilities/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Official documentation <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div
                    className={styles.heroVisual}
                    aria-label="A layout assembled from display, spacing, flex and size utilities"
                >
                    <div className={styles.visualTop}>
                        <span>SMALL UTILITIES</span>
                        <span>COMPOSED LAYOUT</span>
                    </div>
                    <div className={styles.utilityStack}>
                        <div>
                            <FiEye aria-hidden="true" />
                            <b>d-flex</b>
                            <span>choose display</span>
                        </div>
                        <div>
                            <FiMove aria-hidden="true" />
                            <b>justify-content-between</b>
                            <span>place items</span>
                        </div>
                        <div>
                            <FiLayers aria-hidden="true" />
                            <b>gap-3 p-3</b>
                            <span>add breathing room</span>
                        </div>
                    </div>
                    <div className={styles.heroResult}>
                        <span>RESULT</span>
                        <div>
                            <b>Content</b>
                            <button type="button">Action</button>
                        </div>
                    </div>
                    <p>
                        <FiCheck aria-hidden="true" /> One layout, built from readable building
                        blocks.
                    </p>
                </div>
            </header>

            <section className={styles.introSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>WHAT IS A UTILITY?</p>
                    <h2>A focused class that applies one small style decision.</h2>
                </div>
                <div className={styles.introCopy}>
                    <p>
                        Instead of writing a new CSS rule for every small spacing or alignment
                        change, you can use a Bootstrap utility such as
                        <code> .d-flex</code>, <code>.gap-3</code>, or
                        <code> .text-center</code>.
                    </p>
                    <p>
                        Utilities are most useful when the class name makes the purpose clear. Use
                        them to compose standard layout patterns; use a component class when the
                        styling is repeated, complex, or specific to your design.
                    </p>
                </div>
                <div className={styles.utilityFormula}>
                    <span>
                        <b>Display</b>
                        <small>how it participates</small>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                    <span>
                        <b>Flex or grid</b>
                        <small>how items arrange</small>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                    <span>
                        <b>Spacing</b>
                        <small>how much room</small>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                    <span>
                        <b>Responsive</b>
                        <small>when layout changes</small>
                    </span>
                </div>
            </section>

            <section className={styles.groupsSection} id="utility-groups">
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>COMMON LAYOUT UTILITY GROUPS</p>
                        <h2>Start by finding the property you want to control.</h2>
                    </div>
                    <p>Combine related utilities to describe a layout change clearly.</p>
                </div>
                <div className={styles.groupGrid}>
                    <article>
                        <span>
                            <FiEye aria-hidden="true" />
                        </span>
                        <h3>Display</h3>
                        <p>Show or hide an element, or turn it into a flex or grid container.</p>
                        <code>d-flex | d-none | d-lg-block</code>
                    </article>
                    <article>
                        <span>
                            <FiMove aria-hidden="true" />
                        </span>
                        <h3>Flex</h3>
                        <p>Set direction, wrapping, alignment, distribution, and growth.</p>
                        <code>flex-column | align-items-center</code>
                    </article>
                    <article>
                        <span>
                            <FiLayers aria-hidden="true" />
                        </span>
                        <h3>Spacing</h3>
                        <p>Set margin, padding, or gaps with predictable scale values.</p>
                        <code>p-3 | mb-4 | gap-2</code>
                    </article>
                    <article>
                        <span>
                            <FiGrid aria-hidden="true" />
                        </span>
                        <h3>Sizing</h3>
                        <p>Control relative widths, heights, and maximum dimensions.</p>
                        <code>w-100 | h-auto | mw-100</code>
                    </article>
                    <article>
                        <span>
                            <FiSliders aria-hidden="true" />
                        </span>
                        <h3>Position</h3>
                        <p>Place badges, overlays, and sticky elements relative to a frame.</p>
                        <code>position-relative | top-0</code>
                    </article>
                    <article>
                        <span>
                            <FiArrowRight aria-hidden="true" />
                        </span>
                        <h3>Overflow</h3>
                        <p>Choose what happens when content extends beyond its box.</p>
                        <code>overflow-auto | overflow-hidden</code>
                    </article>
                </div>
            </section>

            <section className={styles.responsiveSection}>
                <div className={styles.responsiveCopy}>
                    <p className={styles.eyebrow}>RESPONSIVE CLASS NAMES</p>
                    <h2>Add the breakpoint before the value.</h2>
                    <p>
                        A base utility applies at every width. For a responsive variant, place the
                        breakpoint infix between the utility property and value. The rule starts at
                        that breakpoint and continues above it.
                    </p>
                    <div className={styles.prefixRecipe}>
                        <code>d-none</code>
                        <span>base</span>
                        <FiArrowRight aria-hidden="true" />
                        <code>d-md-block</code>
                        <span>from md onward</span>
                    </div>
                </div>
                <div className={styles.breakpointVisual}>
                    <div>
                        <span>xs</span>
                        <i className={styles.hiddenBar} />
                        <b>hidden</b>
                    </div>
                    <div>
                        <span>md</span>
                        <i className={styles.visibleBar} />
                        <b>visible</b>
                    </div>
                    <div>
                        <span>lg+</span>
                        <i className={styles.visibleBar} />
                        <b>visible</b>
                    </div>
                </div>
                <CodeBlock label="Hide on small screens, show from md">{displayExample}</CodeBlock>
            </section>

            <section className={styles.displaySection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>DISPLAY UTILITIES</p>
                        <h2>Choose how an element joins the layout.</h2>
                    </div>
                    <p>Responsive display classes are useful for small layout changes.</p>
                </div>
                <div className={styles.displayGrid}>
                    <div className={styles.displayCards}>
                        <article>
                            <code>d-block</code>
                            <span>takes its own line</span>
                            <i className={styles.blockDemo}>Block item</i>
                        </article>
                        <article>
                            <code>d-inline</code>
                            <span>flows with text</span>
                            <p>
                                Text <i className={styles.inlineDemo}>inline</i> continues
                            </p>
                        </article>
                        <article>
                            <code>d-flex</code>
                            <span>arranges direct children</span>
                            <div className={styles.flexDemo}>
                                <i />
                                <i />
                                <i />
                            </div>
                        </article>
                        <article>
                            <code>d-grid</code>
                            <span>creates grid tracks</span>
                            <div className={styles.gridDemo}>
                                <i />
                                <i />
                            </div>
                        </article>
                    </div>
                    <aside className={styles.displayTip}>
                        <FiCheck aria-hidden="true" />
                        <h3>Set display before using flex utilities</h3>
                        <p>
                            Classes such as <code>justify-content-between</code> need a flex
                            container. Add <code>d-flex</code> first, then set its alignment and
                            spacing.
                        </p>
                    </aside>
                </div>
            </section>

            <section className={styles.flexSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>FLEXBOX UTILITIES</p>
                    <h2>Arrange items without writing a custom flex rule.</h2>
                    <p>
                        Combine direction, alignment, wrapping, and gap utilities. The breakpoint
                        variants can switch a stacked mobile layout to a row.
                    </p>
                </div>
                <div className={styles.flexGrid}>
                    <CodeBlock label="Stack on mobile, align in a row from md">
                        {flexExample}
                    </CodeBlock>
                    <div className={styles.flexPreview}>
                        <span className={styles.previewLabel}>PROFILE HEADER</span>
                        <div>
                            <b>Profile details</b>
                            <button type="button">Follow</button>
                        </div>
                        <p>On a narrow screen, the action can wrap below the profile details.</p>
                    </div>
                </div>
                <div className={styles.flexTokens}>
                    <span>
                        <code>flex-column</code>
                        <small>stack vertically</small>
                    </span>
                    <span>
                        <code>flex-md-row</code>
                        <small>row from md</small>
                    </span>
                    <span>
                        <code>justify-content-between</code>
                        <small>spread across</small>
                    </span>
                    <span>
                        <code>align-items-center</code>
                        <small>align cross axis</small>
                    </span>
                    <span>
                        <code>gap-3</code>
                        <small>space between items</small>
                    </span>
                </div>
            </section>

            <section className={styles.spacingSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>MARGIN, PADDING, AND GAP</p>
                        <h2>Use the spacing scale to keep rhythm consistent.</h2>
                    </div>
                    <p>Responsive spacing variants let the layout breathe at wider sizes.</p>
                </div>
                <div className={styles.spacingGrid}>
                    <div className={styles.spacingVisual}>
                        <div className={styles.spacingBox}>
                            <span className={styles.paddingArea}>p-3 padding</span>
                            <div className={styles.contentBox}>content</div>
                        </div>
                        <span className={styles.marginLabel}>mb-4 below this box</span>
                        <div className={styles.gapBox}>
                            <i>item</i>
                            <i>item</i>
                            <i>item</i>
                        </div>
                        <span className={styles.gapLabel}>gap-2 between flex or grid items</span>
                    </div>
                    <CodeBlock label="Spacing utilities in a section and button group">
                        {spacingExample}
                    </CodeBlock>
                </div>
                <div className={styles.spacingNotation}>
                    <span>
                        <code>p</code>
                        <small>padding</small>
                    </span>
                    <span>
                        <code>m</code>
                        <small>margin</small>
                    </span>
                    <span>
                        <code>x</code>
                        <small>left and right</small>
                    </span>
                    <span>
                        <code>y</code>
                        <small>top and bottom</small>
                    </span>
                    <span>
                        <code>t | b | s | e</code>
                        <small>top, bottom, start, end</small>
                    </span>
                </div>
            </section>

            <section className={styles.sizingSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>SIZING AND VIEWPORT UTILITIES</p>
                        <h2>Set relative size while respecting the parent.</h2>
                    </div>
                    <p>Use a max-width guard when media or long content could overflow.</p>
                </div>
                <div className={styles.sizingGrid}>
                    <CodeBlock label="Common width, max-width, and viewport-height classes">
                        {sizingExample}
                    </CodeBlock>
                    <div className={styles.sizingDemo}>
                        <div className={styles.widthBars}>
                            <span>w-25</span>
                            <i className={styles.width25} />
                            <span>w-50</span>
                            <i className={styles.width50} />
                            <span>w-100</span>
                            <i className={styles.width100} />
                        </div>
                        <div className={styles.viewportCard}>
                            <span>min-vh-100</span>
                            <b>Page fills at least the viewport height</b>
                            <small>Content can still make it taller.</small>
                        </div>
                    </div>
                </div>
            </section>

            <section className={styles.positionSection}>
                <div className={styles.positionCopy}>
                    <p className={styles.eyebrow}>POSITION AND OVERFLOW</p>
                    <h2>Anchor a small badge to a larger content frame.</h2>
                    <p>
                        Give the parent <code>position-relative</code>, then place a child with{" "}
                        <code>position-absolute</code> and edge utilities. Position utilities are
                        not responsive by default. Use overflow utilities only when clipping or
                        scrolling is an intentional behavior.
                    </p>
                    <div className={styles.positionBadges}>
                        <span>position-relative</span>
                        <FiArrowRight aria-hidden="true" />
                        <span>position-absolute top-0 end-0</span>
                    </div>
                </div>
                <div className={styles.positionGrid}>
                    <CodeBlock label="Place a status badge on a card image">
                        {positioningExample}
                    </CodeBlock>
                    <CodeBlock label="Create a scrollable content region">
                        {overflowExample}
                    </CodeBlock>
                </div>
            </section>

            <section className={styles.patternSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>PUT THE UTILITIES TOGETHER</p>
                    <h2>A small responsive page shell.</h2>
                    <p>
                        Combine minimum height, flex direction, and flex growth to keep a footer at
                        the bottom when the page has little content.
                    </p>
                </div>
                <div className={styles.patternDemo}>
                    <div className={styles.pageShell}>
                        <header>Header</header>
                        <main>
                            <b>Main content grows</b>
                            <span>flex-grow-1</span>
                        </main>
                        <footer>Footer</footer>
                    </div>
                    <div className={styles.patternCopy}>
                        <span className={styles.previewLabel}>LAYOUT PLAN</span>
                        <p>
                            <code>min-vh-100</code> gives the shell at least the screen height.
                        </p>
                        <p>
                            <code>d-flex flex-column</code> stacks its children vertically.
                        </p>
                        <p>
                            <code>flex-grow-1</code> lets main content use leftover space.
                        </p>
                    </div>
                </div>
            </section>

            <section className={styles.practiceSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>PRACTICE AND CHECK YOURSELF</p>
                        <h2>Exercises with worked answers</h2>
                    </div>
                    <span className={styles.exerciseCount}>07 EXERCISES</span>
                </div>
                <div className={styles.exerciseList}>
                    <details>
                        <summary>
                            <span>01</span> Which classes hide an element below md and show it from
                            md?
                        </summary>
                        <p>
                            <b>Answer:</b> Use <code>d-none d-md-block</code>. The display is none
                            by default, then block at md and wider.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>02</span> Why does justify-content-between have no effect on a
                            plain div?
                        </summary>
                        <p>
                            <b>Answer:</b> The parent needs to be a flex container. Add{" "}
                            <code>d-flex</code> before using flex alignment utilities.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>03</span> What class adds padding on every side using spacing step
                            3?
                        </summary>
                        <p>
                            <b>Answer:</b> Use <code>p-3</code>. Add a breakpoint such as{" "}
                            <code>p-md-4</code> to change the padding from md onward.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>04</span> How do you add space between flex children without
                            margins on each child?
                        </summary>
                        <p>
                            <b>Answer:</b> Put a gap utility such as <code>gap-3</code> on the flex
                            parent.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>05</span> How do you anchor a badge to the top-right corner of a
                            card?
                        </summary>
                        <p>
                            <b>Answer:</b> Make the card frame <code>position-relative</code>. Give
                            the badge <code>position-absolute top-0 end-0</code>.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>06</span> Which utility lets a wide table scroll within its own
                            wrapper?
                        </summary>
                        <p>
                            <b>Answer:</b> Use <code>overflow-auto</code> on a wrapper with an
                            intentional size constraint. This keeps the scrolling local to that
                            region.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>07</span> What does visibility-hidden do differently from d-none?
                        </summary>
                        <p>
                            <b>Answer:</b> <code>visibility-hidden</code> hides the element visually
                            but keeps its layout space. <code>d-none</code> removes it from layout.
                        </p>
                    </details>
                </div>
            </section>

            <section className={styles.challengeSection}>
                <div className={styles.challengeHeader}>
                    <div>
                        <p className={styles.eyebrow}>MINI CHALLENGE</p>
                        <h2>Build a responsive action toolbar.</h2>
                        <p>
                            Stack the title and actions on a phone. From md, place them in one row
                            with space between and a small gap between the buttons.
                        </p>
                    </div>
                    <div className={styles.challengeIcon}>
                        <FiSliders aria-hidden="true" />
                    </div>
                </div>
                <CodeBlock label="One possible answer">
                    {[
                        '<div class="d-flex flex-column flex-md-row',
                        '            justify-content-between align-items-md-center gap-3">',
                        '  <h2 class="mb-0">Recent activity</h2>',
                        '  <div class="d-flex gap-2">',
                        '    <button class="btn btn-outline-secondary">Export</button>',
                        '    <button class="btn btn-primary">Add item</button>',
                        "  </div>",
                        "</div>",
                    ].join("\n")}
                </CodeBlock>
                <p className={styles.challengeNote}>
                    <FiCheck aria-hidden="true" /> The responsive direction changes at md, while
                    gap-3 preserves space in either layout.
                </p>
            </section>

            <section className={styles.referenceSection}>
                <div>
                    <p className={styles.eyebrow}>KEEP LEARNING</p>
                    <h2>Official Bootstrap references</h2>
                    <p>
                        Browse the utility groups used in this lesson for exact class names and
                        responsive variants.
                    </p>
                </div>
                <div className={styles.referenceLinks}>
                    <a
                        href="https://getbootstrap.com/docs/5.3/layout/utilities/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Layout utilities <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/utilities/flex/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Flex utilities <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/utilities/spacing/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Spacing utilities <FiExternalLink aria-hidden="true" />
                    </a>
                </div>
            </section>

            <nav className={styles.pageNavigation} aria-label="Lesson navigation">
                <NavLink to="/layout/css-grid" className={styles.previousLink}>
                    <span>PREVIOUS LESSON</span>
                    <b>
                        <FiArrowRight aria-hidden="true" /> CSS Grid
                    </b>
                </NavLink>
                <NavLink to="/content/reboot" className={styles.nextLink}>
                    <span>NEXT TOPIC</span>
                    <b>
                        Content and typography <FiArrowRight aria-hidden="true" />
                    </b>
                </NavLink>
            </nav>
        </div>
    </article>
);

export default LayoutUtilities;
