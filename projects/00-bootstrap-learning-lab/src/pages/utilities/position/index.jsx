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
    FiTarget,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const anchors = {
    "top-start": { top: "0%", left: "0%", transform: "translate(0, 0)", utility: "top-0 start-0" },
    "top-center": {
        top: "0%",
        left: "50%",
        transform: "translate(-50%, 0)",
        utility: "top-0 start-50 translate-middle-x",
    },
    "top-end": { top: "0%", right: "0%", transform: "translate(0, 0)", utility: "top-0 end-0" },
    center: {
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        utility: "top-50 start-50 translate-middle",
    },
    "bottom-start": {
        bottom: "0%",
        left: "0%",
        transform: "translate(0, 0)",
        utility: "bottom-0 start-0",
    },
    "bottom-center": {
        bottom: "0%",
        left: "50%",
        transform: "translate(-50%, 0)",
        utility: "bottom-0 start-50 translate-middle-x",
    },
    "bottom-end": {
        bottom: "0%",
        right: "0%",
        transform: "translate(0, 0)",
        utility: "bottom-0 end-0",
    },
};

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

const PositionPage = () => {
    const [anchor, setAnchor] = useState("top-end");
    const selected = anchors[anchor];
    const { utility, ...positionStyle } = selected;

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/utilities">Utilities</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Position</span>
                </nav>
                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiTarget aria-hidden="true" /> UTILITIES / POSITION
                        </p>
                        <h1>Place elements where the layout needs them.</h1>
                        <p className={styles.heroText}>
                            Bootstrap position utilities set an element's positioning mode, anchor
                            it to an edge, or center it with transforms. Learn how the parent
                            creates the reference frame and when sticky or fixed positioning fits.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#position-playground">
                                Try the position controls <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/utilities/position/"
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
                                <i /> PARENT / ANCHOR / ELEMENT
                            </span>
                            <FiMove aria-hidden="true" />
                        </div>
                        <div className={styles.heroCanvas}>
                            <span className={styles.canvasLabel}>POSITIONED PARENT</span>
                            <div className={styles.heroCard}>
                                <b>Project update</b>
                                <small>New activity is ready to review.</small>
                                <span className={styles.heroBadge}>3 NEW</span>
                            </div>
                            <div className={styles.axisMark}>
                                <i></i>
                                <i></i>
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>BADGE ANCHOR</span>
                            <b>top-0 end-0</b>
                        </div>
                    </div>
                </header>
                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Positioning has two parts: mode and placement.</h2>
                    </div>
                    <p className={styles.introText}>
                        The position utility chooses how an element participates in layout. Edge
                        utilities choose a top, bottom, start, or end offset. For an absolutely
                        positioned child, a positioned ancestor usually provides the reference box.
                        Bootstrap's quick position classes are not responsive by default.
                    </p>
                </section>
                <section className={styles.playgroundSection} id="position-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INTERACTIVE POSITION PLAYGROUND</p>
                            <h2>Move a badge around its parent card.</h2>
                        </div>
                        <p>
                            The card is the positioned parent. Choose an anchor to see the badge
                            move and inspect the utility classes that describe it.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controls}>
                            <div className={styles.controlHeading}>
                                <FiSliders aria-hidden="true" />
                                <b>Placement control</b>
                                <span>LIVE</span>
                            </div>
                            <label className={styles.selectControl}>
                                <span>Badge anchor</span>
                                <select
                                    value={anchor}
                                    onChange={(event) => setAnchor(event.target.value)}
                                >
                                    {Object.keys(anchors).map((key) => (
                                        <option value={key} key={key}>
                                            {key.split("-").join(" ")}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <p className={styles.controlHint}>
                                <FiInfo aria-hidden="true" /> The card uses position-relative. The
                                badge uses position-absolute plus edge and translate utilities.
                            </p>
                            <div className={styles.utilityReadout}>
                                <span>GENERATED CLASSES</span>
                                <code>position-absolute {utility}</code>
                            </div>
                        </div>
                        <div className={styles.previewColumn}>
                            <div className={styles.previewHeader}>
                                <span>LIVE PARENT AND CHILD</span>
                                <span>{anchor.split("-").join(" ").toUpperCase()}</span>
                            </div>
                            <div className={styles.previewSurface}>
                                <div className={styles.parentFrame}>
                                    <span className={styles.parentLabel}>position-relative</span>
                                    <div className={styles.projectCard}>
                                        <div className={styles.projectIcon}>AR</div>
                                        <div>
                                            <b>Workspace</b>
                                            <p>2 new project updates</p>
                                        </div>
                                        <span className={styles.projectDots}>•••</span>
                                        <span
                                            className={styles.positionBadge}
                                            style={positionStyle}
                                        >
                                            3 new
                                        </span>
                                    </div>
                                    <div className={styles.anchorGuide} aria-hidden="true">
                                        <i></i>
                                        <i></i>
                                        <i></i>
                                        <i></i>
                                    </div>
                                </div>
                                <div className={styles.previewFoot}>
                                    <span>
                                        ABSOLUTE CHILD IS PLACED RELATIVE TO ITS POSITIONED PARENT
                                    </span>
                                    <FiCheck aria-hidden="true" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className={styles.modesSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / POSITION MODES</p>
                            <h2>Choose how the element relates to normal flow.</h2>
                        </div>
                        <p>
                            Use the mode that describes the behavior you need. Positioning is not a
                            substitute for flexbox or grid when those tools can express the layout
                            directly.
                        </p>
                    </div>
                    <div className={styles.modeGrid}>
                        <article className={styles.modeCard}>
                            <div className={styles.modeVisual}>
                                <span className={styles.staticBlock}>STATIC</span>
                                <span className={styles.modeCode}>position-static</span>
                            </div>
                            <div className={styles.modeCopy}>
                                <h3>Static</h3>
                                <p>
                                    Normal document flow. Top, start, bottom, and end offsets do not
                                    position a static element.
                                </p>
                                <code>position-static</code>
                            </div>
                        </article>
                        <article className={styles.modeCard}>
                            <div className={styles.modeVisual}>
                                <span className={styles.relativeBlock}>RELATIVE</span>
                                <span className={styles.modeCode}>position-relative</span>
                            </div>
                            <div className={styles.modeCopy}>
                                <h3>Relative</h3>
                                <p>
                                    Keep the element's normal space, then offset its painted
                                    position. It can also establish a reference for absolute
                                    children.
                                </p>
                                <code>position-relative</code>
                            </div>
                        </article>
                        <article className={styles.modeCard}>
                            <div className={styles.modeVisual}>
                                <span className={styles.absoluteFrame}>
                                    <i>ABSOLUTE</i>
                                </span>
                                <span className={styles.modeCode}>position-absolute</span>
                            </div>
                            <div className={styles.modeCopy}>
                                <h3>Absolute</h3>
                                <p>
                                    Take the element out of normal flow and place it against the
                                    nearest positioned ancestor.
                                </p>
                                <code>position-absolute</code>
                            </div>
                        </article>
                        <article className={styles.modeCard}>
                            <div className={styles.modeVisual}>
                                <span className={styles.fixedBlock}>FIXED</span>
                                <span className={styles.modeCode}>position-fixed</span>
                            </div>
                            <div className={styles.modeCopy}>
                                <h3>Fixed</h3>
                                <p>
                                    Anchor to the viewport in common cases. It stays in place while
                                    the page scrolls and leaves normal flow.
                                </p>
                                <code>position-fixed</code>
                            </div>
                        </article>
                        <article className={styles.modeCard}>
                            <div className={styles.modeVisual}>
                                <span className={styles.stickyTrack}>
                                    <i></i>
                                    <b>STICKY</b>
                                </span>
                                <span className={styles.modeCode}>position-sticky</span>
                            </div>
                            <div className={styles.modeCopy}>
                                <h3>Sticky</h3>
                                <p>
                                    Behave like normal flow until a scroll threshold is reached.
                                    Give it an offset such as <code>top-0</code>.
                                </p>
                                <code>position-sticky top-0</code>
                            </div>
                        </article>
                    </div>
                </section>
                <section className={styles.edgesSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / EDGE OFFSETS</p>
                            <h2>Anchor to an edge or percentage.</h2>
                        </div>
                        <p>
                            Bootstrap provides edge values 0, 50, and 100. The <code>start</code>{" "}
                            and <code>end</code> utilities follow text direction, which helps
                            support right-to-left layouts.
                        </p>
                    </div>
                    <div className={styles.edgeLayout}>
                        <div className={styles.edgeDemo}>
                            <span className={styles.edgeParent}>PARENT BOX</span>
                            <span className={styles.edgeChip} data-place="one">
                                top-0 start-0
                            </span>
                            <span className={styles.edgeChip} data-place="two">
                                top-0 end-0
                            </span>
                            <span className={styles.edgeChip} data-place="three">
                                top-50 start-50
                            </span>
                            <span className={styles.edgeChip} data-place="four">
                                bottom-0 end-0
                            </span>
                            <span className={styles.edgeCenter}>50%</span>
                        </div>
                        <div className={styles.edgeCopy}>
                            <h3>What do the numbers mean?</h3>
                            <ul>
                                <li>
                                    <code>top-0</code>
                                    <span>
                                        Align the element's top edge to the parent's top edge.
                                    </span>
                                </li>
                                <li>
                                    <code>start-50</code>
                                    <span>
                                        Place the start edge at the halfway point of the parent.
                                    </span>
                                </li>
                                <li>
                                    <code>end-100</code>
                                    <span>Place the end edge at the far end of the parent.</span>
                                </li>
                                <li>
                                    <code>translate-middle</code>
                                    <span>
                                        Shift the element back by half its own width and height to
                                        center it precisely.
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </section>
                <section className={styles.centerSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / CENTER WITH TRANSLATE</p>
                            <h2>Place the center, then compensate for the element.</h2>
                        </div>
                        <p>
                            Setting top and start to 50% places the element's top-left corner in the
                            parent's center. Add translate-middle to center the element itself.
                        </p>
                    </div>
                    <div className={styles.centerGrid}>
                        <div className={styles.centerIllustration}>
                            <div className={styles.centerParent}>
                                <i></i>
                                <span className={styles.cornerPoint}>50% / 50%</span>
                                <span className={styles.centerDot}>CENTER</span>
                            </div>
                        </div>
                        <div className={styles.centerCopy}>
                            <h3>Without and with translation</h3>
                            <p>
                                Without translation, the element starts at the midpoint and extends
                                down and right. With <code>translate-middle</code>, the element
                                shifts left and up by half its own size.
                            </p>
                            <CodeBlock label="CENTERED BADGE">
                                {
                                    '<div class="position-relative">\n  <span class="position-absolute top-50 start-50 translate-middle">\n    Centered\n  </span>\n</div>'
                                }
                            </CodeBlock>
                        </div>
                    </div>
                </section>
                <section className={styles.codeSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / PRACTICAL NOTIFICATION</p>
                            <h2>Add a count badge to a button.</h2>
                        </div>
                        <p>
                            The button is made relative so the badge can be absolutely positioned
                            over its corner without changing the surrounding layout.
                        </p>
                    </div>
                    <div className={styles.codeLayout}>
                        <CodeBlock label="HTML">
                            {
                                '<button type="button" class="btn btn-primary position-relative">\n  Messages\n  <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill text-bg-danger">\n    4\n    <span class="visually-hidden">unread messages</span>\n  </span>\n</button>'
                            }
                        </CodeBlock>
                        <aside className={styles.codeAside}>
                            <span className={styles.asideIcon}>
                                <FiInfo aria-hidden="true" />
                            </span>
                            <h3>Give visual badges a text equivalent</h3>
                            <p>
                                The number alone may not explain what it counts. Include a
                                visually-hidden description so assistive technology can announce
                                what the badge means.
                            </p>
                            <div>
                                <b>Structure matters</b>
                                <span>
                                    <FiCheck aria-hidden="true" /> The button keeps its natural
                                    place in flow
                                </span>
                                <span>
                                    <FiCheck aria-hidden="true" /> The badge sits over the button's
                                    corner
                                </span>
                                <span>
                                    <FiCheck aria-hidden="true" /> The hidden label explains the
                                    number
                                </span>
                            </div>
                        </aside>
                    </div>
                </section>
                <section className={styles.stickySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>06 / STICKY AND FIXED</p>
                            <h2>Both can stay visible, but they behave differently.</h2>
                        </div>
                        <p>
                            Choose sticky for an element that should scroll normally and then pin
                            within its scrolling area. Choose fixed for persistent viewport controls
                            that should stay detached from page flow.
                        </p>
                    </div>
                    <div className={styles.stickyGrid}>
                        <article>
                            <span className={styles.stickyNumber}>STICKY</span>
                            <h3>Sticks within its scroll context</h3>
                            <p>
                                Use <code>position-sticky top-0</code> for a section heading that
                                remains visible while its content scrolls. It needs a threshold
                                offset. Ancestor overflow and container boundaries can change where
                                it sticks.
                            </p>
                            <div
                                className={styles.stickyMini}
                                tabIndex={0}
                                aria-label="Scrollable sticky heading example"
                            >
                                <span>Section title</span>
                                <div>
                                    <i></i>
                                    <i></i>
                                    <i></i>
                                    <i></i>
                                    <i></i>
                                    <i></i>
                                    <i></i>
                                    <i></i>
                                </div>
                            </div>
                        </article>
                        <article>
                            <span className={styles.stickyNumber}>FIXED</span>
                            <h3>Stays attached to the viewport</h3>
                            <p>
                                Use <code>position-fixed bottom-0 end-0</code> for a floating
                                control that remains at the same viewport edge. Reserve space when
                                it could cover content.
                            </p>
                            <div className={styles.fixedMini}>
                                <span>PAGE</span>
                                <b>Fixed action</b>
                            </div>
                        </article>
                    </div>
                </section>
                <section className={styles.cautionSection}>
                    <div className={styles.cautionHeading}>
                        <span>
                            <FiInfo aria-hidden="true" />
                        </span>
                        <div>
                            <p className={styles.eyebrow}>COMMON POSITIONING MISTAKES</p>
                            <h2>Check the parent, offsets, and stacking.</h2>
                        </div>
                    </div>
                    <div className={styles.cautionGrid}>
                        <ul>
                            <li>
                                <b>Absolute child has the wrong reference?</b>
                                <span>
                                    Add <code>position-relative</code> to the intended parent.
                                </span>
                            </li>
                            <li>
                                <b>Nothing seems to move?</b>
                                <span>
                                    Static elements ignore edge offsets. Choose a positioning mode
                                    that uses them.
                                </span>
                            </li>
                            <li>
                                <b>Sticky does not stick?</b>
                                <span>
                                    Give it a threshold like <code>top-0</code> and check its scroll
                                    container and ancestor overflow.
                                </span>
                            </li>
                        </ul>
                        <ul>
                            <li>
                                <b>Fixed control covers content?</b>
                                <span>
                                    Keep enough page padding so the last content remains reachable.
                                </span>
                            </li>
                            <li>
                                <b>Badge is behind another item?</b>
                                <span>
                                    Review stacking contexts and use z-index utilities where
                                    appropriate.
                                </span>
                            </li>
                            <li>
                                <b>Anchor values look backwards in RTL?</b>
                                <span>
                                    Use logical <code>start</code> and <code>end</code> utilities
                                    instead of hard-coded left and right.
                                </span>
                            </li>
                        </ul>
                    </div>
                </section>
                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>07 / PRACTICE</p>
                            <h2>Exercises with answers.</h2>
                        </div>
                        <p>
                            Try to choose both the position mode and the edge utilities before
                            revealing the answer.
                        </p>
                    </div>
                    <div className={styles.exerciseList}>
                        <details>
                            <summary>
                                <span>01</span>
                                <b>
                                    What utility makes an ancestor a reference for an absolute
                                    badge?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> <code>position-relative</code> on the
                                intended parent. Then position the child with{" "}
                                <code>position-absolute</code> and edge classes.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>02</span>
                                <b>
                                    Which classes place a child at the top-right corner in an LTR
                                    layout?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> Put <code>position-relative</code> on the
                                parent, then use <code>position-absolute top-0 end-0</code> on the
                                child.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>03</span>
                                <b>
                                    How do you center a badge at the exact midpoint of its parent?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> Use{" "}
                                <code>position-absolute top-50 start-50 translate-middle</code>{" "}
                                inside a positioned parent.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>04</span>
                                <b>
                                    What is the difference between relative and absolute positioning
                                    in normal flow?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> Relative positioning keeps the element's
                                original layout space. Absolute positioning removes it from normal
                                flow, so following content behaves as if it is not taking up that
                                space.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>05</span>
                                <b>Why can a sticky heading fail to stick?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> It may have no threshold such as{" "}
                                <code>top-0</code>, may not have enough scroll range, or an
                                ancestor's overflow or scroll context may constrain it.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>06</span>
                                <b>
                                    Do Bootstrap position mode classes include responsive variants
                                    by default?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> No. The quick positioning classes are not
                                responsive by default. Use project CSS and media queries if the
                                positioning mode must change by viewport size.
                            </p>
                        </details>
                    </div>
                </section>
                <section className={styles.challengeSection}>
                    <div className={styles.challengeIntro}>
                        <p className={styles.eyebrow}>08 / MINI CHALLENGE</p>
                        <h2>Build a product image with an availability badge.</h2>
                        <p>
                            Keep the product image in normal flow. Add a small badge over the top
                            edge, centered horizontally. The badge should not push the product image
                            down.
                        </p>
                        <div className={styles.productPreview}>
                            <div className={styles.productBox}>
                                <span className={styles.productBadge}>BACK IN STOCK</span>
                                <div className={styles.productShape}></div>
                                <b>Everyday bottle</b>
                            </div>
                        </div>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <CodeBlock label="CHALLENGE ANSWER">
                            {
                                '<div class="position-relative product-card">\n  <img src="bottle.jpg" alt="Reusable blue water bottle">\n  <span class="position-absolute top-0 start-50 translate-middle-x badge text-bg-success">\n    Back in stock\n  </span>\n  <h2>Everyday bottle</h2>\n</div>'
                            }
                        </CodeBlock>
                        <p>
                            <FiCheck aria-hidden="true" /> The card creates the reference frame. The
                            badge uses absolute positioning and top/center offsets, while the image
                            stays in normal flow.
                        </p>
                    </div>
                </section>
                <section className={styles.recapSection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Pick a mode, set an anchor, inspect the context.</h2>
                    </div>
                    <div className={styles.recapGrid}>
                        <span>
                            <b>relative</b>
                            <small>keeps its flow space</small>
                        </span>
                        <span>
                            <b>absolute</b>
                            <small>anchored to positioned parent</small>
                        </span>
                        <span>
                            <b>fixed</b>
                            <small>viewport attached</small>
                        </span>
                        <span>
                            <b>sticky</b>
                            <small>sticks while scrolling</small>
                        </span>
                        <span>
                            <b>translate</b>
                            <small>center precisely</small>
                        </span>
                    </div>
                </section>
                <nav className={styles.topicNavigation} aria-label="Utilities topic navigation">
                    <NavLink to="/utilities/overflow">
                        <FiArrowLeft aria-hidden="true" />
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>Overflow</b>
                        </span>
                    </NavLink>
                    <NavLink to="/utilities/shadows">
                        <span>
                            <small>NEXT TOPIC</small>
                            <b>Shadows</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default PositionPage;
