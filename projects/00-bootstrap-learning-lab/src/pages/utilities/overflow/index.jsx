import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiInfo,
    FiMove,
    FiSliders,
    FiMaximize2,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const modes = ["auto", "hidden", "visible", "scroll"];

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

const OverflowPage = () => {
    const [mode, setMode] = useState("auto");
    const [axis, setAxis] = useState("y");
    const utility = axis === "both" ? `overflow-${mode}` : `overflow-${axis}-${mode}`;

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/utilities">Utilities</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Overflow</span>
                </nav>
                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiMove aria-hidden="true" /> UTILITIES / OVERFLOW
                        </p>
                        <h1>Let content scroll, clip, or stay in view.</h1>
                        <p className={styles.heroText}>
                            Bootstrap overflow utilities control what happens when content is larger
                            than its box. Learn the four behaviors, choose an axis, and make
                            scrollable regions work for keyboard and touch users.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#overflow-playground">
                                Try the overflow controls <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/utilities/overflow/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official Bootstrap guide <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div className={styles.heroVisual}>
                        <div className={styles.visualTop}>
                            <span>
                                <i /> BOX / CONTENT / SCROLL
                            </span>
                            <FiMaximize2 aria-hidden="true" />
                        </div>
                        <div className={styles.heroBox}>
                            <span className={styles.heroTag}>FIXED HEIGHT BOX</span>
                            <p>
                                Content can be taller than this visible area. Choose whether the
                                extra content scrolls, clips, or remains outside the box.
                            </p>
                            <div className={styles.heroRuler}></div>
                            <small>OVERFLOW AREA</small>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>UTILITY EXAMPLE</span>
                            <b>overflow-auto</b>
                        </div>
                    </div>
                </header>
                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Overflow matters when content exceeds its box.</h2>
                    </div>
                    <p className={styles.introText}>
                        A box needs a constrained width or height before overflow becomes visible.
                        Bootstrap utilities set what happens to content beyond that box: let it
                        scroll when needed, always show a scrollbar, clip it, or let it extend
                        outside. By default, these utility classes are not responsive.
                    </p>
                </section>
                <section className={styles.playgroundSection} id="overflow-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INTERACTIVE OVERFLOW PLAYGROUND</p>
                            <h2>Change the rule on a fixed-size box.</h2>
                        </div>
                        <p>
                            Choose the overflow behavior and the axis. The sample text is
                            deliberately longer than its frame so you can compare the outcomes.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controls}>
                            <div className={styles.controlHeading}>
                                <FiSliders aria-hidden="true" />
                                <b>Preview controls</b>
                                <span>LIVE</span>
                            </div>
                            <label className={styles.selectControl}>
                                <span>Overflow behavior</span>
                                <select
                                    value={mode}
                                    onChange={(event) => setMode(event.target.value)}
                                >
                                    {modes.map((item) => (
                                        <option value={item} key={item}>
                                            {item}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <label className={styles.selectControl}>
                                <span>Overflow direction</span>
                                <select
                                    value={axis}
                                    onChange={(event) => setAxis(event.target.value)}
                                >
                                    <option value="y">Vertical axis</option>
                                    <option value="x">Horizontal axis</option>
                                    <option value="both">Both axes</option>
                                </select>
                            </label>
                            <p className={styles.controlHint}>
                                <FiInfo aria-hidden="true" /> Try auto and scroll, then compare
                                hidden and visible. Scrollable preview areas are keyboard focusable.
                            </p>
                        </div>
                        <div className={styles.previewColumn}>
                            <div className={styles.previewHeader}>
                                <span>LIVE BOX PREVIEW</span>
                                <span>
                                    {axis.toUpperCase()} AXIS / {mode.toUpperCase()}
                                </span>
                            </div>
                            <div className={styles.previewSurface}>
                                <div className={styles.previewMeta}>
                                    <span>LONG CONTENT SAMPLE</span>
                                    <span>Frame: 320 × 185</span>
                                </div>
                                <div
                                    className={`${styles.previewFrame} ${axis === "x" ? styles.horizontalPreview : ""}`}
                                >
                                    <div
                                        className={styles.previewContent}
                                        style={
                                            axis === "x"
                                                ? { overflowX: mode }
                                                : axis === "y"
                                                  ? { overflowY: mode }
                                                  : { overflow: mode }
                                        }
                                        tabIndex={0}
                                        aria-label="Scrollable overflow example"
                                    >
                                        <div className={styles.contentStrip}>
                                            <b>01 / Plan the layout</b>
                                            <p>
                                                Set the frame size first. The overflow rule only
                                                becomes useful when the content does not fit inside
                                                its available space.
                                            </p>
                                            <b>02 / Choose a behavior</b>
                                            <p>
                                                Auto allows scrolling when needed. Hidden clips
                                                extra content. Visible lets it draw outside. Scroll
                                                always provides a scrollable box.
                                            </p>
                                            <b>03 / Check every device</b>
                                            <p>
                                                Confirm that text, controls, and focus indicators
                                                remain reachable when the content is larger than the
                                                container.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className={styles.previewFoot}>
                                    <span>GENERATED UTILITY</span>
                                    <code>{utility}</code>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className={styles.valuesSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / FOUR BEHAVIORS</p>
                            <h2>Choose how the extra content behaves.</h2>
                        </div>
                        <p>
                            These classes set overflow. They do not create a useful box size or
                            decide your page layout for you.
                        </p>
                    </div>
                    <div className={styles.behaviorGrid}>
                        <article className={styles.behaviorCard}>
                            <div className={styles.behaviorVisual}>
                                <div className={styles.autoDemo}>
                                    <span>content continues...</span>
                                    <span>content continues...</span>
                                </div>
                                <b>AUTO</b>
                            </div>
                            <div className={styles.behaviorCopy}>
                                <h3>Scroll when necessary</h3>
                                <p>
                                    Use <code>overflow-auto</code> when content may sometimes be
                                    larger. A scrollbar appears when the box needs scrolling.
                                </p>
                                <code>overflow-auto</code>
                            </div>
                        </article>
                        <article className={styles.behaviorCard}>
                            <div className={styles.behaviorVisual}>
                                <div className={styles.hiddenDemo}>
                                    <span>Some text is cut off below</span>
                                </div>
                                <b>HIDDEN</b>
                            </div>
                            <div className={styles.behaviorCopy}>
                                <h3>Clip the overflow</h3>
                                <p>
                                    Use <code>overflow-hidden</code> for deliberate visual cropping.
                                    Hidden content is not reachable by scrolling that box.
                                </p>
                                <code>overflow-hidden</code>
                            </div>
                        </article>
                        <article className={styles.behaviorCard}>
                            <div className={styles.behaviorVisual}>
                                <div className={styles.visibleDemo}>
                                    <span>Extends beyond box</span>
                                </div>
                                <b>VISIBLE</b>
                            </div>
                            <div className={styles.behaviorCopy}>
                                <h3>Let content extend</h3>
                                <p>
                                    Use <code>overflow-visible</code> when content should paint
                                    outside its box. It can overlap nearby content.
                                </p>
                                <code>overflow-visible</code>
                            </div>
                        </article>
                        <article className={styles.behaviorCard}>
                            <div className={styles.behaviorVisual}>
                                <div className={styles.scrollDemo}>
                                    <span>Scroll area</span>
                                </div>
                                <b>SCROLL</b>
                            </div>
                            <div className={styles.behaviorCopy}>
                                <h3>Always allow scrolling</h3>
                                <p>
                                    Use <code>overflow-scroll</code> when the box should always be
                                    scrollable, even if the content currently fits.
                                </p>
                                <code>overflow-scroll</code>
                            </div>
                        </article>
                    </div>
                </section>
                <section className={styles.axesSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / CONTROL ONE AXIS</p>
                            <h2>Scroll sideways or vertically.</h2>
                        </div>
                        <p>
                            Use axis-specific classes for wide tables, horizontal galleries, or tall
                            panels. Set a box width or height so the axis has a boundary.
                        </p>
                    </div>
                    <div className={styles.axisGrid}>
                        <article className={styles.axisCard}>
                            <div className={styles.axisHeading}>
                                <span>HORIZONTAL</span>
                                <code>overflow-x-auto</code>
                            </div>
                            <div
                                className={styles.horizontalDemo}
                                tabIndex={0}
                                aria-label="Horizontally scrollable set of feature cards"
                            >
                                <div>
                                    <b>01</b>
                                    <span>Responsive layout</span>
                                </div>
                                <div>
                                    <b>02</b>
                                    <span>Touch-friendly cards</span>
                                </div>
                                <div>
                                    <b>03</b>
                                    <span>Scrollable table</span>
                                </div>
                                <div>
                                    <b>04</b>
                                    <span>More content</span>
                                </div>
                            </div>
                            <p>
                                Good for content that naturally reads across, such as a wide data
                                table. Keep the scrollbar and provide a clear cue that more columns
                                exist.
                            </p>
                        </article>
                        <article className={styles.axisCard}>
                            <div className={styles.axisHeading}>
                                <span>VERTICAL</span>
                                <code>overflow-y-auto</code>
                            </div>
                            <div
                                className={styles.verticalDemo}
                                tabIndex={0}
                                aria-label="Vertically scrollable list of updates"
                            >
                                {[
                                    "Design tokens are ready",
                                    "The new layout is available",
                                    "Review the accessibility notes",
                                    "Publish the updated guide",
                                    "Check the mobile view",
                                ].map((item, index) => (
                                    <div key={item}>
                                        <b>0{index + 1}</b>
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                            <p>
                                Good for a panel with a known height, such as a message list. Make
                                the scrollable region keyboard reachable when appropriate.
                            </p>
                        </article>
                    </div>
                </section>
                <section className={styles.codeSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / PRACTICAL TABLE</p>
                            <h2>Keep a wide table inside the page.</h2>
                        </div>
                        <p>
                            A horizontal scroll wrapper prevents a wide table from forcing the whole
                            page to overflow on a narrow screen.
                        </p>
                    </div>
                    <div className={styles.codeLayout}>
                        <CodeBlock label="HTML">
                            {
                                '<div class="table-responsive overflow-x-auto" tabindex="0" aria-label="Scrollable project table">\n  <table class="table">\n    <thead>\n      <tr><th>Project</th><th>Status</th><th>Owner</th><th>Updated</th></tr>\n    </thead>\n    <tbody>\n      <tr><td>Learning portal</td><td>In progress</td><td>Team A</td><td>Today</td></tr>\n    </tbody>\n  </table>\n</div>'
                            }
                        </CodeBlock>
                        <aside className={styles.codeAside}>
                            <span className={styles.asideIcon}>
                                <FiInfo aria-hidden="true" />
                            </span>
                            <h3>Why contain the scroll?</h3>
                            <p>
                                The wrapper becomes the horizontal scroll area instead of making the
                                entire document wider. The table keeps its columns readable instead
                                of compressing every cell.
                            </p>
                            <div>
                                <b>Remember</b>
                                <span>
                                    <FiCheck aria-hidden="true" /> Add an accessible name for the
                                    region
                                </span>
                                <span>
                                    <FiCheck aria-hidden="true" /> Keep the keyboard focus visible
                                </span>
                                <span>
                                    <FiCheck aria-hidden="true" /> Do not clip important content
                                    without a way to reach it
                                </span>
                            </div>
                        </aside>
                    </div>
                </section>
                <section className={styles.responsiveSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / RESPONSIVE LAYOUTS</p>
                            <h2>Overflow utilities are not responsive by default.</h2>
                        </div>
                        <p>
                            Unlike many Bootstrap utilities, the documented overflow classes do not
                            include breakpoint variants by default. Use a media query in your own
                            CSS if behavior should change at a screen width.
                        </p>
                    </div>
                    <div className={styles.responsiveLayout}>
                        <div className={styles.devicePreview}>
                            <div>
                                <span>NARROW VIEW</span>
                                <b>scroll locally</b>
                            </div>
                            <div>
                                <span>WIDE VIEW</span>
                                <b>content fits</b>
                            </div>
                            <div className={styles.deviceRail}>
                                <i></i>
                                <i></i>
                                <i></i>
                                <i></i>
                            </div>
                        </div>
                        <div className={styles.responsiveCopy}>
                            <h3>Example: change behavior with your own CSS</h3>
                            <p>
                                The class below is a custom project rule, not a built-in Bootstrap
                                breakpoint utility. It allows horizontal scrolling on narrow screens
                                and restores visible overflow when there is enough room.
                            </p>
                            <CodeBlock label="CUSTOM CSS">
                                {
                                    ".wide-strip {\n  overflow-x: auto;\n}\n\n@media (min-width: 768px) {\n  .wide-strip {\n    overflow-x: visible;\n  }\n}"
                                }
                            </CodeBlock>
                        </div>
                    </div>
                </section>
                <section className={styles.accessSection}>
                    <div className={styles.accessHeading}>
                        <span>
                            <FiInfo aria-hidden="true" />
                        </span>
                        <div>
                            <p className={styles.eyebrow}>ACCESSIBILITY AND USABILITY</p>
                            <h2>Make scrolling content easy to discover and reach.</h2>
                        </div>
                    </div>
                    <div className={styles.accessGrid}>
                        <p>
                            Overflow can hide information outside a frame. Tell people when an area
                            scrolls, keep focus indicators visible, and test with a keyboard and
                            touch. A scrollable region may need a label and keyboard focus,
                            especially when it contains a wide table or a long list.
                        </p>
                        <ul>
                            <li>
                                <FiCheck aria-hidden="true" /> Use <code>overflow-auto</code> when
                                scrolling is only sometimes needed.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Give independently scrollable areas
                                an accessible name.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Avoid clipping menus, focus rings,
                                and important labels.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Do not make a region too small to
                                read comfortably.
                            </li>
                        </ul>
                    </div>
                </section>
                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>06 / PRACTICE</p>
                            <h2>Exercises with answers.</h2>
                        </div>
                        <p>
                            Think through the layout first, then open the answer for a short
                            explanation.
                        </p>
                    </div>
                    <div className={styles.exerciseList}>
                        <details>
                            <summary>
                                <span>01</span>
                                <b>Which class scrolls only when content needs more room?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> <code>overflow-auto</code>. It allows
                                scrolling when content overflows the constrained box.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>02</span>
                                <b>
                                    You need a horizontal table region. Which axis utility should
                                    you use?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> Use <code>overflow-x-auto</code> on a
                                wrapper with a constrained width. It allows the wrapper, rather than
                                the whole page, to scroll sideways.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>03</span>
                                <b>Does overflow-hidden provide a way to reach the clipped text?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> No. It clips overflow and does not provide
                                scrolling. Use it only when cropping is intentional and important
                                information is available another way.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>04</span>
                                <b>What dimensions help overflow-auto demonstrate scrolling?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> Give the box a constrained dimension on the
                                overflowing axis, such as a fixed or max height for vertical
                                scrolling or a width for horizontal scrolling.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>05</span>
                                <b>
                                    Are overflow utility classes responsive by default in Bootstrap
                                    5.3?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> No. The documented overflow utilities are
                                not responsive by default. Use custom media-query CSS if the
                                behavior must change by viewport size.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>06</span>
                                <b>
                                    What should you consider for an independently scrollable panel?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> Give it a clear accessible name, make sure
                                keyboard users can reach and scroll it when needed, and ensure
                                content and focus indicators are not clipped.
                            </p>
                        </details>
                    </div>
                </section>
                <section className={styles.challengeSection}>
                    <div className={styles.challengeIntro}>
                        <p className={styles.eyebrow}>07 / MINI CHALLENGE</p>
                        <h2>Make a mobile-friendly comparison table.</h2>
                        <p>
                            Create a table that may be wider than its card. Keep the page from
                            expanding sideways, allow keyboard users to focus the scroll region, and
                            give that region a useful label.
                        </p>
                        <div className={styles.challengePreview}>
                            <div
                                className={styles.challengeTable}
                                tabIndex={0}
                                aria-label="Scrollable comparison table example"
                            >
                                <div className={styles.tableRow}>
                                    <b>PLAN</b>
                                    <b>STORAGE</b>
                                    <b>SUPPORT</b>
                                    <b>PRICE</b>
                                </div>
                                <div className={styles.tableRow}>
                                    <span>Starter</span>
                                    <span>5 GB</span>
                                    <span>Email</span>
                                    <span>$0</span>
                                </div>
                                <div className={styles.tableRow}>
                                    <span>Studio</span>
                                    <span>100 GB</span>
                                    <span>Priority</span>
                                    <span>$12</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <CodeBlock label="CHALLENGE ANSWER">
                            {
                                '<div class="table-responsive overflow-x-auto" tabindex="0" aria-label="Scrollable plan comparison">\n  <table class="table">\n    <thead>\n      <tr><th>Plan</th><th>Storage</th><th>Support</th><th>Price</th></tr>\n    </thead>\n    <tbody>\n      <tr><td>Starter</td><td>5 GB</td><td>Email</td><td>$0</td></tr>\n      <tr><td>Studio</td><td>100 GB</td><td>Priority</td><td>$12</td></tr>\n    </tbody>\n  </table>\n</div>'
                            }
                        </CodeBlock>
                        <p>
                            <FiCheck aria-hidden="true" /> The wrapper owns horizontal overflow and
                            can receive keyboard focus. Its accessible label explains the scroll
                            region.
                        </p>
                    </div>
                </section>
                <section className={styles.recapSection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Constrain the box, then choose a behavior.</h2>
                    </div>
                    <div className={styles.recapGrid}>
                        <span>
                            <b>auto</b>
                            <small>scroll if needed</small>
                        </span>
                        <span>
                            <b>hidden</b>
                            <small>clip overflow</small>
                        </span>
                        <span>
                            <b>visible</b>
                            <small>let it extend</small>
                        </span>
                        <span>
                            <b>scroll</b>
                            <small>always scrollable</small>
                        </span>
                        <span>
                            <b>x / y</b>
                            <small>choose an axis</small>
                        </span>
                    </div>
                </section>
                <nav className={styles.topicNavigation} aria-label="Utilities topic navigation">
                    <NavLink to="/utilities/opacity">
                        <FiArrowLeft aria-hidden="true" />
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>Opacity</b>
                        </span>
                    </NavLink>
                    <NavLink to="/utilities/position">
                        <span>
                            <small>NEXT TOPIC</small>
                            <b>Position</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default OverflowPage;
