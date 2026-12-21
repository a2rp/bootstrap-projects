import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiLayers,
    FiSettings,
    FiSliders,
    FiSun,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const lessons = [
    {
        to: "/customize-and-extend/customization-overview",
        number: "01",
        title: "Customization overview",
        summary: "Choose the right layer to change before you edit a theme or component.",
        icon: FiLayers,
        tag: "START HERE",
    },
    {
        to: "/customize-and-extend/sass",
        number: "02",
        title: "Sass workflow",
        summary: "Import Bootstrap's Sass source in the right order and compile your own build.",
        icon: FiCode,
        tag: "BUILD",
    },
    {
        to: "/customize-and-extend/options",
        number: "03",
        title: "Sass options",
        summary: "Turn optional Bootstrap features on or off with configuration variables.",
        icon: FiSliders,
        tag: "CONFIGURE",
    },
    {
        to: "/customize-and-extend/color-system",
        number: "04",
        title: "Color system",
        summary: "Work with theme colors, maps, contrast helpers, and semantic color roles.",
        icon: FiSun,
        tag: "THEME",
    },
    {
        to: "/customize-and-extend/color-modes",
        number: "05",
        title: "Color modes",
        summary: "Build light and dark themes with Bootstrap's color-mode support.",
        icon: FiSun,
        tag: "THEME",
    },
    {
        to: "/customize-and-extend/component-customization",
        number: "06",
        title: "Component customization",
        summary: "Change component appearance and behavior while keeping familiar APIs.",
        icon: FiSettings,
        tag: "COMPONENTS",
    },
    {
        to: "/customize-and-extend/css-variables",
        number: "07",
        title: "CSS variables",
        summary: "Adjust runtime theme values without rebuilding every Sass source file.",
        icon: FiCode,
        tag: "RUNTIME",
    },
    {
        to: "/customize-and-extend/optimize",
        number: "08",
        title: "Optimize your build",
        summary: "Ship only the styles and scripts your application actually needs.",
        icon: FiSliders,
        tag: "PRODUCTION",
    },
];

const principles = [
    {
        number: "01",
        title: "Start with the smallest change",
        text: "A CSS variable or one scoped rule may solve the design need. Avoid forking a whole component when a small override is enough.",
    },
    {
        number: "02",
        title: "Use Sass for build-time choices",
        text: "Sass is useful when changing maps, enabling optional features, or compiling a smaller, deliberate Bootstrap stylesheet.",
    },
    {
        number: "03",
        title: "Keep the source order predictable",
        text: "Load Bootstrap before your overrides. For Sass builds, configure variables before importing the Bootstrap source that consumes them.",
    },
    {
        number: "04",
        title: "Check contrast and states",
        text: "A new color must still work for readable text, keyboard focus, hover, active, disabled, and validation states.",
    },
];

const answers = [
    {
        question: "I only need to change a button's color in one page. Where should I start?",
        answer: "Start with a scoped CSS rule or a CSS custom property if the component exposes one. A full Sass build is probably unnecessary for a one-off local change.",
    },
    {
        question:
            "I want to remove Bootstrap's unused components from the production CSS. What should I learn?",
        answer: "Use the Sass workflow and import only the required Bootstrap parts, while preserving dependency order. Then check the generated stylesheet and test every component you kept.",
    },
    {
        question: "Will a CSS variable change every Sass-generated value automatically?",
        answer: "No. CSS variables are available at runtime for declarations that use them. Sass variables and maps are evaluated at build time and can generate many rules before the browser runs.",
    },
    {
        question: "What should I test after creating a dark color mode?",
        answer: "Check text contrast, surfaces, borders, form controls, links, focus indicators, alerts, and any custom images or charts in both light and dark modes.",
    },
];

