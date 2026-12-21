import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiGrid,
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

const semanticExample = [
    '<table class="table">',
    "  <caption>Open support requests</caption>",
    "  <thead>",
    '    <tr><th scope="col">Ticket</th>',
    '        <th scope="col">Owner</th>',
    '        <th scope="col">Status</th></tr>',
    "  </thead>",
    "  <tbody>",
    '    <tr><th scope="row">#1042</th>',
    "        <td>Mina</td><td>In review</td></tr>",
    "  </tbody>",
    "</table>",
].join("\n");

const variantsExample = [
    '<table class="table table-striped table-hover">',
    "  ...",
    "</table>",
    "",
    '<table class="table table-bordered table-sm">',
    "  ...",
    "</table>",
    "",
    '<table class="table table-dark table-striped">',
    "  ...",
    "</table>",
].join("\n");

const responsiveExample = [
    '<div class="table-responsive">',
    '  <table class="table table-striped">',
    "    <thead>...</thead>",
    "    <tbody>...</tbody>",
    "  </table>",
    "</div>",
].join("\n");

const Tables = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/content">Content</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Tables</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiGrid aria-hidden="true" /> CONTENT / 04
                    </p>
                    <h1>Turn rows of data into a table people can read.</h1>
                    <p className={styles.heroText}>
                        Bootstrap table classes add useful spacing, borders, stripes, hover states,
                        and responsive wrappers. Start with accessible table structure, then pick
                        only the styles your data needs.
                    </p>
                    <div className={styles.heroActions}>
                        <a href="#table-basics" className={styles.primaryAction}>
                            Explore table patterns <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/content/tables/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Official documentation <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div
                    className={styles.heroVisual}
                    aria-label="A small table with clear column headings and row labels"
                >
                    <div className={styles.visualTop}>
                        <span>DATA TABLE</span>
                        <span>3 ROWS</span>
                    </div>
                    <div className={styles.miniTable}>
                        <div className={styles.miniHead}>
                            <span>TICKET</span>
                            <span>OWNER</span>
                            <span>STATUS</span>
                        </div>
                        <div>
                            <b>#1042</b>
                            <span>Mina</span>
                            <i>Review</i>
                        </div>
                        <div>
                            <b>#1043</b>
                            <span>Arun</span>
                            <i className={styles.complete}>Ready</i>
                        </div>
                        <div>
                            <b>#1044</b>
                            <span>Lee</span>
                            <i className={styles.pending}>New</i>
                        </div>
                    </div>
                    <p>
                        <FiCheck aria-hidden="true" /> Meaningful rows. Clear headers. Scannable
                        data.
                    </p>
                </div>
            </header>

            <section className={styles.introSection} id="table-basics">
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>WHEN TO USE A TABLE</p>
                    <h2>Use a table when the relationships between rows and columns matter.</h2>
                </div>
                <div className={styles.introCopy}>
                    <p>
                        Tables are for tabular data: records with shared fields such as owner, date,
                        and status. They let readers compare values across a row or down a column.
                        For a page layout, use grid or flexbox instead of a table.
                    </p>
                    <p>
                        Bootstrap keeps table styling opt-in. Add <code>.table</code> to the
                        semantic <code>&lt;table&gt;</code> element, then add modifier classes for
                        the visual treatment you need.
                    </p>
                </div>
                <div className={styles.tableParts}>
                    <span>
                        <b>thead</b>
                        <small>column headings</small>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                    <span>
                        <b>tbody</b>
                        <small>data records</small>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                    <span>
                        <b>tfoot</b>
                        <small>optional summary</small>
                    </span>
                </div>
            </section>

            <section className={styles.semanticSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>SEMANTIC TABLE STRUCTURE</p>
                        <h2>Label each header so its relationship is clear.</h2>
                    </div>
                    <p>
                        A caption names the table. Column headers label fields, and row headers
                        identify each record.
                    </p>
                </div>
                <div className={styles.semanticGrid}>
                    <CodeBlock label="Caption, column headings, and row heading">
                        {semanticExample}
                    </CodeBlock>
                    <div className={styles.semanticNotes}>
                        <article>
                            <b>&lt;caption&gt;</b>
                            <p>Give the table a short title or description.</p>
                        </article>
                        <article>
                            <b>&lt;thead&gt;</b>
                            <p>Group the heading row or rows.</p>
                        </article>
                        <article>
                            <b>scope="col"</b>
                            <p>Connect a header cell to the cells beneath it.</p>
                        </article>
                        <article>
                            <b>scope="row"</b>
                            <p>Connect a row heading to the cells beside it.</p>
                        </article>
                    </div>
                </div>
                <div className={styles.tipRow}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        Keep table markup in reading order. Avoid using a table only because it is a
                        convenient way to align unrelated page content.
                    </p>
                </div>
            </section>

            <section className={styles.baseTableSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>THE BASE TABLE CLASS</p>
                        <h2>Start with .table, then add one visual change at a time.</h2>
                    </div>
                    <p>
                        Base table styling adds cell spacing and borders that make data easier to
                        scan.
                    </p>
                </div>
                <div className={styles.baseTableGrid}>
                    <div className={styles.tableDemo}>
                        <span className={styles.previewLabel}>SIMPLE PROJECT TRACKER</span>
                        <div className={styles.tableViewport}>
                            <table className="table table-striped table-hover align-middle">
                                <caption>Three tasks in the current project</caption>
                                <thead>
                                    <tr>
                                        <th scope="col">Task</th>
                                        <th scope="col">Owner</th>
                                        <th scope="col">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <th scope="row">Review layout</th>
                                        <td>Riya</td>
                                        <td>
                                            <span className={styles.statusReview}>Review</span>
                                        </td>
                                    </tr>
                                    <tr>
                                        <th scope="row">Update content</th>
                                        <td>Leo</td>
                                        <td>
                                            <span className={styles.statusReady}>Ready</span>
                                        </td>
                                    </tr>
                                    <tr>
                                        <th scope="row">Test mobile view</th>
                                        <td>Sam</td>
                                        <td>
                                            <span className={styles.statusNew}>In progress</span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <CodeBlock label="Add the base table class">
                        {[
                            '<table class="table">',
                            "  <thead>...</thead>",
                            "  <tbody>...</tbody>",
                            "</table>",
                        ].join("\n")}
                    </CodeBlock>
                </div>
            </section>

            <section className={styles.variantsSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>STRIPES, HOVER, BORDERS, AND SIZE</p>
                        <h2>Choose modifiers to help the reader, not just to decorate.</h2>
                    </div>
                    <p>
                        Each modifier is optional. Test contrast and focus on the data, especially
                        for tables with many rows.
                    </p>
                </div>
                <div className={styles.variantGrid}>
                    <div className={styles.variantCards}>
                        <article>
                            <span className={styles.swatchStripe} />
                            <b>Striped rows</b>
                            <code>table-striped</code>
                            <p>Alternating row tones can help readers track across a wide row.</p>
                        </article>
                        <article>
                            <span className={styles.swatchHover} />
                            <b>Hoverable rows</b>
                            <code>table-hover</code>
                            <p>
                                Highlights the row under a pointer. It is a visual cue, not a
                                substitute for keyboard support.
                            </p>
                        </article>
                        <article>
                            <span className={styles.swatchBorder} />
                            <b>Cell borders</b>
                            <code>table-bordered</code>
                            <p>
                                Use borders when the data needs stronger row and column separation.
                            </p>
                        </article>
                        <article>
                            <span className={styles.swatchCompact} />
                            <b>Compact spacing</b>
                            <code>table-sm</code>
                            <p>
                                Reduces cell padding for dense data. Keep enough room for
                                comfortable reading.
                            </p>
                        </article>
                    </div>
                    <CodeBlock label="Combine a few table modifiers">{variantsExample}</CodeBlock>
                </div>
                <div className={styles.accentNote}>
                    <FiSliders aria-hidden="true" />
                    <p>
                        Context classes such as <code>.table-success</code> can tint a table, row,
                        or cell. Do not use color alone to communicate status; include readable
                        status text too.
                    </p>
                </div>
            </section>

            <section className={styles.responsiveSection}>
                <div className={styles.responsiveCopy}>
                    <p className={styles.eyebrow}>RESPONSIVE TABLES</p>
                    <h2>Keep all columns and let a wrapper scroll sideways.</h2>
                    <p>
                        A wide table can keep its columns readable on a narrow screen by scrolling
                        inside a responsive wrapper. The page itself stays at the viewport width
                        while the table remains available.
                    </p>
                    <div className={styles.scrollCallout}>
                        <FiMove aria-hidden="true" />
                        <span>Swipe horizontally inside the table wrapper.</span>
                    </div>
                </div>
                <div className={styles.responsiveDemo}>
                    <span className={styles.previewLabel}>SCROLLABLE DATA REGION</span>
                    <div
                        className={styles.scrollWindow}
                        tabIndex="0"
                        aria-label="Scrollable sample table"
                    >
                        <table>
                            <thead>
                                <tr>
                                    <th>Order</th>
                                    <th>Customer</th>
                                    <th>Placed</th>
                                    <th>Payment</th>
                                    <th>Delivery</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <th scope="row">#5082</th>
                                    <td>Amara</td>
                                    <td>Today</td>
                                    <td>Paid</td>
                                    <td>Preparing</td>
                                </tr>
                                <tr>
                                    <th scope="row">#5083</th>
                                    <td>Dev</td>
                                    <td>Yesterday</td>
                                    <td>Paid</td>
                                    <td>Shipped</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <span className={styles.scrollHint}>
                        The container scrolls horizontally when needed{" "}
                        <FiArrowRight aria-hidden="true" />
                    </span>
                </div>
                <div className={styles.responsiveCode}>
                    <CodeBlock label="Wrap a wide table">{responsiveExample}</CodeBlock>
                </div>
                <div className={styles.breakpointNote}>
                    <b>Breakpoint-specific option</b>
                    <p>
                        Use <code>.table-responsive-md</code> to enable horizontal scrolling below
                        the md breakpoint and show the table normally at md and wider.
                    </p>
                </div>
            </section>

            <section className={styles.alignmentSection}>
                <div className={styles.alignmentCopy}>
                    <p className={styles.eyebrow}>ALIGNMENT AND TABLE GROUPS</p>
                    <h2>Align mixed-height cells and separate table sections.</h2>
                    <p>
                        Use vertical alignment utilities when a row includes a taller cell. A
                        divider on a table group can visually separate a new set of records.
                    </p>
                </div>
                <div className={styles.alignmentDemo}>
                    <span className={styles.previewLabel}>ALIGN-MIDDLE</span>
                    <div>
                        <span className={styles.avatar}>JM</span>
                        <b>Jordan Miles</b>
                        <small>Product designer</small>
                        <button type="button">View profile</button>
                    </div>
                    <p>The row stays balanced when one cell has additional information.</p>
                </div>
                <CodeBlock label="Align cells and add a group divider">
                    {[
                        '<table class="table align-middle">',
                        "  <thead>...</thead>",
                        '  <tbody class="table-group-divider">',
                        '    <tr><th scope="row">April</th>...</tr>',
                        "  </tbody>",
                        "</table>",
                    ].join("\n")}
                </CodeBlock>
            </section>

            <section className={styles.roundedSection}>
                <div className={styles.roundedCopy}>
                    <p className={styles.eyebrow}>ROUNDED TABLE CONTAINERS</p>
                    <h2>Clip table cell backgrounds inside rounded corners.</h2>
                    <p>
                        Cell backgrounds are opaque. Put the table inside a rounded wrapper with{" "}
                        <code>.overflow-auto</code> so it clips to the wrapper's corners and can
                        scroll if necessary.
                    </p>
                    <CodeBlock label="Rounded wrapper with a scroll fallback">
                        {[
                            '<div class="border rounded-3 overflow-auto">',
                            '  <table class="table table-striped mb-0">',
                            "    ...",
                            "  </table>",
                            "</div>",
                        ].join("\n")}
                    </CodeBlock>
                </div>
                <div className={styles.roundedVisual}>
                    <span className={styles.previewLabel}>CLIPPED TABLE SURFACE</span>
                    <div className={styles.roundedTable}>
                        <div>
                            <b>ITEM</b>
                            <b>QUANTITY</b>
                            <b>TOTAL</b>
                        </div>
                        <div>
                            <span>Notebook</span>
                            <span>2</span>
                            <strong>$12</strong>
                        </div>
                        <div>
                            <span>Pen set</span>
                            <span>1</span>
                            <strong>$8</strong>
                        </div>
                        <div>
                            <span>Subtotal</span>
                            <span />
                            <strong>$20</strong>
                        </div>
                    </div>
                </div>
            </section>

            <section className={styles.practiceSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>PRACTICE AND CHECK YOURSELF</p>
                        <h2>Exercises with worked answers</h2>
                    </div>
                    <span className={styles.exerciseCount}>08 EXERCISES</span>
                </div>
                <div className={styles.exerciseList}>
                    <details>
                        <summary>
                            <span>01</span> Which Bootstrap class turns on the base table styles?
                        </summary>
                        <p>
                            <b>Answer:</b> Add <code>.table</code> to the semantic{" "}
                            <code>&lt;table&gt;</code> element. Table styling is opt-in.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>02</span> What should a table caption tell the reader?
                        </summary>
                        <p>
                            <b>Answer:</b> It should give a concise title or explanation of the
                            table's purpose, such as "Open support requests".
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>03</span> What does scope="col" communicate?
                        </summary>
                        <p>
                            <b>Answer:</b> It marks a header cell as the label for its column. Use{" "}
                            <code>scope="row"</code> for a row header.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>04</span> Which classes add alternating rows and a pointer hover
                            style?
                        </summary>
                        <p>
                            <b>Answer:</b> Combine <code>.table-striped</code> and{" "}
                            <code>.table-hover</code> on the table.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>05</span> How can a wide table fit a small screen without removing
                            columns?
                        </summary>
                        <p>
                            <b>Answer:</b> Wrap it in <code>.table-responsive</code>. The wrapper
                            scrolls horizontally when the table is wider than its viewport.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>06</span> Is a hover highlight enough to show which row is
                            selected?
                        </summary>
                        <p>
                            <b>Answer:</b> No. Hover only helps pointer users and indicates the
                            current pointer position. Provide clear text or another persistent state
                            for selection.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>07</span> What does .table-sm change?
                        </summary>
                        <p>
                            <b>Answer:</b> It reduces padding inside the table cells. Check that the
                            compact version remains legible and comfortable to scan.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>08</span> Why should status color also have text?
                        </summary>
                        <p>
                            <b>Answer:</b> Color alone may not be distinguishable or announced by
                            assistive technology. Include a visible label such as "Ready" or
                            "Delayed".
                        </p>
                    </details>
                </div>
            </section>

            <section className={styles.challengeSection}>
                <div className={styles.challengeHeader}>
                    <div>
                        <p className={styles.eyebrow}>MINI CHALLENGE</p>
                        <h2>Build an accessible order summary.</h2>
                        <p>
                            Add a caption, column headers, row headers, readable status text, and a
                            responsive wrapper for narrow viewports.
                        </p>
                    </div>
                    <div className={styles.challengeIcon}>
                        <FiGrid aria-hidden="true" />
                    </div>
                </div>
                <CodeBlock label="One possible answer">
                    {[
                        '<div class="table-responsive">',
                        '  <table class="table table-striped table-hover align-middle">',
                        "    <caption>Recent orders</caption>",
                        '    <thead><tr><th scope="col">Order</th>',
                        '      <th scope="col">Customer</th><th scope="col">Status</th></tr></thead>',
                        "    <tbody>",
                        '      <tr><th scope="row">#5082</th><td>Amara</td><td>Preparing</td></tr>',
                        '      <tr><th scope="row">#5083</th><td>Dev</td><td>Shipped</td></tr>',
                        "    </tbody>",
                        "  </table>",
                        "</div>",
                    ].join("\n")}
                </CodeBlock>
                <p className={styles.challengeNote}>
                    <FiCheck aria-hidden="true" /> Each row and column has a clear label, and small
                    screens can reach every column.
                </p>
            </section>

            <section className={styles.referenceSection}>
                <div>
                    <p className={styles.eyebrow}>KEEP LEARNING</p>
                    <h2>Official table references</h2>
                    <p>Review Bootstrap's table modifiers and responsive wrapper options.</p>
                </div>
                <div className={styles.referenceLinks}>
                    <a
                        href="https://getbootstrap.com/docs/5.3/content/tables/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Bootstrap tables <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/utilities/overflow/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Overflow utilities <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/utilities/vertical-align/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Vertical alignment <FiExternalLink aria-hidden="true" />
                    </a>
                </div>
            </section>

            <nav className={styles.pageNavigation} aria-label="Lesson navigation">
                <NavLink to="/content/images" className={styles.previousLink}>
                    <span>PREVIOUS TOPIC</span>
                    <b>
                        <FiArrowRight aria-hidden="true" /> Images
                    </b>
                </NavLink>
                <NavLink to="/content/figures" className={styles.nextLink}>
                    <span>NEXT TOPIC</span>
                    <b>
                        Figures <FiArrowRight aria-hidden="true" />
                    </b>
                </NavLink>
            </nav>
        </div>
    </article>
);

export default Tables;
