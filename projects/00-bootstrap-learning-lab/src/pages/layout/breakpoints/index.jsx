import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiGrid,
    FiMonitor,
    FiSmartphone,
    FiTablet,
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

const utilityExample = [
    '<div class="row g-3">',
    '  <div class="col-12 col-md-6 col-xl-4">First card</div>',
    '  <div class="col-12 col-md-6 col-xl-4">Second card</div>',
    '  <div class="col-12 col-md-6 col-xl-4">Third card</div>',
    "</div>",
    "",
    '<p class="d-none d-lg-block">',
    "  This note appears at the large breakpoint and wider.",
    "</p>",
].join("\n");

const mediaExample = [
    ".notice {",
    "  padding: 1rem;",
    "  font-size: 1rem;",
    "}",
    "",
    "@media (min-width: 48rem) {",
    "  .notice {",
    "    padding: 1.5rem;",
    "    font-size: 1.125rem;",
    "  }",
    "}",
].join("\n");

const sassExample = [
    ".catalog {",
    "  display: grid;",
    "  grid-template-columns: 1fr;",
    "",
    "  @include media-breakpoint-up(md) {",
    "    grid-template-columns: repeat(2, minmax(0, 1fr));",
    "  }",
    "",
    "  @include media-breakpoint-up(xl) {",
    "    grid-template-columns: repeat(3, minmax(0, 1fr));",
    "  }",
    "}",
].join("\n");

const customizeExample = [
    "$grid-breakpoints: (",
    "  xs: 0,",
    "  sm: 480px,",
    "  md: 768px,",
    "  lg: 1024px,",
    "  xl: 1280px,",
    "  xxl: 1440px",
    ");",
    "",
    '@import "bootstrap/scss/bootstrap";',
].join("\n");

