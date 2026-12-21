import {
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiGrid,
    FiLayers,
    FiSliders,
    FiSmartphone,
    FiZap,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const classExample = `<button className="btn btn-primary" type="button">
  Save changes
</button>`;

const utilityExample = `<div className="d-flex align-items-center justify-content-between gap-3 p-3 border rounded-3">
  <div>
    <h2 className="h5 mb-1">Account settings</h2>
    <p className="text-body-secondary mb-0">Manage your profile details.</p>
  </div>
  <button className="btn btn-outline-primary" type="button">Edit</button>
</div>`;

const responsiveExample = `<div className="container py-4">
  <div className="row g-3">
    <div className="col-12 col-md-6 col-xl-4">
      <article className="card h-100">
        <div className="card-body">
          <h2 className="h5 card-title">First lesson</h2>
          <p className="card-text">A card that adapts to the screen width.</p>
        </div>
      </article>
    </div>
  </div>
</div>`;

const exerciseAnswer = `<section className="container py-5">
  <h1 className="h2 mb-4">Your learning plan</h1>
  <div className="row g-3">
    <div className="col-12 col-md-6">
      <article className="card h-100">
        <div className="card-body">
          <p className="text-primary fw-semibold">WEEK 01</p>
          <h2 className="h5 card-title">Learn the grid</h2>
          <p className="card-text">Practice containers, rows, and responsive columns.</p>
          <a className="btn btn-primary" href="#grid">Open lesson</a>
        </div>
      </article>
    </div>
  </div>
</section>`;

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

const Introduction = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/getting-started">Getting started</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Introduction</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiZap aria-hidden="true" /> GETTING STARTED / 01
                    </p>
                    <h1>Meet Bootstrap, one useful class at a time.</h1>
                    <p className={styles.heroText}>
                        Bootstrap is a front-end toolkit for building responsive websites. It
                        provides CSS classes for common layout and design tasks, plus optional
                        JavaScript plugins for interactive components.
                    </p>
                    <div className={styles.heroActions}>
                        <a className={styles.primaryButton} href="#how-it-works">
                            See how it works <FiArrowRight aria-hidden="true" />
                        </a>
                        <a
                            className={styles.textLink}
                            href="https://getbootstrap.com/docs/5.3/getting-started/introduction/"
                            rel="noreferrer"
                            target="_blank"
                        >
                            Official introduction <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div aria-label="Bootstrap toolkit overview" className={styles.heroVisual}>
                    <div className={styles.visualOrbit} />
                    <div className={styles.bootstrapMark}>B</div>
                    <div className={styles.visualLabel}>
                        <span className={styles.statusDot} />
                        CSS classes, layout, components
                    </div>
                    <span className={`${styles.floatingChip} ${styles.chipTop}`}>.container</span>
                    <span className={`${styles.floatingChip} ${styles.chipSide}`}>.row</span>
                    <span className={`${styles.floatingChip} ${styles.chipBottom}`}>
                        .btn .btn-primary
                    </span>
                </div>
            </header>

            <section aria-label="What you will learn" className={styles.learningStrip}>
                <div>
                    <FiGrid aria-hidden="true" />
                    <span>
                        <strong>Layout</strong> Arrange content
                    </span>
                </div>
                <div>
                    <FiSliders aria-hidden="true" />
                    <span>
                        <strong>Utilities</strong> Tune common styles
                    </span>
                </div>
                <div>
                    <FiLayers aria-hidden="true" />
                    <span>
                        <strong>Components</strong> Reuse interface patterns
                    </span>
                </div>
                <div>
                    <FiSmartphone aria-hidden="true" />
                    <span>
                        <strong>Responsive</strong> Adapt to screen sizes
                    </span>
                </div>
            </section>

            <section aria-labelledby="definition" className={styles.section} id="how-it-works">
                <div className={styles.sectionIntro}>
                    <p className={styles.sectionIndex}>01 / A PLAIN-LANGUAGE DEFINITION</p>
                    <h2 id="definition">What is Bootstrap?</h2>
                    <p>
                        Bootstrap is a collection of ready-to-use CSS rules and optional JavaScript
                        behaviors. You write the HTML structure, then add Bootstrap class names to
                        describe how elements should look and respond to different screen sizes.
                    </p>
                </div>
                <div className={styles.definitionGrid}>
                    <article className={styles.definitionCard}>
                        <span className={styles.definitionIcon}>
                            <FiCode aria-hidden="true" />
                        </span>
                        <h3>You provide the meaning</h3>
                        <p>
                            Use semantic HTML such as <code>main</code>, <code>nav</code>,
                            <code> button</code>, and <code>article</code> to describe your content.
                        </p>
                    </article>
                    <article className={styles.definitionCard}>
                        <span className={styles.definitionIcon}>
                            <FiSliders aria-hidden="true" />
                        </span>
                        <h3>Bootstrap provides the styling</h3>
                        <p>
                            Add classes like <code>text-center</code>, <code>p-3</code>, and
                            <code> btn-primary</code> to apply common styles without writing each
                            rule from scratch.
                        </p>
                    </article>
                    <article className={styles.definitionCard}>
                        <span className={styles.definitionIcon}>
                            <FiSmartphone aria-hidden="true" />
                        </span>
                        <h3>You choose the content</h3>
                        <p>
                            Bootstrap does not decide what your website should say or do. You choose
                            the content, page structure, behavior, and visual direction.
                        </p>
                    </article>
                </div>
                <div className={styles.callout}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        <strong>Think of it as a toolkit.</strong> Bootstrap supplies reusable
                        building blocks. You still design and assemble the page for your own goal.
                    </p>
                </div>
            </section>

            <section aria-labelledby="class-names" className={styles.section}>
                <div className={styles.sectionIntro}>
                    <p className={styles.sectionIndex}>02 / THE CORE IDEA</p>
                    <h2 id="class-names">A class name asks for a style</h2>
                    <p>
                        A class is a label on an HTML element. Bootstrap ships CSS rules for many
                        labels. When the browser loads the Bootstrap stylesheet, it can match the
                        labels and apply those rules.
                    </p>
                </div>
                <div className={styles.howItWorks}>
                    <div className={styles.classDemo}>
                        <p className={styles.demoLabel}>HTML OR JSX</p>
                        <CodeBlock label="A Bootstrap button">{classExample}</CodeBlock>
                        <div className={styles.renderedButton}>
                            <span>Rendered idea</span>
                            <button type="button">Save changes</button>
                        </div>
                    </div>
                    <div className={styles.explanation}>
                        <h3>Read the example</h3>
                        <ol>
                            <li>
                                <span>1</span>
                                <p>
                                    <code>button</code> is the semantic HTML element.
                                </p>
                            </li>
                            <li>
                                <span>2</span>
                                <p>
                                    <code>btn</code> gives it the base Bootstrap button styling.
                                </p>
                            </li>
                            <li>
                                <span>3</span>
                                <p>
                                    <code>btn-primary</code> chooses the primary button color.
                                </p>
                            </li>
                            <li>
                                <span>4</span>
                                <p>
                                    <code>type="button"</code> makes its form behavior explicit.
                                </p>
                            </li>
                        </ol>
                        <p className={styles.tip}>
                            In ordinary HTML, write <code>class</code>. In React JSX, write
                            <code> className</code> because <code>class</code> is a JavaScript
                            keyword.
                        </p>
                    </div>
                </div>
            </section>

            <section aria-labelledby="class-families" className={styles.section}>
                <div className={styles.sectionIntro}>
                    <p className={styles.sectionIndex}>03 / CLASS FAMILIES</p>
                    <h2 id="class-families">Four kinds of building blocks</h2>
                    <p>
                        You will see these patterns throughout Bootstrap. Knowing what each family
                        is for makes it easier to find the right class in the docs.
                    </p>
                </div>
                <div className={styles.familyGrid}>
                    <article className={styles.familyCard}>
                        <span>01</span>
                        <h3>Layout</h3>
                        <p>Containers and grid classes organize page structure.</p>
                        <code>container row col-md-6</code>
                    </article>
                    <article className={styles.familyCard}>
                        <span>02</span>
                        <h3>Utilities</h3>
                        <p>Small classes adjust one common style at a time.</p>
                        <code>p-3 mt-4 d-flex</code>
                    </article>
                    <article className={styles.familyCard}>
                        <span>03</span>
                        <h3>Components</h3>
                        <p>Several classes combine to form a recognizable interface pattern.</p>
                        <code>card card-body btn</code>
                    </article>
                    <article className={styles.familyCard}>
                        <span>04</span>
                        <h3>Helpers</h3>
                        <p>Focused classes solve a specific presentation or accessibility need.</p>
                        <code>visually-hidden focus-ring</code>
                    </article>
                </div>
                <div className={styles.comparison}>
                    <div>
                        <p className={styles.demoLabel}>ONE ELEMENT, SEVERAL UTILITY CLASSES</p>
                        <CodeBlock label="Account summary">{utilityExample}</CodeBlock>
                    </div>
                    <div className={styles.comparisonNote}>
                        <h3>Compose small choices</h3>
                        <p>
                            The example uses Flexbox utilities to align the content, a spacing
                            utility for padding, and border utilities for a simple panel. This is
                            useful when a full component would be more than you need.
                        </p>
                    </div>
                </div>
            </section>

            <section aria-labelledby="responsive" className={styles.section}>
                <div className={styles.sectionIntro}>
                    <p className={styles.sectionIndex}>04 / MOBILE-FIRST RESPONSIVE DESIGN</p>
                    <h2 id="responsive">Start with a small screen</h2>
                    <p>
                        Bootstrap's grid is mobile first. A class without a breakpoint applies at
                        every size. A class with a breakpoint applies at that breakpoint and wider
                        sizes, unless a later class changes it.
                    </p>
                </div>
                <div className={styles.responsiveLayout}>
                    <div className={styles.responsivePreview}>
                        <p className={styles.demoLabel}>SAME MARKUP, DIFFERENT WIDTHS</p>
                        <div className={styles.phoneFrame}>
                            <span>Small screen</span>
                            <div>Card 1</div>
                            <div>Card 2</div>
                            <div>Card 3</div>
                        </div>
                        <div className={styles.desktopFrame}>
                            <span>Large screen</span>
                            <div>Card 1</div>
                            <div>Card 2</div>
                            <div>Card 3</div>
                        </div>
                    </div>
                    <div className={styles.responsiveCode}>
                        <CodeBlock label="Responsive card column">{responsiveExample}</CodeBlock>
                        <ul className={styles.classBreakdown}>
                            <li>
                                <code>col-12</code>
                                <span>Full width by default</span>
                            </li>
                            <li>
                                <code>col-md-6</code>
                                <span>Half width from medium screens</span>
                            </li>
                            <li>
                                <code>col-xl-4</code>
                                <span>One third width from extra-large screens</span>
                            </li>
                            <li>
                                <code>g-3</code>
                                <span>Consistent gap between grid items</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            <section aria-labelledby="bootstrap-not" className={styles.section}>
                <div className={styles.sectionIntro}>
                    <p className={styles.sectionIndex}>05 / GOOD TO KNOW</p>
                    <h2 id="bootstrap-not">What Bootstrap does not do for you</h2>
                    <p>
                        Bootstrap speeds up common interface work, but your project still needs
                        thoughtful choices.
                    </p>
                </div>
                <div className={styles.responsibilityGrid}>
                    <article>
                        <FiCheck aria-hidden="true" />
                        <h3>It does provide</h3>
                        <ul>
                            <li>A responsive grid and breakpoint system</li>
                            <li>Reusable styles for common controls</li>
                            <li>Utility classes for frequent CSS needs</li>
                            <li>Optional behavior for interactive components</li>
                        </ul>
                    </article>
                    <article>
                        <FiZap aria-hidden="true" />
                        <h3>You still decide</h3>
                        <ul>
                            <li>The right HTML and accessible labels</li>
                            <li>Content, product behavior, and validation rules</li>
                            <li>Which components fit the page and its users</li>
                            <li>How your project should look and feel</li>
                        </ul>
                    </article>
                </div>
            </section>

            <section aria-labelledby="practice" className={styles.section}>
                <div className={styles.sectionIntro}>
                    <p className={styles.sectionIndex}>06 / PRACTICE WITH ANSWERS</p>
                    <h2 id="practice">Build a simple learning card</h2>
                    <p>
                        Try the exercise before opening the solution. The aim is to combine semantic
                        HTML, a Bootstrap card, spacing classes, and a responsive column.
                    </p>
                </div>
                <div className={styles.practiceGrid}>
                    <article className={styles.exerciseCard}>
                        <p className={styles.exerciseLabel}>EXERCISE 01</p>
                        <h3>Create one lesson card</h3>
                        <ol>
                            <li>Put the card in a Bootstrap container and row.</li>
                            <li>
                                Make it full width on small screens and half width from medium
                                screens.
                            </li>
                            <li>Add a heading, short explanation, and link-style button.</li>
                            <li>Use padding and a gutter to create comfortable spacing.</li>
                        </ol>
                        <details className={styles.answerDetails}>
                            <summary>Show the worked answer</summary>
                            <CodeBlock label="React JSX solution">{exerciseAnswer}</CodeBlock>
                            <p>
                                The outer <code>container</code> keeps the content aligned. The row
                                handles gutters. The column is full width by default and half width
                                at the <code>md</code> breakpoint.
                            </p>
                        </details>
                    </article>
                    <aside className={styles.challengeCard}>
                        <span className={styles.challengeIcon}>
                            <FiZap aria-hidden="true" />
                        </span>
                        <p className={styles.exerciseLabel}>CHALLENGE 01</p>
                        <h3>Extend the card</h3>
                        <p>
                            Add a second card. On wide screens, show three cards in a row. Add a
                            badge above each title and make the buttons line up along the bottom.
                        </p>
                        <p className={styles.challengeHint}>
                            Try <code>col-12 col-md-6 col-xl-4</code>,{" "}
                            <code>badge text-bg-success</code>, and <code>mt-auto</code> on each
                            button.
                        </p>
                    </aside>
                </div>
            </section>

            <section aria-labelledby="remember" className={styles.section}>
                <div className={styles.sectionIntro}>
                    <p className={styles.sectionIndex}>07 / RECAP</p>
                    <h2 id="remember">Remember these ideas</h2>
                </div>
                <div className={styles.recapGrid}>
                    <div>
                        <span>01</span>
                        <p>Bootstrap classes are labels that activate CSS rules.</p>
                    </div>
                    <div>
                        <span>02</span>
                        <p>HTML gives content meaning. Classes add presentation.</p>
                    </div>
                    <div>
                        <span>03</span>
                        <p>Layout, utilities, components, and helpers solve different jobs.</p>
                    </div>
                    <div>
                        <span>04</span>
                        <p>Responsive classes make layout choices at breakpoints.</p>
                    </div>
                    <div>
                        <span>05</span>
                        <p>Bootstrap JavaScript is only needed for interactive plugins.</p>
                    </div>
                </div>
            </section>

            <footer className={styles.lessonFooter}>
                <NavLink className={styles.previousLink} to="/getting-started">
                    <FiArrowLeft aria-hidden="true" />
                    <span>
                        <small>BACK TO</small>
                        <strong>Getting started</strong>
                    </span>
                </NavLink>
                <NavLink className={styles.nextLink} to="/getting-started/download">
                    <span>
                        <small>NEXT LESSON</small>
                        <strong>Download Bootstrap</strong>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                </NavLink>
            </footer>
        </div>
    </article>
);

export default Introduction;
