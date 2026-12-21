import {
    FiArrowDown,
    FiArrowRight,
    FiBox,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiLayers,
    FiMaximize2,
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

const containerTypes = [
    '<div class="container">Responsive max-width</div>',
    '<div class="container-fluid">Always full width</div>',
    '<div class="container-md">Fluid until md, then capped</div>',
].join("\n");

const combinedExample = [
    '<div class="container">',
    '  <div class="row g-4">',
    '    <div class="col-12 col-md-6">',
    '      <article class="card h-100">',
    '        <div class="card-body">First card</div>',
    "      </article>",
    "    </div>",
    '    <div class="col-12 col-md-6">',
    '      <article class="card h-100">',
    '        <div class="card-body">Second card</div>',
    "      </article>",
    "    </div>",
    "  </div>",
    "</div>",
].join("\n");

const customExample = [
    "$container-max-widths: (",
    "  sm: 560px,",
    "  md: 740px,",
    "  lg: 980px,",
    "  xl: 1160px,",
    "  xxl: 1360px",
    ");",
    "",
    '@import "bootstrap/scss/bootstrap";',
].join("\n");

const mixinExample = [
    ".reading-width {",
    "  @include make-container();",
    "  max-width: 48rem;",
    "}",
].join("\n");

const Containers = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/layout">Layout</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Containers</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiBox aria-hidden="true" /> LAYOUT / 02
                    </p>
                    <h1>Give your content a comfortable place to live.</h1>
                    <p className={styles.heroText}>
                        Bootstrap containers center content, add horizontal padding, and control how
                        wide a page can grow. Choose a responsive max-width, a full-width canvas, or
                        a fluid-to-fixed container.
                    </p>
                    <div className={styles.heroActions}>
                        <a href="#container-types" className={styles.primaryAction}>
                            Compare container types <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/layout/containers/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Official documentation <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div
                    className={styles.heroVisual}
                    aria-label="A centered content container inside a wide viewport"
                >
                    <div className={styles.visualTop}>
                        <span>VIEWPORT</span>
                        <FiMaximize2 aria-hidden="true" />
                    </div>
                    <div className={styles.viewport}>
                        <div className={styles.viewportLabel}>BROWSER WINDOW</div>
                        <div className={styles.containerShape}>
                            <div className={styles.containerLabel}>
                                <FiLayers aria-hidden="true" /> .container
                            </div>
                            <div className={styles.contentLines}>
                                <span />
                                <span />
                                <span />
                            </div>
                            <div className={styles.paddingGuides}>
                                <i />
                                <i />
                            </div>
                        </div>
                    </div>
                    <div className={styles.visualLegend}>
                        <span>
                            <i className={styles.legendCenter} /> centered
                        </span>
                        <span>
                            <i className={styles.legendPadding} /> side padding
                        </span>
                        <span>
                            <i className={styles.legendWidth} /> max-width
                        </span>
                    </div>
                </div>
            </header>

            <section className={styles.introSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>WHAT A CONTAINER DOES</p>
                    <h2>It sets the outer frame for your page content.</h2>
                </div>
                <div className={styles.introCopy}>
                    <p>
                        Think of a container as a centered box inside the browser window. It gives
                        content breathing room at the edges and stops long lines from stretching
                        across a very wide screen.
                    </p>
                    <p>
                        Bootstrap containers work with the grid. Put a <code>.row</code>
                        inside a container, then put columns inside that row. Most pages need one
                        outer container; avoid nesting containers unless a design truly needs a
                        separate content boundary.
                    </p>
                    <div className={styles.featurePills}>
                        <span>
                            <FiCheck aria-hidden="true" /> Center content
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Add side padding
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Limit line length
                        </span>
                    </div>
                </div>
            </section>

            <section className={styles.typesSection} id="container-types">
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>THREE WAYS TO FRAME A PAGE</p>
                        <h2>Choose the width behavior your layout needs.</h2>
                    </div>
                    <p>The class name describes when the container reaches its max-width.</p>
                </div>
                <div className={styles.typeGrid}>
                    <article className={styles.typeCard}>
                        <div className={styles.typeIcon}>
                            <FiLayers aria-hidden="true" />
                        </div>
                        <span className={styles.typeNumber}>01 / RESPONSIVE</span>
                        <h3>
                            <code>.container</code>
                        </h3>
                        <p>
                            Full width on the smallest screens. At each larger breakpoint, it gains
                            a max-width and remains centered.
                        </p>
                        <div className={styles.miniViewport}>
                            <span className={styles.miniFluid} />
                            <span className={styles.miniCapped} />
                            <span className={styles.miniCaption}>grows, then stops</span>
                        </div>
                        <b className={styles.typeRecommendation}>Good default for most pages</b>
                    </article>
                    <article className={styles.typeCard}>
                        <div className={styles.typeIcon}>
                            <FiMaximize2 aria-hidden="true" />
                        </div>
                        <span className={styles.typeNumber}>02 / FULL WIDTH</span>
                        <h3>
                            <code>.container-fluid</code>
                        </h3>
                        <p>
                            Always spans the available viewport width. It still has horizontal
                            padding so content does not touch the edges.
                        </p>
                        <div className={styles.miniViewport}>
                            <span className={styles.miniFull} />
                            <span className={styles.miniCaption}>fills every width</span>
                        </div>
                        <b className={styles.typeRecommendation}>Useful for dashboards and bands</b>
                    </article>
                    <article className={styles.typeCard}>
                        <div className={styles.typeIcon}>
                            <FiArrowRight aria-hidden="true" />
                        </div>
                        <span className={styles.typeNumber}>03 / RESPONSIVE START</span>
                        <h3>
                            <code>.container-md</code>
                        </h3>
                        <p>
                            Full width below md. At md, it follows the same max-width steps as the
                            regular container.
                        </p>
                        <div className={styles.miniViewport}>
                            <span className={styles.miniFluid} />
                            <span className={styles.miniStartsMd} />
                            <span className={styles.miniCaption}>caps from md upward</span>
                        </div>
                        <b className={styles.typeRecommendation}>
                            Useful when mobile needs the full canvas
                        </b>
                    </article>
                </div>
                <CodeBlock label="The three container choices">{containerTypes}</CodeBlock>
            </section>

            <section className={styles.widthSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>DEFAULT .CONTAINER MAX-WIDTHS</p>
                        <h2>Its maximum width changes as the viewport grows.</h2>
                    </div>
                    <p>Bootstrap 5.3 values shown below. Small screens stay fluid.</p>
                </div>
                <div className={styles.widthTableWrap}>
                    <table className={styles.widthTable}>
                        <thead>
                            <tr>
                                <th>Viewport tier</th>
                                <th>Starts at</th>
                                <th>Container max-width</th>
                                <th>What you see</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <th>Extra small</th>
                                <td>Below 576px</td>
                                <td>100%</td>
                                <td>Uses available width</td>
                            </tr>
                            <tr>
                                <th>Small</th>
                                <td>576px</td>
                                <td>540px</td>
                                <td>Centered with side space</td>
                            </tr>
                            <tr>
                                <th>Medium</th>
                                <td>768px</td>
                                <td>720px</td>
                                <td>Wider reading area</td>
                            </tr>
                            <tr>
                                <th>Large</th>
                                <td>992px</td>
                                <td>960px</td>
                                <td>More room for columns</td>
                            </tr>
                            <tr>
                                <th>Extra large</th>
                                <td>1200px</td>
                                <td>1140px</td>
                                <td>Wide desktop content</td>
                            </tr>
                            <tr>
                                <th>Extra extra large</th>
                                <td>1400px</td>
                                <td>1320px</td>
                                <td>Large screen maximum</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className={styles.tableNote}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        These are max-widths, not guaranteed content widths. A container can be
                        narrower when its parent or viewport is narrower.
                    </p>
                </div>
            </section>

            <section className={styles.responsiveSection}>
                <div className={styles.responsiveCopy}>
                    <p className={styles.eyebrow}>RESPONSIVE CONTAINERS</p>
                    <h2>Use a suffix to choose when the width stops being fluid.</h2>
                    <p>
                        A class such as <code>.container-lg</code> is 100% wide below the large
                        breakpoint. Starting at lg, it follows the regular container max-widths for
                        lg and wider tiers. The suffix does not mean “only at large”; it sets the
                        point where the capped behavior begins.
                    </p>
                    <div className={styles.suffixFlow}>
                        <span>fluid width</span>
                        <FiArrowRight aria-hidden="true" />
                        <b>lg begins</b>
                        <FiArrowRight aria-hidden="true" />
                        <span>capped widths</span>
                    </div>
                </div>
                <div className={styles.responsiveVisual}>
                    <div className={styles.deviceScale}>
                        <div>
                            <FiSmartphone aria-hidden="true" />
                            <span>Phone</span>
                            <b>100%</b>
                        </div>
                        <div>
                            <FiTablet aria-hidden="true" />
                            <span>Tablet</span>
                            <b>100%</b>
                        </div>
                        <div>
                            <FiMonitor aria-hidden="true" />
                            <span>Desktop</span>
                            <b>960px max</b>
                        </div>
                    </div>
                    <div className={styles.scaleTrack}>
                        <span />
                    </div>
                    <span className={styles.scaleCaption}>Example: .container-lg</span>
                </div>
            </section>

            <section className={styles.exampleSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>PUT THE PIECES TOGETHER</p>
                    <h2>Start with the container, then add the grid.</h2>
                    <p>
                        The container establishes the page width. The row and columns arrange
                        content inside that boundary.
                    </p>
                </div>
                <div className={styles.exampleGrid}>
                    <CodeBlock label="Container with a responsive two-column layout">
                        {combinedExample}
                    </CodeBlock>
                    <div className={styles.anatomyCard}>
                        <div className={styles.anatomyLabel}>LAYOUT ANATOMY</div>
                        <div className={styles.anatomyContainer}>
                            <div className={styles.anatomyPadding}>
                                <span>container padding</span>
                                <div className={styles.anatomyRow}>
                                    <div>
                                        <b>column</b>
                                        <span>card content</span>
                                    </div>
                                    <div>
                                        <b>column</b>
                                        <span>card content</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <p>
                            <FiCheck aria-hidden="true" /> The row and columns stay inside the
                            centered page frame.
                        </p>
                    </div>
                </div>
            </section>

            <section className={styles.spacingSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>PADDING AND EDGE SPACING</p>
                        <h2>Keep content away from the viewport edge.</h2>
                    </div>
                    <p>Containers include horizontal padding, including fluid containers.</p>
                </div>
                <div className={styles.spacingGrid}>
                    <div className={styles.edgeDemo}>
                        <div className={styles.edgeViewport}>
                            <span className={styles.edgeText}>Page content</span>
                            <i className={styles.edgePaddingLeft} />
                            <i className={styles.edgePaddingRight} />
                        </div>
                        <div className={styles.edgeLegend}>
                            <span>
                                <i /> horizontal padding
                            </span>
                            <span>viewport edge</span>
                        </div>
                    </div>
                    <div className={styles.spacingCopy}>
                        <h3>Do not add a second container by habit.</h3>
                        <p>
                            A common beginner mistake is wrapping a <code>.container</code>
                            inside another <code>.container</code>. That creates extra padding and
                            can make the content unexpectedly narrow. Use one page container, then
                            use rows, columns, and spacing utilities inside it.
                        </p>
                        <div className={styles.ruleCard}>
                            <FiCheck aria-hidden="true" />
                            <span>One page frame</span>
                            <FiArrowRight aria-hidden="true" />
                            <span>Rows and columns inside</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className={styles.customSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>SASS CUSTOMIZATION</p>
                    <h2>Adjust container widths when your design system needs different limits.</h2>
                    <p>
                        Bootstrap generates its container classes from the Sass
                        <code> $container-max-widths</code> map. Change it before importing
                        Bootstrap, then rebuild the CSS.
                    </p>
                </div>
                <div className={styles.customGrid}>
                    <CodeBlock label="Change the max-width map">{customExample}</CodeBlock>
                    <aside className={styles.customTip}>
                        <FiLayers aria-hidden="true" />
                        <h3>Keep the layout system consistent</h3>
                        <p>
                            When you adjust container widths, check the grid, page padding,
                            navigation, and long-form reading width together. Test each tier just
                            before and after its breakpoint.
                        </p>
                        <span>Define the map before the Bootstrap import.</span>
                    </aside>
                </div>
                <div className={styles.mixinPanel}>
                    <div>
                        <p className={styles.eyebrow}>MAKE A CUSTOM CONTAINER</p>
                        <h3>Use Bootstrap's Sass mixin for your own width.</h3>
                        <p>The mixin adds the basic width, padding, and centering behavior.</p>
                    </div>
                    <CodeBlock label="make-container mixin">{mixinExample}</CodeBlock>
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
                            <span>01</span> Which class keeps a container full width at every
                            viewport?
                        </summary>
                        <p>
                            <b>Answer:</b> <code>.container-fluid</code>. It spans the available
                            width at all Bootstrap breakpoints and still keeps horizontal padding.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>02</span> What is the default .container max-width at the xl tier?
                        </summary>
                        <p>
                            <b>Answer:</b> 1140px, starting at a 1200px viewport. The container is
                            centered and can be narrower if its parent is narrower.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>03</span> What does .container-md do below 768px?
                        </summary>
                        <p>
                            <b>Answer:</b> It remains 100% wide below md. At md it begins using the
                            responsive max-widths used by the regular container.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>04</span> Should you normally nest one .container inside another
                            .container?
                        </summary>
                        <p>
                            <b>Answer:</b> Usually no. Nested containers can add extra horizontal
                            padding and reduce the available content width. Use one outer page
                            container unless a separate frame is intentional.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>05</span> Which wrapper works for a full-bleed color band with
                            content inside?
                        </summary>
                        <p>
                            <b>Answer:</b> Put the band background on a full-width outer section,
                            then place a regular <code>.container</code> inside it to keep text
                            aligned with the rest of the page.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>06</span> You change $container-max-widths. What should you do
                            next?
                        </summary>
                        <p>
                            <b>Answer:</b> Recompile Bootstrap Sass, then test the container, grid,
                            navigation, and page spacing at every configured breakpoint.
                        </p>
                    </details>
                </div>
            </section>

            <section className={styles.challengeSection}>
                <div className={styles.challengeHeader}>
                    <div>
                        <p className={styles.eyebrow}>MINI CHALLENGE</p>
                        <h2>Build a readable article page frame.</h2>
                        <p>
                            Make a full-width background band, center the article content in a
                            regular container, and place a two-column grid inside it.
                        </p>
                    </div>
                    <div className={styles.challengeIcon}>
                        <FiBox aria-hidden="true" />
                    </div>
                </div>
                <CodeBlock label="One possible answer">
                    {[
                        '<section class="article-band bg-light py-5">',
                        '  <div class="container">',
                        '    <div class="row g-4">',
                        '      <main class="col-12 col-lg-8">',
                        "        <article>Article content</article>",
                        "      </main>",
                        '      <aside class="col-12 col-lg-4">',
                        "        Related links",
                        "      </aside>",
                        "    </div>",
                        "  </div>",
                        "</section>",
                    ].join("\n")}
                </CodeBlock>
                <p className={styles.challengeNote}>
                    <FiCheck aria-hidden="true" /> The outer section can span the screen while the
                    container keeps the article aligned and readable.
                </p>
            </section>

            <section className={styles.referenceSection}>
                <div>
                    <p className={styles.eyebrow}>KEEP LEARNING</p>
                    <h2>Official Bootstrap references</h2>
                    <p>
                        Confirm class behavior and Sass options against the Bootstrap version used
                        by your project.
                    </p>
                </div>
                <div className={styles.referenceLinks}>
                    <a
                        href="https://getbootstrap.com/docs/5.3/layout/containers/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Bootstrap containers <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/layout/grid/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Bootstrap grid system <FiExternalLink aria-hidden="true" />
                    </a>
                </div>
            </section>

            <nav className={styles.pageNavigation} aria-label="Lesson navigation">
                <NavLink to="/layout/breakpoints" className={styles.previousLink}>
                    <span>PREVIOUS LESSON</span>
                    <b>
                        <FiArrowRight aria-hidden="true" /> Breakpoints
                    </b>
                </NavLink>
                <NavLink to="/layout/grid-system" className={styles.nextLink}>
                    <span>NEXT LESSON</span>
                    <b>
                        Grid system <FiArrowRight aria-hidden="true" />
                    </b>
                </NavLink>
            </nav>
        </div>
    </article>
);

export default Containers;
