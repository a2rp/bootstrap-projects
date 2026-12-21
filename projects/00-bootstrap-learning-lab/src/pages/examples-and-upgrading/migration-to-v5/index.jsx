import { useState } from "react";
import {
    FiAlertTriangle,
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiFileText,
    FiGitCommit,
    FiLayers,
    FiPackage,
    FiRefreshCw,
    FiShield,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const focusAreas = [
    {
        id: "markup",
        label: "Markup and utilities",
        icon: FiLayers,
        intro: "Search templates and components for renamed classes, direction-aware utilities, and updated component markup.",
        checks: [
            "Replace deprecated utility and helper names",
            "Review form and component markup",
            "Check layout behavior at every breakpoint",
        ],
    },
    {
        id: "javascript",
        label: "JavaScript plugins",
        icon: FiCode,
        intro: "Audit plugin initialization, data attributes, event handlers, and Popper usage wherever Bootstrap interactions appear.",
        checks: [
            "Update data-toggle attributes to data-bs-toggle",
            "Remove jQuery plugin calls and wrappers",
            "Verify dropdown, tooltip, modal, and collapse behavior",
        ],
    },
    {
        id: "sass",
        label: "Sass and build",
        icon: FiPackage,
        intro: "Inspect custom Sass functions, map overrides, mixins, compiler settings, and package versions before rebuilding styles.",
        checks: [
            "Move Sass customizations into the supported import order",
            "Replace removed functions and mixins",
            "Compile and review the production stylesheet",
        ],
    },
];

const releaseNotes = [
    {
        version: "v5.0",
        label: "Major migration",
        text: "Review the breaking changes from v4: dependencies, browser support, Sass, utilities, components, and JavaScript APIs.",
    },
    {
        version: "v5.1",
        label: "New patterns",
        text: "Check additions such as offcanvas navbar patterns, placeholders, stack helpers, and new CSS variables.",
    },
    {
        version: "v5.2",
        label: "CSS variables",
        text: "Review component CSS variables, Sass map changes, expanded utilities, and responsive offcanvas options.",
    },
    {
        version: "v5.3",
        label: "Color modes",
        text: "Review color mode attributes, updated theme values, accessibility improvements, and deprecated text-muted usage.",
    },
];

const migrationPlan = [
    {
        title: "Record your starting point",
        text: "Write down the exact Bootstrap version, how CSS and JavaScript are loaded, and which custom overrides or plugins depend on them.",
    },
    {
        title: "Make a usage inventory",
        text: "Search the app for Bootstrap classes, data attributes, Sass functions, mixins, and plugin initialization. Focus on code your app actually uses.",
    },
    {
        title: "Upgrade in version order",
        text: "Read the official changes for each version between your current release and target. Resolve breaking changes before moving further.",
    },
    {
        title: "Test and compare",
        text: "Run the app at relevant screen sizes, exercise interactive states, check keyboard behavior, and compare key pages with the old release.",
    },
];

const Page = () => {
    const [activeFocus, setActiveFocus] = useState("markup");
    const focus = focusAreas.find((item) => item.id === activeFocus);
    const FocusIcon = focus.icon;

    return (
        <main className={styles.page}>
            <div className={styles.shell}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/examples-and-upgrading">Examples and upgrading</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Migration to v5</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.kicker}>
                            <FiRefreshCw aria-hidden="true" /> UPGRADE GUIDE / V4 TO V5
                        </p>
                        <h1>Move forward one tested change at a time.</h1>
                        <p className={styles.heroSummary}>
                            A Bootstrap major-version upgrade can touch markup, Sass, dependencies,
                            and interactive behavior. Use this workflow to find what your project
                            uses, review the official changes, and verify each update safely.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryButton} href="#migration-workflow">
                                Start the migration workflow <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                className={styles.textButton}
                                href="https://getbootstrap.com/docs/5.3/migration/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official migration guide <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                        <div className={styles.heroNote}>
                            <FiShield aria-hidden="true" />
                            <span>
                                <b>Migration is project-specific.</b> Use the guide to find changes,
                                then test your own app.
                            </span>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="A staged migration checklist moving from audit to verification"
                    >
                        <div className={styles.visualTop}>
                            <span>
                                <i /> RELEASE CHECKLIST
                            </span>
                            <b>BOOTSTRAP V5</b>
                        </div>
                        <div className={styles.versionLine}>
                            <span>v4</span>
                            <div>
                                <i />
                                <i />
                                <i />
                                <i />
                            </div>
                            <span>v5</span>
                        </div>
                        <div className={styles.stages}>
                            <div className={styles.stage}>
                                <span>01</span>
                                <b>Audit</b>
                                <small>find project usage</small>
                                <FiCheck aria-hidden="true" />
                            </div>
                            <div className={styles.stage}>
                                <span>02</span>
                                <b>Update</b>
                                <small>follow release notes</small>
                                <FiRefreshCw aria-hidden="true" />
                            </div>
                            <div className={styles.stage}>
                                <span>03</span>
                                <b>Verify</b>
                                <small>test the interface</small>
                                <FiShield aria-hidden="true" />
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <FiGitCommit aria-hidden="true" />
                            <span>Small changes are easier to review and revert.</span>
                        </div>
                    </div>
                </header>

                <section className={styles.intro}>
                    <div>
                        <p className={styles.sectionLabel}>BEFORE YOU CHANGE CODE</p>
                        <h2>Know what your project depends on.</h2>
                    </div>
                    <p>
                        The official guide tracks migration changes from Bootstrap 4 to 5 and notes
                        for later v5 releases. Start by checking your current version, then review
                        every intervening release that applies to your target.
                    </p>
                </section>

                <section className={styles.releaseSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>01 / RELEASE MAP</p>
                            <h2>Review the releases in order.</h2>
                        </div>
                        <a
                            href="https://getbootstrap.com/docs/5.3/migration/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Read full release notes <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                    <div className={styles.releaseGrid}>
                        {releaseNotes.map((release) => (
                            <article className={styles.releaseCard} key={release.version}>
                                <span>{release.version}</span>
                                <small>{release.label}</small>
                                <p>{release.text}</p>
                            </article>
                        ))}
                    </div>
                    <div className={styles.caution}>
                        <FiAlertTriangle aria-hidden="true" />
                        <p>
                            <b>Do not skip versions in your review.</b> A project moving from v4 to
                            a later v5 release should check the v5.0 migration notes and then
                            inspect applicable changes introduced in later minor releases.
                        </p>
                    </div>
                </section>

                <section className={styles.breakingSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>02 / HIGH-IMPACT AREAS</p>
                            <h2>Start your audit where APIs changed.</h2>
                        </div>
                        <p>These examples are common search targets, not a complete changelog.</p>
                    </div>
                    <div className={styles.changeGrid}>
                        <article>
                            <span className={styles.changeIcon}>
                                <FiCode aria-hidden="true" />
                            </span>
                            <small>JAVASCRIPT</small>
                            <h3>Plugin attributes and dependency</h3>
                            <p>
                                Bootstrap 5 removed the jQuery dependency and namespaced plugin data
                                attributes.
                            </p>
                            <div className={styles.codeCompare}>
                                <code>data-toggle="modal"</code>
                                <FiArrowRight aria-hidden="true" />
                                <code>data-bs-toggle="modal"</code>
                            </div>
                        </article>
                        <article>
                            <span className={styles.changeIcon}>
                                <FiLayers aria-hidden="true" />
                            </span>
                            <small>HELPERS</small>
                            <h3>Responsive embeds</h3>
                            <p>
                                Responsive embed helpers became ratio helpers with a shorter class
                                naming pattern.
                            </p>
                            <div className={styles.codeCompare}>
                                <code>.ratio-16by9</code>
                                <FiArrowRight aria-hidden="true" />
                                <code>.ratio-16x9</code>
                            </div>
                        </article>
                        <article>
                            <span className={styles.changeIcon}>
                                <FiFileText aria-hidden="true" />
                            </span>
                            <small>ACCESSIBILITY</small>
                            <h3>Visually hidden content</h3>
                            <p>
                                Screen-reader helper class names changed. Update markup and any Sass
                                helper references.
                            </p>
                            <div className={styles.codeCompare}>
                                <code>.sr-only</code>
                                <FiArrowRight aria-hidden="true" />
                                <code>.visually-hidden</code>
                            </div>
                        </article>
                        <article>
                            <span className={styles.changeIcon}>
                                <FiPackage aria-hidden="true" />
                            </span>
                            <small>SASS</small>
                            <h3>Functions and Sass maps</h3>
                            <p>
                                Review renamed or removed helpers and verify map overrides against
                                the new import workflow.
                            </p>
                            <div className={styles.codeCompare}>
                                <code>color-yiq()</code>
                                <FiArrowRight aria-hidden="true" />
                                <code>color-contrast()</code>
                            </div>
                        </article>
                    </div>
                </section>

                <section className={styles.focusSection}>
                    <div className={styles.focusHeading}>
                        <p className={styles.sectionLabel}>03 / BUILD YOUR AUDIT LIST</p>
                        <h2>Choose the surface you need to check.</h2>
                        <p>
                            Pick an area to reveal a focused set of searches and checks for your
                            migration pass.
                        </p>
                    </div>
                    <div className={styles.focusWorkbench}>
                        <div
                            className={styles.focusTabs}
                            role="group"
                            aria-label="Choose a migration focus"
                        >
                            {focusAreas.map(({ id, label, icon: Icon }) => (
                                <button
                                    aria-pressed={activeFocus === id}
                                    className={activeFocus === id ? styles.focusActive : ""}
                                    key={id}
                                    onClick={() => setActiveFocus(id)}
                                    type="button"
                                >
                                    <Icon aria-hidden="true" />
                                    <span>{label}</span>
                                    <FiArrowRight aria-hidden="true" />
                                </button>
                            ))}
                        </div>
                        <div className={styles.focusDetail}>
                            <span className={styles.focusIcon}>
                                <FocusIcon aria-hidden="true" />
                            </span>
                            <p className={styles.focusEyebrow}>FOCUSED REVIEW</p>
                            <h3>{focus.label}</h3>
                            <p className={styles.focusIntro}>{focus.intro}</p>
                            <ul>
                                {focus.checks.map((check) => (
                                    <li key={check}>
                                        <FiCheck aria-hidden="true" />
                                        {check}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                <section className={styles.workflow} id="migration-workflow">
                    <div className={styles.workflowIntro}>
                        <p className={styles.sectionLabel}>04 / MIGRATION WORKFLOW</p>
                        <h2>Keep each pass small and verifiable.</h2>
                        <p>
                            Make the source of a change obvious. That helps you spot regressions and
                            makes it simpler to pause or revert one part of the upgrade.
                        </p>
                    </div>
                    <ol>
                        {migrationPlan.map((step, index) => (
                            <li key={step.title}>
                                <span>{String(index + 1).padStart(2, "0")}</span>
                                <div>
                                    <b>{step.title}</b>
                                    <p>{step.text}</p>
                                </div>
                                <FiCheck aria-hidden="true" />
                            </li>
                        ))}
                    </ol>
                </section>

                <section className={styles.testPanel}>
                    <div className={styles.testIcon}>
                        <FiShield aria-hidden="true" />
                    </div>
                    <div className={styles.testCopy}>
                        <p className={styles.sectionLabel}>FINAL PASS / VERIFY BEFORE SHIPPING</p>
                        <h2>Check both visuals and behavior.</h2>
                        <p>
                            Run your automated checks, then use the app. A successful build cannot
                            tell you whether a collapsed navbar, validation message, or keyboard
                            interaction still behaves as expected.
                        </p>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" />
                            Responsive layout and overflow
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            Forms, validation, and focus
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            Dropdowns, modals, and collapse
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" />
                            Custom theme and production build
                        </li>
                    </ul>
                </section>

                <nav className={styles.nextNavigation} aria-label="Migration lesson navigation">
                    <NavLink to="/examples-and-upgrading/examples">
                        <FiArrowLeft aria-hidden="true" />
                        <span>
                            <small>PREVIOUS LESSON</small>
                            <b>Bootstrap examples</b>
                        </span>
                    </NavLink>
                    <NavLink to="/examples-and-upgrading">
                        <span>
                            <small>BACK TO SECTION</small>
                            <b>Examples and upgrading</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </main>
    );
};

export default Page;
