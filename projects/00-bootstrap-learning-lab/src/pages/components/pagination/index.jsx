import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiInfo,
    FiLayers,
    FiMoreHorizontal,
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
    '<nav aria-label="Page navigation">',
    '  <ul class="pagination">',
    '    <li class="page-item">',
    '      <a class="page-link" href="?page=1">Previous</a>',
    "    </li>",
    '    <li class="page-item"><a class="page-link" href="?page=1">1</a></li>',
    '    <li class="page-item active" aria-current="page">',
    '      <a class="page-link" href="?page=2">2</a>',
    "    </li>",
    '    <li class="page-item"><a class="page-link" href="?page=3">3</a></li>',
    '    <li class="page-item">',
    '      <a class="page-link" href="?page=3">Next</a>',
    "    </li>",
    "  </ul>",
    "</nav>",
].join("\n");

const appearanceCode = [
    '<ul class="pagination pagination-lg">...</ul>',
    '<ul class="pagination pagination-sm">...</ul>',
    '<ul class="pagination justify-content-center">...</ul>',
    '<ul class="pagination justify-content-end">...</ul>',
    '<li class="page-item disabled" aria-disabled="true">',
    '  <span class="page-link">Previous</span>',
    "</li>",
].join("\n");

const reactExample = [
    "const [page, setPage] = useState(1);",
    "const pageCount = Math.ceil(items.length / pageSize);",
    "",
    '<nav aria-label="Search results pages">',
    '  <ul className="pagination">',
    '    <li className={`page-item ${page === 1 ? "disabled" : ""}`}>',
    '      <button className="page-link" disabled={page === 1}',
    "        onClick={() => setPage((value) => value - 1)}>",
    "        Previous",
    "      </button>",
    "    </li>",
    '    <li className="page-item active" aria-current="page">',
    '      <button className="page-link">{page}</button>',
    "    </li>",
    '    <li className={`page-item ${page === pageCount ? "disabled" : ""}`}>',
    '      <button className="page-link" disabled={page === pageCount}',
    "        onClick={() => setPage((value) => value + 1)}>",
    "        Next",
    "      </button>",
    "    </li>",
    "  </ul>",
    "</nav>",
].join("\n");

const exercises = [
    {
        question: "What is pagination for?",
        answer: "Pagination splits a long collection into smaller, ordered pages. It helps people move through results and can reduce how much data the interface renders at one time.",
    },
    {
        question: "Which element provides the page controls list?",
        answer: 'Bootstrap uses a ul with the pagination class. Wrap it in a nav landmark and give the nav an accessible label such as aria-label="Search results pages".',
    },
    {
        question: "How do you mark the current page?",
        answer: 'Add active to the current page-item and aria-current="page" to the current link or button. The current state should be visible and programmatically announced.',
    },
    {
        question: "How should unavailable Previous and Next controls work?",
        answer: "At the first or last page, disable the corresponding control. Use a disabled button for an action, or a non-interactive span with aria-disabled on its list item. Do not leave a dead link that still navigates.",
    },
    {
        question: "When should a page control be a button instead of a link?",
        answer: "Use a link when changing pages navigates to a real URL, such as a server-rendered results page. Use a button when the current client-side app changes its data in place.",
    },
    {
        question: "What does pagination-lg change?",
        answer: "It increases the pagination control size. Bootstrap also provides pagination-sm for a smaller control. Choose based on touch comfort and the density of the surrounding interface.",
    },
    {
        question: "How do you center the controls?",
        answer: "Use justify-content-center on the pagination list. Use justify-content-end to align it to the end. The list is flex-based, so Bootstrap's flex utilities can control alignment.",
    },
    {
        question: "Why use an ellipsis in a long page list?",
        answer: "An ellipsis communicates that some page numbers are omitted. It should not look or behave like a link unless it opens a deliberate page-jump interaction. Always keep the current page and useful nearby destinations visible.",
    },
];