const Breakpoints = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/layout">Layout</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Breakpoints</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiGrid aria-hidden="true" /> LAYOUT / 01
                    </p>
                    <h1>Choose the right moment for your layout to change.</h1>
                    <p className={styles.heroText}>
                        Breakpoints are viewport widths where a responsive design can adapt.
                        Bootstrap starts with small screens, then layers on changes as more space
                        becomes available.
                    </p>
                    <div className={styles.heroActions}>
                        <a href="#breakpoint-map" className={styles.primaryAction}>
                            Explore the breakpoint map <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/layout/breakpoints/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Official documentation <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div
                    className={styles.heroVisual}
                    aria-label="Responsive layout expanding across screen sizes"
                >
                    <div className={styles.visualHeader}>
                        <span>ONE LAYOUT</span>
                        <span>MORE ROOM</span>
                    </div>
                    <div className={styles.deviceRow}>
                        <div className={styles.deviceCard}>
                            <FiSmartphone aria-hidden="true" />
                            <span>Phone</span>
                            <b>1 column</b>
                        </div>
                        <FiArrowRight className={styles.deviceArrow} aria-hidden="true" />
                        <div className={styles.deviceCard}>
                            <FiTablet aria-hidden="true" />
                            <span>Tablet</span>
                            <b>2 columns</b>
                        </div>
                        <FiArrowRight className={styles.deviceArrow} aria-hidden="true" />
                        <div className={styles.deviceCard}>
                            <FiMonitor aria-hidden="true" />
                            <span>Desktop</span>
                            <b>3 columns</b>
                        </div>
                    </div>
                    <div className={styles.visualNote}>
                        <span className={styles.pulse} />A breakpoint is a design decision, not a
                        device label.
                    </div>
                </div>
            </header>

            <section className={styles.introSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>THE CORE IDEA</p>
                    <h2>Start with the narrow screen, then add room when the content needs it.</h2>
                </div>
                <div className={styles.introCopy}>
                    <p>
                        Bootstrap uses a mobile-first approach. A rule without a breakpoint applies
                        at every width. A rule such as <code>col-md-6</code> begins at the medium
                        width and continues at larger widths until another rule changes it.
                    </p>
                    <p>
                        Pick a breakpoint when your content starts to feel cramped or too spread
                        out. A phone, tablet, or laptop can have many viewport sizes, so build for
                        the layout rather than a particular device model.
                    </p>
                </div>
            </section>

            <section className={styles.breakpointSection} id="breakpoint-map">
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>BOOTSTRAP 5.3 DEFAULTS</p>
                        <h2>The six responsive tiers</h2>
                    </div>
                    <p>Each tier is a minimum width. The styles continue upward.</p>
                </div>
                <div className={styles.tierGrid}>
                    <article className={styles.tierCard}>
                        <span className={styles.tierIndex}>01</span>
                        <div className={styles.tierName}>
                            <b>xs</b>
                            <span>Extra small</span>
                        </div>
                        <strong>Less than 576px</strong>
                        <code>No infix</code>
                        <p>Base styles for the smallest viewports.</p>
                        <div className={styles.tierLine}>
                            <span className={styles.tierXs} />
                        </div>
                    </article>
                    <article className={styles.tierCard}>
                        <span className={styles.tierIndex}>02</span>
                        <div className={styles.tierName}>
                            <b>sm</b>
                            <span>Small</span>
                        </div>
                        <strong>576px and up</strong>
                        <code>sm-</code>
                        <p>Useful when a compact layout has more breathing room.</p>
                        <div className={styles.tierLine}>
                            <span className={styles.tierSm} />
                        </div>
                    </article>
                    <article className={styles.tierCard}>
                        <span className={styles.tierIndex}>03</span>
                        <div className={styles.tierName}>
                            <b>md</b>
                            <span>Medium</span>
                        </div>
                        <strong>768px and up</strong>
                        <code>md-</code>
                        <p>Common point for a two-column tablet layout.</p>
                        <div className={styles.tierLine}>
                            <span className={styles.tierMd} />
                        </div>
                    </article>
                    <article className={styles.tierCard}>
                        <span className={styles.tierIndex}>04</span>
                        <div className={styles.tierName}>
                            <b>lg</b>
                            <span>Large</span>
                        </div>
                        <strong>992px and up</strong>
                        <code>lg-</code>
                        <p>Often enough space for a sidebar and main content.</p>
                        <div className={styles.tierLine}>
                            <span className={styles.tierLg} />
                        </div>
                    </article>
                    <article className={styles.tierCard}>
                        <span className={styles.tierIndex}>05</span>
                        <div className={styles.tierName}>
                            <b>xl</b>
                            <span>Extra large</span>
                        </div>
                        <strong>1200px and up</strong>
                        <code>xl-</code>
                        <p>Gives wide dashboards and galleries more columns.</p>
                        <div className={styles.tierLine}>
                            <span className={styles.tierXl} />
                        </div>
                    </article>
                    <article className={styles.tierCard}>
                        <span className={styles.tierIndex}>06</span>
                        <div className={styles.tierName}>
                            <b>xxl</b>
                            <span>Extra extra large</span>
                        </div>
                        <strong>1400px and up</strong>
                        <code>xxl-</code>
                        <p>For very wide screens, when the design needs it.</p>
                        <div className={styles.tierLine}>
                            <span className={styles.tierXxl} />
                        </div>
                    </article>
                </div>
            </section>

            <section className={styles.patternSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>RESPONSIVE CLASS PATTERN</p>
                    <h2>Read a class from left to right.</h2>
                    <p>
                        The first class is the starting layout. Later classes replace it once their
                        minimum width is reached.
                    </p>
                </div>
                <div className={styles.patternDemo}>
                    <div className={styles.patternCode}>
                        <span className={styles.codeLabel}>GRID EXAMPLE</span>
                        <p>
                            <code>col-12</code>
                            <FiArrowRight aria-hidden="true" />
                            <code>col-md-6</code>
                            <FiArrowRight aria-hidden="true" />
                            <code>col-xl-4</code>
                        </p>
                        <div className={styles.patternSteps}>
                            <div>
                                <b>Default</b>
                                <span>Full width</span>
                            </div>
                            <div>
                                <b>At md</b>
                                <span>Half width</span>
                            </div>
                            <div>
                                <b>At xl</b>
                                <span>One third width</span>
                            </div>
                        </div>
                    </div>
                    <div className={styles.patternPreview}>
                        <div className={styles.previewLabel}>HOW THE GRID GROWS</div>
                        <div className={styles.previewLayout}>
                            <span>Content</span>
                            <span>Content</span>
                            <span>Content</span>
                        </div>
                        <p>
                            Every column stacks on a phone, becomes two columns at md, then three at
                            xl.
                        </p>
                    </div>
                </div>
                <CodeBlock label="Bootstrap grid and display utilities">{utilityExample}</CodeBlock>
            </section>

            <section className={styles.cssSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>WRITE A CUSTOM MEDIA QUERY</p>
                        <h2>Use the same mobile-first direction in your own CSS.</h2>
                    </div>
                    <p>Choose a width because the content needs a change.</p>
                </div>
                <div className={styles.cssGrid}>
                    <CodeBlock label="Plain CSS">{mediaExample}</CodeBlock>
                    <aside className={styles.tipCard}>
                        <FiCheck aria-hidden="true" />
                        <h3>What changes here?</h3>
                        <p>
                            The notice begins with comfortable phone spacing. At 768px (48rem), its
                            padding and text size increase. Below that width, the base rule still
                            works without a separate small-screen query.
                        </p>
                        <div className={styles.tipRule}>
                            <span>Base first</span>
                            <FiArrowRight aria-hidden="true" />
                            <span>Enhance later</span>
                        </div>
                    </aside>
                </div>
            </section>

            <section className={styles.sassSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>BOOTSTRAP SCSS HELPERS</p>
                    <h2>Use named tiers instead of repeating pixel values.</h2>
                    <p>
                        When you compile Bootstrap from Sass, its breakpoint mixins read the
                        configured breakpoint map for you.
                    </p>
                </div>
                <div className={styles.sassGrid}>
                    <CodeBlock label="media-breakpoint-up">{sassExample}</CodeBlock>
                    <div className={styles.mixinList}>
                        <article>
                            <b>up</b>
                            <span>At this tier and wider.</span>
                            <code>media-breakpoint-up(md)</code>
                        </article>
                        <article>
                            <b>down</b>
                            <span>Below the next tier.</span>
                            <code>media-breakpoint-down(lg)</code>
                        </article>
                        <article>
                            <b>only</b>
                            <span>Only inside one tier.</span>
                            <code>media-breakpoint-only(md)</code>
                        </article>
                        <article>
                            <b>between</b>
                            <span>From one tier up to another.</span>
                            <code>media-breakpoint-between(md, xl)</code>
                        </article>
                    </div>
                </div>
                <div className={styles.infoBanner}>
                    <FiGrid aria-hidden="true" />
                    <p>
                        <b>Remember:</b> Sass mixins work during Sass compilation. They are not CSS
                        classes you can put directly in HTML.
                    </p>
                </div>
            </section>

            <section className={styles.precisionSection}>
                <div>
                    <p className={styles.eyebrow}>A SMALL BUT USEFUL DETAIL</p>
                    <h2>Why does a max-width query sometimes end in .98px?</h2>
                    <p>
                        Bootstrap subtracts a tiny amount, such as 0.02px, for a maximum boundary.
                        That prevents adjacent ranges from overlapping when a browser reports
                        fractional viewport widths.
                    </p>
                </div>
                <div className={styles.rangeCard}>
                    <div>
                        <span>md down</span>
                        <b>up to 767.98px</b>
                    </div>
                    <div className={styles.rangeTrack}>
                        <span />
                    </div>
                    <div>
                        <span>md and up</span>
                        <b>from 768px</b>
                    </div>
                    <p>The next range begins at 768px, with no practical gap for users.</p>
                </div>
            </section>

            <section className={styles.customSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>CUSTOMIZE THE BREAKPOINTS</p>
                    <h2>Change the Sass map only when your design system needs it.</h2>
                    <p>
                        You can define different widths before importing Bootstrap Sass. Recompile
                        the stylesheet after changing the map.
                    </p>
                </div>
                <div className={styles.customGrid}>
                    <CodeBlock label="Example Sass configuration">{customizeExample}</CodeBlock>
                    <div className={styles.checkList}>
                        <h3>Before you customize</h3>
                        <p>
                            Keep every tier in a consistent order and update the whole design system
                            together.
                        </p>
                        <ul>
                            <li>
                                <FiCheck aria-hidden="true" /> Check component and container
                                behavior.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Rebuild responsive grid and utility
                                classes.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Test widths just below and above
                                every new value.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Keep pixel values in the breakpoint
                                map.
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className={styles.practiceSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>PRACTICE AND CHECK YOURSELF</p>
                        <h2>Exercises with worked answers</h2>
                    </div>
                    <span className={styles.exerciseCount}>06 EXERCISES</span>
                </div>
                <div className={styles.exerciseList}>
                    <details>
                        <summary>
                            <span>01</span> At what width does Bootstrap's md tier begin?
                        </summary>
                        <p>
                            <b>Answer:</b> 768px. A class such as <code>col-md-6</code> starts
                            applying at 768px and continues at wider tiers unless overridden.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>02</span> Write classes for one column on phones, two at md, and
                            four at xl.
                        </summary>
                        <p>
                            <b>Answer:</b> Use <code>col-12 col-md-6 col-xl-3</code>. Twelve of
                            twelve columns is full width, six is half, and three is one quarter.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>03</span> Make an element hidden by default and visible at lg and
                            wider.
                        </summary>
                        <p>
                            <b>Answer:</b> Use <code>d-none d-lg-block</code>. The first utility
                            hides it at all widths; the second switches it to block from 992px.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>04</span> Why should a breakpoint follow the content instead of a
                            device name?
                        </summary>
                        <p>
                            <b>Answer:</b> Devices have many viewport sizes and change over time.
                            Testing where the content wraps or feels cramped produces a layout that
                            works across devices.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>05</span> What is the difference between a base rule and a
                            min-width media query?
                        </summary>
                        <p>
                            <b>Answer:</b> The base rule applies at every width. A min-width rule
                            starts at its stated width and keeps applying above it, unless a later
                            rule overrides it.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>06</span> You change the Sass breakpoint map. What must you do
                            next?
                        </summary>
                        <p>
                            <b>Answer:</b> Recompile Bootstrap Sass and test the generated grid,
                            utilities, containers, and components around every changed boundary.
                        </p>
                    </details>
                </div>
            </section>

            <section className={styles.challengeSection}>
                <div className={styles.challengeTop}>
                    <div>
                        <p className={styles.eyebrow}>MINI CHALLENGE</p>
                        <h2>Build a responsive course-card row.</h2>
                        <p>
                            Create three cards that stack on a phone, show two per row on medium
                            screens, and show three per row on extra-large screens.
                        </p>
                    </div>
                    <span className={styles.challengeIcon}>
                        <FiGrid aria-hidden="true" />
                    </span>
                </div>
                <CodeBlock label="One possible answer">
                    {[
                        '<div class="container">',
                        '  <div class="row g-4">',
                        '    <article class="col-12 col-md-6 col-xl-4">',
                        '      <div class="card h-100">Course one</div>',
                        "    </article>",
                        '    <article class="col-12 col-md-6 col-xl-4">',
                        '      <div class="card h-100">Course two</div>',
                        "    </article>",
                        '    <article class="col-12 col-md-6 col-xl-4">',
                        '      <div class="card h-100">Course three</div>',
                        "    </article>",
                        "  </div>",
                        "</div>",
                    ].join("\n")}
                </CodeBlock>
                <p className={styles.challengeNote}>
                    <FiCheck aria-hidden="true" /> Each card uses the full row at first, half the
                    row at md, and one third at xl.
                </p>
            </section>

            <section className={styles.referencesSection}>
                <div>
                    <p className={styles.eyebrow}>KEEP LEARNING</p>
                    <h2>Read the official reference</h2>
                    <p>
                        Use the docs to check defaults and Sass options for your Bootstrap version.
                    </p>
                </div>
                <a
                    href="https://getbootstrap.com/docs/5.3/layout/breakpoints/"
                    target="_blank"
                    rel="noreferrer"
                >
                    Bootstrap breakpoints documentation <FiExternalLink aria-hidden="true" />
                </a>
            </section>

            <nav className={styles.pageNavigation} aria-label="Lesson navigation">
                <NavLink to="/layout" className={styles.previousLink}>
                    <span>LAYOUT OVERVIEW</span>
                    <b>
                        <FiArrowRight aria-hidden="true" /> All layout topics
                    </b>
                </NavLink>
                <NavLink to="/layout/containers" className={styles.nextLink}>
                    <span>NEXT LESSON</span>
                    <b>
                        Containers <FiArrowRight aria-hidden="true" />
                    </b>
                </NavLink>
            </nav>
        </div>
    </article>
);

export default Breakpoints;
