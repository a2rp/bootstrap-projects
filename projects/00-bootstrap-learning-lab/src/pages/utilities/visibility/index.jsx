import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiEye,
    FiEyeOff,
    FiExternalLink,
    FiInfo,
    FiLayers,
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

const VisibilityPage = () => {
    const [isVisible, setIsVisible] = useState(false);
    const visibilityClass = isVisible ? "visible" : "invisible";

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/utilities">Utilities</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Visibility</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiEye aria-hidden="true" /> UTILITIES / VISIBILITY
                        </p>
                        <h1>Hide a thing. Keep its place.</h1>
                        <p className={styles.heroText}>
                            Bootstrap visibility utilities make an element visible or invisible
                            without changing its display or removing it from the layout. Compare
                            that behavior with display utilities and screen-reader-only content.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#visibility-playground">
                                Try the visibility control <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/utilities/visibility/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official Bootstrap guide <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="A hidden card holding its place in a row"
                    >
                        <div className={styles.visualTop}>
                            <span>
                                <i /> VISIBLE / INVISIBLE / SAME SPACE
                            </span>
                            <FiLayers aria-hidden="true" />
                        </div>
                        <div className={styles.heroStage}>
                            <div className={styles.heroRow}>
                                <div>ONE</div>
                                <div className={styles.heroHidden}>
                                    <FiEyeOff aria-hidden="true" />
                                    <span>HIDDEN</span>
                                </div>
                                <div>THREE</div>
                            </div>
                            <div className={styles.heroMeasure}>
                                <i></i>
                                <span>THE MIDDLE SLOT REMAINS</span>
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>CSS PROPERTY</span>
                            <b>visibility: hidden</b>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Visibility changes what you see, not where it is.</h2>
                    </div>
                    <p className={styles.introText}>
                        The Bootstrap <code>invisible</code> utility sets{" "}
                        <code>visibility: hidden</code>. The element disappears visually, but still
                        takes up its layout space. The <code>visible</code> utility restores it.
                        Neither utility changes the element's display value.
                    </p>
                </section>

                <section className={styles.playgroundSection} id="visibility-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INTERACTIVE DEMO</p>
                            <h2>Toggle visibility and watch the layout stay put.</h2>
                        </div>
                        <p>
                            The control changes the visibility of the center card. The reserved slot
                            does not collapse, so the card on the right stays where it was.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controls}>
                            <div className={styles.controlHeading}>
                                <FiSliders aria-hidden="true" />
                                <b>Visibility control</b>
                                <span>LIVE</span>
                            </div>
                            <button
                                className={styles.toggleButton}
                                type="button"
                                aria-pressed={isVisible}
                                onClick={() => setIsVisible((current) => !current)}
                            >
                                {isVisible ? (
                                    <FiEye aria-hidden="true" />
                                ) : (
                                    <FiEyeOff aria-hidden="true" />
                                )}
                                {isVisible ? "Make invisible" : "Make visible"}
                            </button>
                            <div className={styles.utilityReadout}>
                                <span>CURRENT UTILITY</span>
                                <code>{visibilityClass}</code>
                                <small>visibility: {isVisible ? "visible" : "hidden"}</small>
                            </div>
                            <p className={styles.controlHint}>
                                <FiInfo aria-hidden="true" /> The hidden card remains in the
                                document flow and still reserves its original space.
                            </p>
                        </div>
                        <div className={styles.previewColumn}>
                            <div className={styles.previewHeader}>
                                <span>THREE FIXED GRID SLOTS</span>
                                <span>MIDDLE CARD: {isVisible ? "VISIBLE" : "INVISIBLE"}</span>
                            </div>
                            <div className={styles.previewSurface}>
                                <div className={styles.demoRow}>
                                    <article>
                                        <small>01</small>
                                        <b>First card</b>
                                        <span>Always visible</span>
                                    </article>
                                    <article
                                        className={
                                            isVisible ? styles.visibleCard : styles.invisibleCard
                                        }
                                        aria-hidden={!isVisible}
                                    >
                                        <small>02</small>
                                        <b>{isVisible ? "Second card" : "Hidden card"}</b>
                                        <span>
                                            {isVisible ? "Now visible" : "Space is reserved"}
                                        </span>
                                    </article>
                                    <article>
                                        <small>03</small>
                                        <b>Third card</b>
                                        <span>Does not move</span>
                                    </article>
                                </div>
                                <div className={styles.flowLabel}>
                                    <i></i>
                                    <span>THE GRID HAS THREE COLUMNS EITHER WAY</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.compareSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / VISIBILITY VS DISPLAY</p>
                            <h2>Pick based on what should happen to the space.</h2>
                        </div>
                        <p>
                            Invisible elements keep their layout slot. Display-none elements leave
                            the layout, so following content can move into the available space.
                        </p>
                    </div>
                    <div className={styles.compareGrid}>
                        <article>
                            <div className={styles.compareVisual}>
                                <div className={styles.compareRow}>
                                    <span>ITEM A</span>
                                    <span className={styles.invisibleSlot}>HIDDEN</span>
                                    <span>ITEM C</span>
                                </div>
                                <small>THE MIDDLE SLOT IS PRESERVED</small>
                            </div>
                            <div className={styles.compareCopy}>
                                <code>invisible</code>
                                <h3>Hide, preserve space</h3>
                                <p>
                                    Use when the surrounding layout should not shift while an
                                    element is hidden.
                                </p>
                                <ul>
                                    <li>
                                        <FiCheck aria-hidden="true" /> Same display value
                                    </li>
                                    <li>
                                        <FiCheck aria-hidden="true" /> Keeps its layout space
                                    </li>
                                    <li>
                                        <FiCheck aria-hidden="true" /> Hidden from assistive
                                        technology
                                    </li>
                                </ul>
                            </div>
                        </article>
                        <article>
                            <div className={styles.compareVisual}>
                                <div className={styles.compareRow}>
                                    <span>ITEM A</span>
                                    <span className={styles.displayGone}>REMOVED</span>
                                    <span>ITEM C</span>
                                </div>
                                <small>THE NEXT ITEM MOVES INTO THE GAP</small>
                            </div>
                            <div className={styles.compareCopy}>
                                <code>d-none</code>
                                <h3>Remove from layout</h3>
                                <p>
                                    Use when the element should not take up space at the current
                                    responsive breakpoint.
                                </p>
                                <ul>
                                    <li>
                                        <FiCheck aria-hidden="true" /> Sets display to none
                                    </li>
                                    <li>
                                        <FiCheck aria-hidden="true" /> Frees its layout space
                                    </li>
                                    <li>
                                        <FiCheck aria-hidden="true" /> Hidden from assistive
                                        technology
                                    </li>
                                </ul>
                            </div>
                        </article>
                    </div>
                    <CodeBlock label="DISPLAY UTILITIES ARE A DIFFERENT TOOL">
                        {
                            '<div class="invisible">I still reserve space</div>\n<div class="d-none">I am removed from layout</div>\n<div class="d-none d-md-block">Hidden on small screens, displayed from md</div>'
                        }
                    </CodeBlock>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / ACCESSIBILITY MATTERS</p>
                            <h2>Invisible content is hidden from screen readers too.</h2>
                        </div>
                        <p>
                            Bootstrap documents that content with <code>invisible</code> is hidden
                            visually and from assistive technology. Don't use it when content should
                            remain available to screen-reader users.
                        </p>
                    </div>
                    <div className={styles.accessibilityGrid}>
                        <article className={styles.visibilityCard}>
                            <div>
                                <FiEyeOff aria-hidden="true" />
                                <span>VISUAL AND ASSISTIVE TECHNOLOGY HIDDEN</span>
                            </div>
                            <b>invisible</b>
                            <p>
                                Use for content that should be unavailable while preserving its
                                layout space.
                            </p>
                        </article>
                        <article className={styles.visuallyHiddenCard}>
                            <div>
                                <FiEye aria-hidden="true" />
                                <span>VISUALLY HIDDEN, STILL ACCESSIBLE</span>
                            </div>
                            <b>visually-hidden</b>
                            <p>
                                Use the helper when text should be available to screen readers but
                                not shown on screen.
                            </p>
                        </article>
                        <article className={styles.visibleCardDemo}>
                            <div>
                                <FiEye aria-hidden="true" />
                                <span>VISIBLE TO EVERYONE</span>
                            </div>
                            <b>visible</b>
                            <p>
                                Restore visibility when an element should be seen and read normally.
                            </p>
                        </article>
                    </div>
                    <p className={styles.accessNote}>
                        <FiInfo aria-hidden="true" /> For interactive content, also consider focus
                        behavior. Hiding a focused control can confuse keyboard users. Move focus
                        appropriately when changing menus, dialogs, or other interactive regions.
                    </p>
                </section>

                <section className={styles.positionSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / LAYOUT EXAMPLE</p>
                            <h2>Reserve a slot while data is being prepared.</h2>
                        </div>
                        <p>
                            Visibility can prevent a neighboring item from shifting when the design
                            needs a consistent slot. For loading states, make the state
                            understandable and expose progress appropriately.
                        </p>
                    </div>
                    <div className={styles.slotDemo}>
                        <div className={styles.slotToolbar}>
                            <span>RECENT ACTIVITY</span>
                            <span>3 ITEMS</span>
                        </div>
                        <div className={styles.activityRow}>
                            <span className={styles.activityIcon}>A</span>
                            <div>
                                <b>Project added</b>
                                <small>Today, 10:42 AM</small>
                            </div>
                            <span className={styles.activityStatus}>DONE</span>
                        </div>
                        <div className={styles.activityRow}>
                            <span className={styles.activityIcon}>B</span>
                            <div>
                                <b>Report is processing</b>
                                <small>Updating the summary now</small>
                            </div>
                            <span className={styles.pendingStatus}>WAITING</span>
                        </div>
                        <div className={styles.activityRow}>
                            <span className={styles.activityIcon}>C</span>
                            <div>
                                <b>Notification sent</b>
                                <small>Today, 10:38 AM</small>
                            </div>
                            <span className={styles.activityStatus}>DONE</span>
                        </div>
                        <p className={styles.slotCaption}>
                            A fixed-width status slot keeps labels aligned across rows.
                        </p>
                    </div>
                    <CodeBlock label="STABLE STATUS SLOT">
                        {
                            '<div class="d-flex align-items-center">\n  <span class="status-slot">\n    <span class="invisible">Waiting</span>\n  </span>\n  <span>Report is processing</span>\n</div>'
                        }
                    </CodeBlock>
                    <p className={styles.note}>
                        <FiInfo aria-hidden="true" /> If a reserved element is hidden, assistive
                        technology cannot announce its text. Provide a separate accessible status
                        message when users need to know about the update.
                    </p>
                </section>

                <section className={styles.decisionSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / CHOOSE THE RIGHT APPROACH</p>
                            <h2>Visibility, display, or screen-reader helper?</h2>
                        </div>
                        <p>
                            Decide whether the content should occupy space and who should be able to
                            perceive it. These techniques solve different problems.
                        </p>
                    </div>
                    <div className={styles.decisionTable}>
                        <div className={styles.decisionHeader}>
                            <span>GOAL</span>
                            <span>UTILITY</span>
                            <span>RESULT</span>
                        </div>
                        <div>
                            <b>Hide visually and preserve the slot</b>
                            <code>invisible</code>
                            <span>
                                Not visible, space remains, unavailable to assistive technology
                            </span>
                        </div>
                        <div>
                            <b>Hide visually and collapse the slot</b>
                            <code>d-none</code>
                            <span>
                                Not displayed, no layout space, unavailable to assistive technology
                            </span>
                        </div>
                        <div>
                            <b>Hide visually but keep accessible text</b>
                            <code>visually-hidden</code>
                            <span>Not visually displayed, remains available to screen readers</span>
                        </div>
                        <div>
                            <b>Show content in both visual and reading order</b>
                            <code>visible</code>
                            <span>Visible and available normally</span>
                        </div>
                    </div>
                </section>

                <section className={styles.patternSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>06 / RESPONSIVE VISIBILITY</p>
                            <h2>Use display utilities when a breakpoint should change layout.</h2>
                        </div>
                        <p>
                            Visibility utilities are not responsive display controls. To show
                            something at one breakpoint and hide it at another, combine responsive
                            display classes such as <code>d-none</code> and <code>d-md-block</code>.
                        </p>
                    </div>
                    <div className={styles.patternGrid}>
                        <article>
                            <span>SMALL VIEWPORT</span>
                            <div className={styles.screenDemo}>
                                <div></div>
                                <div></div>
                                <i></i>
                            </div>
                            <code>d-block d-md-none</code>
                            <p>Displayed below the medium breakpoint.</p>
                        </article>
                        <article>
                            <span>MEDIUM AND WIDER</span>
                            <div className={`${styles.screenDemo} ${styles.wideScreen}`}>
                                <div></div>
                                <div></div>
                                <i></i>
                            </div>
                            <code>d-none d-md-block</code>
                            <p>Hidden below medium, displayed from medium upward.</p>
                        </article>
                    </div>
                    <CodeBlock label="RESPONSIVE DISPLAY">
                        {
                            '<nav class="d-none d-md-flex">\n  Desktop navigation\n</nav>\n\n<button class="d-inline-flex d-md-none">\n  Open menu\n</button>'
                        }
                    </CodeBlock>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.practiceHeading}>
                        <div>
                            <p className={styles.eyebrow}>07 / PRACTICE</p>
                            <h2>Exercises with answers.</h2>
                        </div>
                        <p>
                            Think about layout space and assistive technology before selecting a
                            utility.
                        </p>
                    </div>
                    <div className={styles.exerciseList}>
                        <details>
                            <summary>
                                <span>01</span>
                                <b>Which class hides an element but preserves its layout space?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> <code>invisible</code>. It applies{" "}
                                <code>visibility: hidden</code> and keeps the element's layout
                                space.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>02</span>
                                <b>
                                    Does <code>invisible</code> change an element's display value?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> No. Visibility utilities leave the display
                                value unchanged.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>03</span>
                                <b>Which utility removes an element from the layout completely?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> <code>d-none</code>. It sets display to
                                none, so the element does not occupy layout space.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>04</span>
                                <b>
                                    Will screen readers announce text inside an invisible element?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> Bootstrap's documentation says invisible
                                content is also hidden from assistive technology. Use{" "}
                                <code>visually-hidden</code> when text should remain available to
                                screen readers.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>05</span>
                                <b>
                                    How do you show a block only at the medium breakpoint and above?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> Use <code>d-none d-md-block</code>. It is a
                                responsive display pattern, not a visibility utility.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>06</span>
                                <b>Should a hidden focused button simply disappear?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> Avoid leaving keyboard focus in content
                                that has just been hidden. Manage focus to a logical control when
                                hiding menus, dialogs, and other interactive regions.
                            </p>
                        </details>
                    </div>
                </section>

                <section className={styles.challengeSection}>
                    <div className={styles.challengeIntro}>
                        <p className={styles.eyebrow}>08 / MINI CHALLENGE</p>
                        <h2>Keep a status column aligned.</h2>
                        <p>
                            Create three activity rows with a fixed-width status area. One row is
                            waiting, but other row labels must keep their alignment.
                        </p>
                        <div className={styles.challengePreview}>
                            <div>
                                <b>Saved</b>
                                <span>DONE</span>
                            </div>
                            <div>
                                <b>Working</b>
                                <span className={styles.challengeInvisible}>WAITING</span>
                            </div>
                            <div>
                                <b>Published</b>
                                <span>DONE</span>
                            </div>
                        </div>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <CodeBlock label="SOLUTION">
                            {
                                '<div class="d-flex align-items-center">\n  <span class="status-slot">\n    <span class="invisible">Waiting</span>\n  </span>\n  <span>Working</span>\n</div>\n\n.status-slot {\n  display: inline-block;\n  width: 5rem;\n}'
                            }
                        </CodeBlock>
                        <p>
                            <FiCheck aria-hidden="true" /> The slot has a stable width, and
                            visibility hides the label while preserving its place.
                        </p>
                    </div>
                </section>

                <section className={styles.accessSection}>
                    <div className={styles.accessHeading}>
                        <FiInfo aria-hidden="true" />
                        <div>
                            <p className={styles.eyebrow}>ACCESSIBILITY CHECK</p>
                            <h2>Choose who should still be able to find the content.</h2>
                        </div>
                    </div>
                    <div className={styles.accessGrid}>
                        <p>
                            Visual hiding and assistive-technology hiding are separate design
                            decisions. Check the intended audience for the content and whether users
                            can still reach controls by keyboard.
                        </p>
                        <ul>
                            <li>
                                <FiCheck aria-hidden="true" /> Use <code>visually-hidden</code> for
                                screen-reader-only labels.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Don't hide the only accessible name
                                of a control.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Move focus when hiding interactive
                                regions.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Use <code>d-none</code> when the slot
                                should collapse.
                            </li>
                        </ul>
                    </div>
                </section>

                <section className={styles.recapSection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Choose what disappears and what stays.</h2>
                    </div>
                    <div className={styles.recapGrid}>
                        <span>
                            <b>visible</b>
                            <small>shown normally</small>
                        </span>
                        <span>
                            <b>invisible</b>
                            <small>hidden, space remains</small>
                        </span>
                        <span>
                            <b>d-none</b>
                            <small>hidden, space collapses</small>
                        </span>
                        <span>
                            <b>visually-hidden</b>
                            <small>screen-reader available</small>
                        </span>
                        <span>
                            <b>d-md-*</b>
                            <small>responsive display change</small>
                        </span>
                    </div>
                </section>

                <nav className={styles.topicNavigation} aria-label="Utilities topic navigation">
                    <NavLink to="/utilities/vertical-alignment">
                        <FiArrowLeft aria-hidden="true" />
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>Vertical alignment</b>
                        </span>
                    </NavLink>
                    <NavLink to="/utilities/z-index">
                        <span>
                            <small>NEXT TOPIC</small>
                            <b>Z-index</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default VisibilityPage;