const PaginationPage = () => {
    const [currentPage, setCurrentPage] = useState(2);
    const [size, setSize] = useState("default");
    const pageCount = 7;
    const pageItems = [1, 2, 3, "ellipsis", 7];

    const goTo = (page) => setCurrentPage(Math.min(pageCount, Math.max(1, page)));

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/components">Components</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Pagination</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> COMPONENTS / PAGINATION
                        </p>
                        <h1>Make large collections easier to move through.</h1>
                        <p className={styles.heroText}>
                            Pagination divides a long set of results into smaller pages. Learn
                            Bootstrap's pagination structure, current and disabled states, sizing
                            and alignment, plus how to connect page controls to real React data.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#pagination-preview">
                                Try the paginator <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/components/pagination/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Illustration of results separated into pages"
                    >
                        <div className={styles.heroLabel}>RESULTS / 7 PAGES</div>
                        <div className={styles.heroCards}>
                            <span>
                                01 <i />
                            </span>
                            <span className={styles.heroCardActive}>
                                02 <i />
                            </span>
                            <span>
                                03 <i />
                            </span>
                        </div>
                        <div className={styles.heroPaginator}>
                            <b>‹</b>
                            <b>1</b>
                            <b className={styles.heroSelected}>2</b>
                            <b>3</b>
                            <b>···</b>
                            <b>7</b>
                            <b>›</b>
                        </div>
                        <p>KEEP YOUR PLACE, FIND THE NEXT PAGE</p>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Break one long list into clear steps.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            A results page might contain hundreds of products, articles, or records.
                            Pagination shows a manageable slice at a time and provides controls to
                            move between slices.
                        </p>
                        <p>
                            Each page should represent a predictable range of results. Tell people
                            which page is current, provide clear previous and next actions, and
                            disable movement that is not available. For small collections, a simple
                            “Load more” button can be easier than numbered pages.
                        </p>
                    </div>
                    <div className={styles.anatomy}>
                        <span>
                            <b>Collection</b>
                            <small>All matching records</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>Page slice</b>
                            <small>One useful range</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>Navigation</b>
                            <small>Move through results</small>
                        </span>
                    </div>
                </section>

                <section className={styles.previewSection} id="pagination-preview">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>LIVE PREVIEW / INTERACTIVE PAGINATION</p>
                            <h2>Change the page and control size.</h2>
                        </div>
                        <p>
                            This React demo updates its selected page locally. The Bootstrap markup
                            pattern is shown below; include Bootstrap CSS in your application to get
                            its component styling.
                        </p>
                    </div>
                    <div className={styles.demoSurface}>
                        <div className={styles.demoToolbar}>
                            <span>
                                <span className={styles.liveDot} /> ARTICLE LIBRARY
                            </span>
                            <span>126 ARTICLES</span>
                        </div>
                        <div className={styles.resultsList}>
                            {[
                                "Designing a useful reading list",
                                "How to organize interface patterns",
                                "A practical guide to accessible controls",
                            ].map((title, index) => (
                                <article key={title}>
                                    <span>0{(currentPage - 1) * 3 + index + 1}</span>
                                    <div>
                                        <small>COLLECTION / PAGE {currentPage}</small>
                                        <b>{title}</b>
                                        <p>
                                            A short preview of an article in this part of the
                                            collection.
                                        </p>
                                    </div>
                                    <FiArrowRight aria-hidden="true" />
                                </article>
                            ))}
                        </div>
                        <div className={styles.demoControls}>
                            <div className={styles.sizePicker} aria-label="Pagination size">
                                <span>CONTROL SIZE</span>
                                {["small", "default", "large"].map((option) => (
                                    <button
                                        type="button"
                                        key={option}
                                        className={size === option ? styles.sizeActive : ""}
                                        aria-pressed={size === option}
                                        onClick={() => setSize(option)}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                            <nav
                                className={`${styles.pagination} ${size === "small" ? styles.paginationSmall : ""} ${size === "large" ? styles.paginationLarge : ""}`}
                                aria-label="Article library pages"
                            >
                                <button
                                    type="button"
                                    aria-label="Previous page"
                                    disabled={currentPage === 1}
                                    onClick={() => goTo(currentPage - 1)}
                                >
                                    <FiArrowLeft aria-hidden="true" />
                                </button>
                                {pageItems.map((page) =>
                                    page === "ellipsis" ? (
                                        <span
                                            className={styles.ellipsis}
                                            key={page}
                                            aria-hidden="true"
                                        >
                                            <FiMoreHorizontal />
                                        </span>
                                    ) : (
                                        <button
                                            type="button"
                                            key={page}
                                            className={
                                                currentPage === page ? styles.pageActive : ""
                                            }
                                            aria-current={currentPage === page ? "page" : undefined}
                                            aria-label={`Page ${page}`}
                                            onClick={() => goTo(page)}
                                        >
                                            {page}
                                        </button>
                                    ),
                                )}
                                <button
                                    type="button"
                                    aria-label="Next page"
                                    disabled={currentPage === pageCount}
                                    onClick={() => goTo(currentPage + 1)}
                                >
                                    <FiArrowRight aria-hidden="true" />
                                </button>
                            </nav>
                            <p className={styles.pageStatus} aria-live="polite">
                                Page {currentPage} of {pageCount}
                            </p>
                        </div>
                    </div>
                    <CodeBlock label="Accessible Bootstrap pagination markup">
                        {basicCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            The active page item should include aria-current=&quot;page&quot;. Give
                            the nav a specific accessible name so screen reader users can
                            distinguish it from other navigation landmarks.
                        </p>
                    </div>
                </section>

                <section className={styles.structureSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / STRUCTURE</p>
                            <h2>Build the control from a list of page items.</h2>
                        </div>
                        <p>
                            Bootstrap's component uses a pagination list, page-item wrappers, and
                            page-link controls. A nav landmark supplies context around the list.
                        </p>
                    </div>
                    <div className={styles.structureGrid}>
                        <article>
                            <span>01</span>
                            <h3>Navigation landmark</h3>
                            <p>
                                Wrap the page controls in nav with a label that describes which
                                result set it controls.
                            </p>
                            <code>&lt;nav aria-label=&quot;Search pages&quot;&gt;</code>
                        </article>
                        <article>
                            <span>02</span>
                            <h3>Pagination list</h3>
                            <p>
                                The ul receives the pagination class. Each li represents one action
                                or page destination.
                            </p>
                            <code>&lt;ul class=&quot;pagination&quot;&gt;</code>
                        </article>
                        <article>
                            <span>03</span>
                            <h3>Page links</h3>
                            <p>
                                Put page-link on an anchor for URL navigation or a button for an
                                in-place update.
                            </p>
                            <code>&lt;a class=&quot;page-link&quot;&gt;</code>
                        </article>
                    </div>
                    <CodeBlock label="Bootstrap sizing, alignment, and disabled state">
                        {appearanceCode}
                    </CodeBlock>
                    <div className={styles.usageCallout}>
                        <FiCheck aria-hidden="true" />
                        <p>
                            Choose the element based on the action. Links navigate to an address;
                            buttons perform an action in the current interface.
                        </p>
                    </div>
                </section>

                <section className={styles.statesSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / STATES AND NAVIGATION</p>
                            <h2>Show where the user is and what comes next.</h2>
                        </div>
                        <p>
                            Pagination needs useful labels, a current state, and boundaries that
                            prevent invalid movement.
                        </p>
                    </div>
                    <div className={styles.stateGrid}>
                        <article>
                            <span className={styles.stateCurrent}>2</span>
                            <b>Current page</b>
                            <p>
                                Use the active class and aria-current=&quot;page&quot; for visual
                                and programmatic context.
                            </p>
                            <code>active + aria-current</code>
                        </article>
                        <article>
                            <span className={styles.stateDisabled}>
                                <FiArrowLeft />
                            </span>
                            <b>Disabled boundary</b>
                            <p>
                                Disable Previous on page one and Next on the final page. Preserve
                                the control's position.
                            </p>
                            <code>disabled</code>
                        </article>
                        <article>
                            <span className={styles.stateEllipsis}>
                                <FiMoreHorizontal />
                            </span>
                            <b>Skipped pages</b>
                            <p>
                                Use an ellipsis to shorten long ranges. Keep it non-interactive
                                unless it performs a defined action.
                            </p>
                            <code>visible range</code>
                        </article>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Use concise accessible names such as Previous page and Next page for
                            icon-only controls. Visible text remains helpful when there is room.
                        </p>
                    </div>
                </section>

                <section className={styles.reactSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / PAGINATE REACT DATA</p>
                            <h2>Calculate a slice instead of only changing the label.</h2>
                        </div>
                        <p>
                            A real client-side paginator must use the selected page to decide which
                            records to render. Clamp page changes so they cannot go below one or
                            beyond the final page.
                        </p>
                    </div>
                    <div className={styles.mathGrid}>
                        <article>
                            <span>PAGE COUNT</span>
                            <code>ceil(total items / page size)</code>
                            <p>Round up so the final partial page is included.</p>
                        </article>
                        <article>
                            <span>SLICE START</span>
                            <code>(page - 1) * page size</code>
                            <p>For page one, start at item index zero.</p>
                        </article>
                        <article>
                            <span>SLICE END</span>
                            <code>start + page size</code>
                            <p>Use this as the exclusive end index for array.slice.</p>
                        </article>
                    </div>
                    <CodeBlock label="A small React state example">{reactExample}</CodeBlock>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            This snippet demonstrates state and boundary handling. A complete list
                            should also render items.slice(start, end), reset to page one when
                            filters change, and keep the URL in sync when page navigation should be
                            shareable.
                        </p>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / ACCESSIBILITY AND UX</p>
                            <h2>Make navigation clear with a keyboard too.</h2>
                        </div>
                        <p>
                            Pagination is a repeated navigation pattern. Keep its labels
                            understandable and avoid relying on color alone to show the current
                            page.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Name the navigation</b>
                                    <small>
                                        For example, aria-label=&quot;Product pages&quot;.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Announce the active page</b>
                                    <small>
                                        Set aria-current=&quot;page&quot; on the current control.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Make boundaries real</b>
                                    <small>
                                        Disable unavailable actions instead of linking to the
                                        current page.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Use a visible focus style</b>
                                    <small>
                                        Keyboard users must be able to track focus across the
                                        controls.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Preserve location where useful</b>
                                    <small>
                                        Update query parameters when people should bookmark or share
                                        a result page.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <div className={styles.accessNote}>
                            <FiInfo aria-hidden="true" />
                            <b>Announce result changes thoughtfully.</b>
                            <p>
                                After client-side pagination, a short status such as &quot;Showing
                                results 21 to 30 of 126&quot; can help assistive technology users
                                understand the update. Avoid making the entire page announce itself
                                on every click.
                            </p>
                        </div>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check the pagination details.</h2>
                        </div>
                        <p>Try each question first, then open it to compare your answer.</p>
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
                            <FiLayers aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Paginate a list of 42 course lessons.</h2>
                        <p>
                            Show six lessons per page, numbered pages, Previous and Next controls,
                            and a clear current page. Your answer should handle the first and last
                            page safely.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE ANSWER</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <ol>
                            <li>
                                Set pageSize to 6 and compute pageCount with
                                Math.ceil(lessons.length / pageSize), which gives 7 pages for 42
                                lessons.
                            </li>
                            <li>Keep the current page in state, starting at 1.</li>
                            <li>
                                Calculate start as (currentPage - 1) * pageSize, then render
                                lessons.slice(start, start + pageSize).
                            </li>
                            <li>
                                Make Previous disabled when currentPage is 1 and Next disabled when
                                currentPage equals pageCount.
                            </li>
                            <li>
                                Render each page control as a button and set
                                aria-current=&quot;page&quot; on the selected page.
                            </li>
                            <li>
                                When the user applies a search filter, reset currentPage to 1 so the
                                new, shorter result set does not leave them on an empty page.
                            </li>
                        </ol>
                        <p>
                            For URL-based pagination, represent the page in a query parameter and
                            use links that lead to the matching results.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Small pages, clear movement.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> Use pagination for long, ordered
                            collections with meaningful page destinations.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Build with nav, ul.pagination,
                            li.page-item, and page-link controls.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Mark the current page with active and
                            aria-current=&quot;page&quot;.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Disable previous or next movement at the
                            collection boundaries.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> For React data, calculate the page slice
                            and reset the page when filters change.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Component topic navigation">
                    <NavLink to="/components/offcanvas">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowLeft aria-hidden="true" /> Offcanvas
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/components/placeholders">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Placeholders <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default PaginationPage;