const Page = () => (
    <main className={styles.page}>
        <div className={styles.shell}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Customize and extend</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.kicker}>
                        <FiSettings aria-hidden="true" /> BOOTSTRAP TOOLKIT / CUSTOMIZE
                    </p>
                    <h1>Make Bootstrap fit your project.</h1>
                    <p className={styles.heroSummary}>
                        Learn how Bootstrap is configured, themed, extended, and prepared for
                        production. Start with a small override, then use Sass when you need deeper
                        control over the design system or compiled bundle.
                    </p>
                    <div className={styles.heroActions}>
                        <a className={styles.primaryButton} href="#learning-path">
                            Explore the learning path <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            className={styles.textButton}
                            href="https://getbootstrap.com/docs/5.3/customize/overview/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Bootstrap documentation <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div
                    className={styles.heroArt}
                    aria-label="A diagram showing Bootstrap customization layers"
                >
                    <div className={styles.artTop}>
                        <span>
                            <i /> DESIGN SYSTEM
                        </span>
                        <span>01 - 04</span>
                    </div>
                    <div className={styles.artStack}>
                        <div className={styles.artLayer}>
                            <small>04 / BUILD</small>
                            <b>Compiled CSS</b>
                            <span>the stylesheet shipped to users</span>
                        </div>
                        <div className={styles.artLayer}>
                            <small>03 / THEME</small>
                            <b>Variables and maps</b>
                            <span>colors, spacing, options</span>
                        </div>
                        <div className={styles.artLayer}>
                            <small>02 / COMPONENT</small>
                            <b>Bootstrap patterns</b>
                            <span>buttons, forms, utilities</span>
                        </div>
                        <div className={styles.artLayer}>
                            <small>01 / YOUR APP</small>
                            <b>Local overrides</b>
                            <span>the smallest useful change</span>
                        </div>
                    </div>
                    <div className={styles.artFoot}>
                        <span>CHANGE WITH INTENT</span>
                        <FiArrowRight aria-hidden="true" />
                        <b>KEEP THE API FAMILIAR</b>
                    </div>
                </div>
            </header>

            <section className={styles.intro}>
                <div>
                    <p className={styles.sectionLabel}>THE GOAL</p>
                    <h2>Customize at the layer that matches the job.</h2>
                </div>
                <p>
                    Bootstrap is designed to be adapted. You can adjust a component with ordinary
                    CSS, change theme values with CSS custom properties, configure Sass variables
                    and maps before compiling, or extend a pattern with your own classes. This
                    section helps you pick a safe starting point and understand what each choice
                    changes.
                </p>
            </section>

            <section className={styles.pathSection} id="learning-path">
                <div className={styles.sectionHeading}>
                    <div>
                        <p className={styles.sectionLabel}>01 / LEARNING PATH</p>
                        <h2>Eight focused lessons, from first override to production.</h2>
                    </div>
                    <p>Open any lesson to explore the concept with examples and practice.</p>
                </div>
                <div className={styles.lessonGrid}>
                    {lessons.map(({ to, number, title, summary, icon: Icon, tag }) => (
                        <NavLink className={styles.lessonCard} key={to} to={to}>
                            <span className={styles.lessonTop}>
                                <span>{number}</span>
                                <Icon aria-hidden="true" />
                            </span>
                            <span className={styles.lessonTag}>{tag}</span>
                            <b>{title}</b>
                            <span className={styles.lessonSummary}>{summary}</span>
                            <span className={styles.lessonLink}>
                                Open lesson <FiArrowRight aria-hidden="true" />
                            </span>
                        </NavLink>
                    ))}
                </div>
            </section>

            <section className={styles.decisionSection}>
                <div className={styles.sectionHeading}>
                    <div>
                        <p className={styles.sectionLabel}>02 / PICK THE RIGHT TOOL</p>
                        <h2>Which customization approach should I use?</h2>
                    </div>
                    <p>Choose the least complex option that fully solves the requirement.</p>
                </div>
                <div className={styles.decisionTable}>
                    <div className={styles.tableHeader}>
                        <span>NEED</span>
                        <span>GOOD STARTING POINT</span>
                        <span>WHY IT FITS</span>
                    </div>
                    <div>
                        <b>Change one page's spacing or color</b>
                        <strong>Scoped CSS override</strong>
                        <span>
                            Fast to test, easy to keep near the component, and does not require
                            rebuilding Bootstrap.
                        </span>
                    </div>
                    <div>
                        <b>Theme shared colors or component defaults</b>
                        <strong>CSS variables or Sass variables</strong>
                        <span>
                            Use CSS variables for supported runtime values. Use Sass when values
                            generate the compiled design system.
                        </span>
                    </div>
                    <div>
                        <b>Enable or remove Sass features</b>
                        <strong>Sass options and imports</strong>
                        <span>
                            Build-time configuration can control optional features and which source
                            modules are included.
                        </span>
                    </div>
                    <div>
                        <b>Add a project-specific pattern</b>
                        <strong>New component class</strong>
                        <span>
                            Compose Bootstrap primitives, then add a clear project-owned class
                            instead of changing unrelated defaults.
                        </span>
                    </div>
                    <div>
                        <b>Reduce delivered CSS and JavaScript</b>
                        <strong>Build optimization</strong>
                        <span>
                            Audit imports and dependencies, then verify the actual production output
                            and interactions.
                        </span>
                    </div>
                </div>
            </section>

            <section className={styles.workflowSection}>
                <div className={styles.workflowIntro}>
                    <p className={styles.sectionLabel}>03 / SAFE WORKFLOW</p>
                    <h2>Make one deliberate change at a time.</h2>
                    <p>
                        Use this loop for a custom theme or a small override. It keeps the source of
                        a visual change easy to find and helps prevent unrelated regressions.
                    </p>
                    <a
                        href="https://getbootstrap.com/docs/5.3/customize/sass/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Read the official Sass guide <FiExternalLink aria-hidden="true" />
                    </a>
                </div>
                <ol className={styles.workflowList}>
                    {principles.map((item) => (
                        <li key={item.number}>
                            <span>{item.number}</span>
                            <div>
                                <b>{item.title}</b>
                                <p>{item.text}</p>
                            </div>
                            <FiCheck aria-hidden="true" />
                        </li>
                    ))}
                </ol>
            </section>

            <section className={styles.codeSection}>
                <div className={styles.codeIntro}>
                    <p className={styles.sectionLabel}>04 / SMALL EXAMPLE</p>
                    <h2>Start with a scoped button treatment.</h2>
                    <p>
                        This simple CSS example changes only elements that opt into the class. It
                        leaves Bootstrap's default button styles available elsewhere in the
                        application.
                    </p>
                </div>
                <div className={styles.codePanel}>
                    <div className={styles.codeToolbar}>
                        <span>
                            <i /> <i /> <i />
                        </span>
                        <b>custom.css</b>
                        <span>CSS OVERRIDE</span>
                    </div>
                    <pre>
                        <code>{`.btn-brand {
  --bs-btn-color: #fff;
  --bs-btn-bg: #4b5d37;
  --bs-btn-border-color: #4b5d37;
  --bs-btn-hover-color: #fff;
  --bs-btn-hover-bg: #39482a;
  --bs-btn-hover-border-color: #39482a;
}

/* Load this file after Bootstrap's CSS. */`}</code>
                    </pre>
                    <div className={styles.codeNote}>
                        <FiCheck aria-hidden="true" />
                        <span>
                            Use the same class in your markup: <code>class="btn btn-brand"</code>.
                            Verify hover, focus, active, and disabled states for your chosen colors.
                        </span>
                    </div>
                </div>
            </section>

            <section className={styles.practiceSection}>
                <div className={styles.sectionHeading}>
                    <div>
                        <p className={styles.sectionLabel}>05 / CHECK YOUR UNDERSTANDING</p>
                        <h2>Questions with answers.</h2>
                    </div>
                    <p>Try answering first, then expand a row to check your reasoning.</p>
                </div>
                <div className={styles.answerList}>
                    {answers.map((item, index) => (
                        <details key={item.question}>
                            <summary>
                                <span>{String(index + 1).padStart(2, "0")}</span>
                                <b>{item.question}</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> {item.answer}
                            </p>
                        </details>
                    ))}
                </div>
            </section>

            <section className={styles.challenge}>
                <div>
                    <p className={styles.sectionLabel}>MINI CHALLENGE</p>
                    <h2>Plan a theme before changing files.</h2>
                    <p>
                        Your application needs a forest-green primary button, a dark color mode, and
                        a smaller CSS bundle. Write down which lesson you would use for each need
                        and why.
                    </p>
                </div>
                <div className={styles.challengeAnswer}>
                    <span>WORKED ANSWER</span>
                    <p>
                        <b>Green button:</b> begin with a scoped CSS class or supported button CSS
                        variables.
                    </p>
                    <p>
                        <b>Dark mode:</b> use the color-modes lesson and test text, surfaces,
                        borders, and focus states.
                    </p>
                    <p>
                        <b>Smaller bundle:</b> use Sass imports and the optimize lesson, then
                        inspect and test the production build.
                    </p>
                </div>
            </section>

            <nav
                className={styles.nextNavigation}
                aria-label="Customize and extend lesson navigation"
            >
                <NavLink to="/customize-and-extend/customization-overview">
                    <span>
                        <small>START THE SECTION</small>
                        <b>Customization overview</b>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                </NavLink>
                <a
                    href="https://getbootstrap.com/docs/5.3/extend/approach/"
                    target="_blank"
                    rel="noreferrer"
                >
                    <span>
                        <small>OFFICIAL REFERENCE</small>
                        <b>Extending Bootstrap</b>
                    </span>
                    <FiExternalLink aria-hidden="true" />
                </a>
            </nav>
        </div>
    </main>
);

export default Page;
