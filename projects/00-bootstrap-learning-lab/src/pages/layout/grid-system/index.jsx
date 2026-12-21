import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiGrid,
    FiLayers,
    FiMove,
    FiSmartphone,
    FiTablet,
    FiMonitor,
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

const equalColumnsExample = [
    '<div class="container">',
    '  <div class="row">',
    '    <div class="col">First</div>',
    '    <div class="col">Second</div>',
    '    <div class="col">Third</div>',
    "  </div>",
    "</div>",
].join("\n");

const responsiveExample = [
    '<div class="container">',
    '  <div class="row g-3">',
    '    <div class="col-12 col-md-6 col-xl-4">One</div>',
    '    <div class="col-12 col-md-6 col-xl-4">Two</div>',
    '    <div class="col-12 col-md-6 col-xl-4">Three</div>',
    "  </div>",
    "</div>",
].join("\n");

const rowColumnsExample = [
    '<div class="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-3">',
    '  <div class="col"><article class="card">One</article></div>',
    '  <div class="col"><article class="card">Two</article></div>',
    '  <div class="col"><article class="card">Three</article></div>',
    '  <div class="col"><article class="card">Four</article></div>',
    "</div>",
].join("\n");

const nestedExample = [
    '<div class="row">',
    '  <main class="col-8">',
    "    Main area",
    '    <div class="row g-2">',
    '      <div class="col-6">Nested half</div>',
    '      <div class="col-6">Nested half</div>',
    "    </div>",
    "  </main>",
    '  <aside class="col-4">Sidebar</aside>',
    "</div>",
].join("\n");

const sassExample = [
    "$grid-columns: 12;",
    "$grid-gutter-width: 1.5rem;",
    "$grid-row-columns: 6;",
    "",
    '@import "bootstrap/scss/bootstrap";',
].join("\n");

const GridSystem = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/layout">Layout</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Grid system</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiGrid aria-hidden="true" /> LAYOUT / 03
                    </p>
                    <h1>Arrange page content with a flexible 12-column grid.</h1>
                    <p className={styles.heroText}>
                        Bootstrap's grid is a responsive layout system built with flexbox. Combine
                        containers, rows, and columns to make content line up, wrap, and adapt at
                        each screen size.
                    </p>
                    <div className={styles.heroActions}>
                        <a href="#grid-anatomy" className={styles.primaryAction}>
                            Learn the grid structure <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/layout/grid/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Official documentation <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div
                    className={styles.heroVisual}
                    aria-label="Bootstrap twelve column grid preview"
                >
                    <div className={styles.visualHead}>
                        <span>12-COLUMN SYSTEM</span>
                        <span>FLEXBOX</span>
                    </div>
                    <div className={styles.gridVisual}>
                        {Array.from({ length: 12 }, (_, index) => (
                            <span key={index}>{index + 1}</span>
                        ))}
                    </div>
                    <div className={styles.visualLayouts}>
                        <div className={styles.layoutHalf}>
                            <span>6</span>
                            <span>6</span>
                        </div>
                        <div className={styles.layoutThird}>
                            <span>4</span>
                            <span>4</span>
                            <span>4</span>
                        </div>
                        <div className={styles.layoutWide}>
                            <span>8</span>
                            <span>4</span>
                        </div>
                    </div>
                    <p>
                        <FiMove aria-hidden="true" /> Add column spans until each row uses twelve
                        units.
                    </p>
                </div>
            </header>

            <section className={styles.introSection} id="grid-anatomy">
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>THE BASIC STRUCTURE</p>
                    <h2>Container, row, columns, then your content.</h2>
                </div>
                <div className={styles.introCopy}>
                    <p>
                        A <code>.container</code> centers the layout and adds side padding. A{" "}
                        <code>.row</code> groups columns and manages their gutters. A
                        <code> .col</code> or <code>.col-*</code> class chooses how much row width
                        an item uses.
                    </p>
                    <p>
                        Keep this parent-child order in mind: grid content belongs inside a column,
                        columns belong inside a row, and rows usually belong inside a container. The
                        grid is flexible, so columns wrap onto new lines when the available space is
                        used.
                    </p>
                </div>
                <div className={styles.anatomyFlow}>
                    <div>
                        <span>01</span>
                        <FiLayers aria-hidden="true" />
                        <b>Container</b>
                        <small>page frame</small>
                    </div>
                    <i />
                    <div>
                        <span>02</span>
                        <FiGrid aria-hidden="true" />
                        <b>Row</b>
                        <small>column group</small>
                    </div>
                    <i />
                    <div>
                        <span>03</span>
                        <FiMove aria-hidden="true" />
                        <b>Columns</b>
                        <small>content widths</small>
                    </div>
                    <i />
                    <div>
                        <span>04</span>
                        <FiCheck aria-hidden="true" />
                        <b>Content</b>
                        <small>cards, text, forms</small>
                    </div>
                </div>
            </section>

            <section className={styles.columnsSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>TWELVE UNITS PER ROW</p>
                        <h2>Column numbers describe a share of twelve.</h2>
                    </div>
                    <p>Add spans to make a full row. For example, 8 plus 4 fills twelve.</p>
                </div>
                <div className={styles.unitDemo}>
                    <div className={styles.unitBar}>
                        {Array.from({ length: 12 }, (_, index) => (
                            <span key={index}>{index + 1}</span>
                        ))}
                    </div>
                    <div className={styles.spanExamples}>
                        <div>
                            <b>col-6 + col-6</b>
                            <span>
                                <i />
                                <i />
                            </span>
                            <small>two equal halves</small>
                        </div>
                        <div>
                            <b>col-4 + col-4 + col-4</b>
                            <span>
                                <i />
                                <i />
                                <i />
                            </span>
                            <small>three equal thirds</small>
                        </div>
                        <div>
                            <b>col-8 + col-4</b>
                            <span className={styles.eightFour}>
                                <i />
                                <i />
                            </span>
                            <small>main area and sidebar</small>
                        </div>
                    </div>
                </div>
                <div className={styles.mathNote}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        A <code>.col-4</code> spans four of twelve units, which is one third of the
                        row. You can also use <code>.col-3</code> for one quarter or
                        <code> .col-9</code> for three quarters.
                    </p>
                </div>
            </section>

            <section className={styles.equalSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>AUTO-LAYOUT COLUMNS</p>
                    <h2>Use plain .col when equal widths are enough.</h2>
                    <p>
                        Columns without a number share the available row width evenly. Add or remove
                        siblings and Bootstrap distributes the space.
                    </p>
                </div>
                <div className={styles.equalGrid}>
                    <CodeBlock label="Three equal columns">{equalColumnsExample}</CodeBlock>
                    <div className={styles.equalPreview}>
                        <span className={styles.previewTag}>AUTO WIDTH</span>
                        <div className={styles.equalCells}>
                            <b>First</b>
                            <b>Second</b>
                            <b>Third</b>
                        </div>
                        <p>Each column receives an equal share because none has a fixed span.</p>
                    </div>
                </div>
            </section>

            <section className={styles.responsiveSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>RESPONSIVE COLUMN CLASSES</p>
                        <h2>Stack first, then introduce columns as space allows.</h2>
                    </div>
                    <p>Breakpoint classes apply from their tier upward.</p>
                </div>
                <div className={styles.responsiveGrid}>
                    <CodeBlock label="One column on phones, two at md, three at xl">
                        {responsiveExample}
                    </CodeBlock>
                    <div className={styles.responsivePreview}>
                        <div className={styles.previewDevices}>
                            <div>
                                <FiSmartphone aria-hidden="true" />
                                <b>Phone</b>
                                <span>one card per row</span>
                            </div>
                            <div>
                                <FiTablet aria-hidden="true" />
                                <b>Tablet</b>
                                <span>two cards per row</span>
                            </div>
                            <div>
                                <FiMonitor aria-hidden="true" />
                                <b>Desktop</b>
                                <span>three cards per row</span>
                            </div>
                        </div>
                        <div className={styles.previewCards}>
                            <i />
                            <i />
                            <i />
                        </div>
                        <p>
                            The base class works at the smallest width. Each later class changes the
                            span at a minimum breakpoint.
                        </p>
                    </div>
                </div>
                <div className={styles.classRecipe}>
                    <span>
                        <code>col-12</code>
                        <b>full width by default</b>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                    <span>
                        <code>col-md-6</code>
                        <b>half width at md</b>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                    <span>
                        <code>col-xl-4</code>
                        <b>one third at xl</b>
                    </span>
                </div>
            </section>

            <section className={styles.rowColsSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>ROW COLUMNS SHORTCUT</p>
                    <h2>Set the number of equal columns on the row.</h2>
                    <p>
                        Use <code>.row-cols-*</code> when a collection should have a predictable
                        number of equal-width items per row. The class goes on the row, not on each
                        column.
                    </p>
                </div>
                <div className={styles.rowColsGrid}>
                    <div className={styles.rowColsPreview}>
                        <span className={styles.previewTag}>1 / 2 / 4 COLUMNS</span>
                        <div className={styles.collectionGrid}>
                            <i>01</i>
                            <i>02</i>
                            <i>03</i>
                            <i>04</i>
                            <i>05</i>
                            <i>06</i>
                            <i>07</i>
                            <i>08</i>
                        </div>
                        <p>Items wrap as needed while each row follows its column count.</p>
                    </div>
                    <CodeBlock label="Responsive row-cols utilities">{rowColumnsExample}</CodeBlock>
                </div>
                <div className={styles.rowColsFootnote}>
                    <b>When to use it</b>
                    <span>Product cards</span>
                    <span>Image galleries</span>
                    <span>Feature lists</span>
                </div>
            </section>

            <section className={styles.gutterSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>GUTTERS CREATE THE GAPS</p>
                        <h2>Control spacing between columns with g classes.</h2>
                    </div>
                    <p>Gutters combine column padding with row spacing so content edges align.</p>
                </div>
                <div className={styles.gutterGrid}>
                    <div className={styles.gutterDemo}>
                        <div className={styles.gutterRow}>
                            <span>column</span>
                            <span>column</span>
                            <span>column</span>
                        </div>
                        <div className={styles.gutterLabels}>
                            <b>
                                <code>g-3</code> all sides
                            </b>
                            <b>
                                <code>gx-4</code> horizontal
                            </b>
                            <b>
                                <code>gy-2</code> vertical
                            </b>
                        </div>
                    </div>
                    <div className={styles.gutterNotes}>
                        <article>
                            <code>g-*</code>
                            <p>Sets horizontal and vertical gutter spacing.</p>
                        </article>
                        <article>
                            <code>gx-*</code>
                            <p>Changes only the horizontal gutter.</p>
                        </article>
                        <article>
                            <code>gy-*</code>
                            <p>Changes only the vertical gutter.</p>
                        </article>
                        <article>
                            <code>g-0</code>
                            <p>Removes gutter spacing when items should touch.</p>
                        </article>
                    </div>
                </div>
                <CodeBlock label="Add comfortable gaps to a row">
                    {[
                        '<div class="row g-4">',
                        '  <div class="col-12 col-md-6">First panel</div>',
                        '  <div class="col-12 col-md-6">Second panel</div>',
                        "</div>",
                    ].join("\n")}
                </CodeBlock>
            </section>

            <section className={styles.nestingSection}>
                <div className={styles.nestingCopy}>
                    <p className={styles.eyebrow}>NEST A GRID WHEN IT HELPS</p>
                    <h2>A column can contain another row.</h2>
                    <p>
                        For a nested layout, put a new row inside an existing column, then add its
                        child columns. The nested row gets its own twelve units. Avoid unnecessary
                        layers because they make markup harder to follow.
                    </p>
                    <div className={styles.nestingExample}>
                        <span>Parent grid</span>
                        <FiArrowDown aria-hidden="true" />
                        <b>Column</b>
                        <FiArrowDown aria-hidden="true" />
                        <span>Nested row</span>
                    </div>
                </div>
                <CodeBlock label="Nested columns inside a parent column">{nestedExample}</CodeBlock>
            </section>

            <section className={styles.optionsSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>SIZING AND ALIGNMENT OPTIONS</p>
                        <h2>Small utilities handle common layout variations.</h2>
                    </div>
                    <p>Use these when equal numeric spans are not the right fit.</p>
                </div>
                <div className={styles.optionGrid}>
                    <article>
                        <span>01</span>
                        <h3>Content-sized</h3>
                        <p>
                            <code>.col-auto</code> sizes a column to its content instead of filling
                            a set fraction.
                        </p>
                    </article>
                    <article>
                        <span>02</span>
                        <h3>Ordering</h3>
                        <p>
                            Use responsive <code>.order-*</code> classes to change visual order at a
                            breakpoint.
                        </p>
                    </article>
                    <article>
                        <span>03</span>
                        <h3>Offsets</h3>
                        <p>
                            Use <code>.offset-md-*</code> classes to leave grid space before a
                            column.
                        </p>
                    </article>
                    <article>
                        <span>04</span>
                        <h3>Vertical alignment</h3>
                        <p>
                            Use flex alignment utilities on a row or a column to align content on
                            the cross axis.
                        </p>
                    </article>
                </div>
                <CodeBlock label="A content-sized action beside a flexible field">
                    {[
                        '<div class="row g-2 align-items-center">',
                        '  <div class="col">',
                        '    <input class="form-control" aria-label="Search">',
                        "  </div>",
                        '  <div class="col-auto">',
                        '    <button class="btn btn-primary" type="button">Search</button>',
                        "  </div>",
                        "</div>",
                    ].join("\n")}
                </CodeBlock>
            </section>

            <section className={styles.sassSection}>
                <div className={styles.sassCopy}>
                    <p className={styles.eyebrow}>SASS GRID SETTINGS</p>
                    <h2>The ready-made classes come from variables and maps.</h2>
                    <p>
                        Bootstrap's source Sass uses variables for the number of grid columns, the
                        default gutter width, and the row-cols limit. Change these before importing
                        Bootstrap, then compile the stylesheet again to generate matching classes.
                    </p>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <code>$grid-columns</code>
                            <span>number of column units</span>
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <code>$grid-gutter-width</code>
                            <span>default gap between columns</span>
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            <code>$grid-row-columns</code>
                            <span>maximum generated row-cols choices</span>
                        </li>
                    </ul>
                </div>
                <CodeBlock label="Example Sass overrides">{sassExample}</CodeBlock>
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
                            <span>01</span> What are the three main parts of a Bootstrap grid?
                        </summary>
                        <p>
                            <b>Answer:</b> A container, a row, and one or more columns. Put your
                            actual content inside the columns.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>02</span> How many grid units are available in a row?
                        </summary>
                        <p>
                            <b>Answer:</b> Twelve. For example, two <code>.col-6</code> columns or
                            one <code>.col-8</code> plus one <code>.col-4</code> fill the row.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>03</span> Make three equal columns on every screen width.
                        </summary>
                        <p>
                            <b>Answer:</b> Use a row containing three <code>.col</code> children.
                            Bootstrap shares the row width evenly between them.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>04</span> Make cards stack on phones, then show two per row at md.
                        </summary>
                        <p>
                            <b>Answer:</b> Add <code>col-12 col-md-6</code> to each card wrapper.
                            Each fills the row by default and takes half from md upward.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>05</span> Which class sets four equal items per row starting at
                            lg?
                        </summary>
                        <p>
                            <b>Answer:</b> Put <code>row-cols-lg-4</code> on the row. Add a{" "}
                            <code>.col</code> wrapper around each item.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>06</span> Which gutter class changes only the vertical gap?
                        </summary>
                        <p>
                            <b>Answer:</b> Use <code>gy-*</code>, such as <code>gy-3</code>. Use{" "}
                            <code>gx-*</code> for horizontal spacing and <code>g-*</code> for both.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>07</span> Where does a nested row belong?
                        </summary>
                        <p>
                            <b>Answer:</b> Inside an existing column. Put the nested row's child
                            columns inside that row.
                        </p>
                    </details>
                </div>
            </section>

            <section className={styles.challengeSection}>
                <div className={styles.challengeHeader}>
                    <div>
                        <p className={styles.eyebrow}>MINI CHALLENGE</p>
                        <h2>Build a responsive dashboard summary row.</h2>
                        <p>
                            Show one statistic per row on phones, two per row at md, and four per
                            row at xl. Keep even spacing between cards.
                        </p>
                    </div>
                    <div className={styles.challengeIcon}>
                        <FiGrid aria-hidden="true" />
                    </div>
                </div>
                <CodeBlock label="One possible answer">
                    {[
                        '<div class="container">',
                        '  <div class="row row-cols-1 row-cols-md-2 row-cols-xl-4 g-3">',
                        '    <div class="col"><article class="card h-100">Revenue</article></div>',
                        '    <div class="col"><article class="card h-100">Orders</article></div>',
                        '    <div class="col"><article class="card h-100">Customers</article></div>',
                        '    <div class="col"><article class="card h-100">Refunds</article></div>',
                        "  </div>",
                        "</div>",
                    ].join("\n")}
                </CodeBlock>
                <p className={styles.challengeNote}>
                    <FiCheck aria-hidden="true" /> The responsive row-cols classes set the number of
                    equal columns while g-3 keeps the cards spaced.
                </p>
            </section>

            <section className={styles.referenceSection}>
                <div>
                    <p className={styles.eyebrow}>KEEP LEARNING</p>
                    <h2>Official Bootstrap references</h2>
                    <p>
                        Check the grid and gutter documentation for the version used in your
                        project.
                    </p>
                </div>
                <div className={styles.referenceLinks}>
                    <a
                        href="https://getbootstrap.com/docs/5.3/layout/grid/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Bootstrap grid system <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/layout/gutters/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Bootstrap gutters <FiExternalLink aria-hidden="true" />
                    </a>
                </div>
            </section>

            <nav className={styles.pageNavigation} aria-label="Lesson navigation">
                <NavLink to="/layout/containers" className={styles.previousLink}>
                    <span>PREVIOUS LESSON</span>
                    <b>
                        <FiArrowRight aria-hidden="true" /> Containers
                    </b>
                </NavLink>
                <NavLink to="/layout/columns" className={styles.nextLink}>
                    <span>NEXT LESSON</span>
                    <b>
                        Columns <FiArrowRight aria-hidden="true" />
                    </b>
                </NavLink>
            </nav>
        </div>
    </article>
);

export default GridSystem;
