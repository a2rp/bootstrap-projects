import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiInfo,
    FiMaximize2,
    FiMinimize2,
    FiSliders,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const sizes = ["25", "50", "75", "100", "auto"];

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

const SizingPage = () => {
    const [width, setWidth] = useState("75");
    const [height, setHeight] = useState("50");
    const widthClass = `w-${width}`;
    const heightClass = `h-${height}`;

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/utilities">Utilities</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Sizing</span>
                </nav>
                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiMaximize2 aria-hidden="true" /> UTILITIES / SIZING
                        </p>
                        <h1>Set the size, then let the layout breathe.</h1>
                        <p className={styles.heroText}>
                            Bootstrap sizing utilities set width, height, maximum size, and viewport
                            size. Explore percentage values, learn why percentage height needs a
                            sized parent, and choose between exact and minimum viewport height.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#sizing-playground">
                                Try the sizing controls <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/utilities/sizing/"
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
                                <i /> PARENT / CHILD / DIMENSIONS
                            </span>
                            <FiMinimize2 aria-hidden="true" />
                        </div>
                        <div className={styles.heroStage}>
                            <div className={styles.parentOutline}>
                                <span>PARENT WIDTH</span>
                                <div className={styles.heroSized}>
                                    <b>75%</b>
                                    <small>of the parent</small>
                                </div>
                            </div>
                            <div className={styles.heroRuler}>
                                <i></i>
                                <i></i>
                                <i></i>
                                <i></i>
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>UTILITY EXAMPLE</span>
                            <b>w-75</b>
                        </div>
                    </div>
                </header>
                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>A size utility sets a dimension, not a whole layout.</h2>
                    </div>
                    <p className={styles.introText}>
                        Width and height classes apply CSS dimensions. Percentage sizes are
                        calculated from a parent dimension. Use max-width or max-height to set a
                        ceiling, and viewport utilities when a dimension should refer to the browser
                        window. Always check how the element behaves when its content or screen
                        changes.
                    </p>
                </section>
                <section className={styles.playgroundSection} id="sizing-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INTERACTIVE SIZING PLAYGROUND</p>
                            <h2>Set child width and height against known parents.</h2>
                        </div>
                        <p>
                            Choose one width and one height utility. The parent boxes have explicit
                            dimensions, so percentage sizing has a clear reference.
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
                                <span>Child width</span>
                                <select
                                    value={width}
                                    onChange={(event) => setWidth(event.target.value)}
                                >
                                    {sizes.map((item) => (
                                        <option value={item} key={item}>
                                            {item === "auto" ? "Auto" : `${item}%`}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <label className={styles.selectControl}>
                                <span>Child height</span>
                                <select
                                    value={height}
                                    onChange={(event) => setHeight(event.target.value)}
                                >
                                    {sizes.map((item) => (
                                        <option value={item} key={item}>
                                            {item === "auto" ? "Auto" : `${item}%`}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <p className={styles.controlHint}>
                                <FiInfo aria-hidden="true" /> The height parent has a set height.
                                Without one, a percentage child height may not resolve as expected.
                            </p>
                            <div className={styles.utilityReadout}>
                                <span>GENERATED CLASSES</span>
                                <code>
                                    {widthClass} {heightClass}
                                </code>
                            </div>
                        </div>
                        <div className={styles.previewColumn}>
                            <div className={styles.previewHeader}>
                                <span>LIVE PARENT AND CHILD</span>
                                <span>
                                    WIDTH {width}% / HEIGHT {height}%
                                </span>
                            </div>
                            <div className={styles.previewSurface}>
                                <div className={styles.widthParent}>
                                    <span className={styles.parentLabel}>PARENT / WIDTH 100%</span>
                                    <div
                                        className={styles.widthSample}
                                        style={{ width: width === "auto" ? "auto" : `${width}%` }}
                                    >
                                        <b>
                                            {width === "auto" ? "width: auto" : `width: ${width}%`}
                                        </b>
                                        <small>Child width</small>
                                    </div>
                                </div>
                                <div className={styles.heightParent}>
                                    <span className={styles.parentLabel}>
                                        PARENT / FIXED HEIGHT
                                    </span>
                                    <div
                                        className={styles.heightSample}
                                        style={{
                                            height: height === "auto" ? "auto" : `${height}%`,
                                        }}
                                    >
                                        <b>
                                            {height === "auto"
                                                ? "height: auto"
                                                : `height: ${height}%`}
                                        </b>
                                        <small>Child height</small>
                                    </div>
                                </div>
                                <div className={styles.previewFoot}>
                                    <span>WIDTH AND HEIGHT USE DIFFERENT PARENT REFERENCES</span>
                                    <FiCheck aria-hidden="true" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className={styles.percentSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / PERCENTAGE AND AUTO</p>
                            <h2>Compare the built-in parent-relative values.</h2>
                        </div>
                        <p>
                            Bootstrap includes 25%, 50%, 75%, 100%, and auto for width and height.
                            Percent values are relative to the matching dimension of the containing
                            block.
                        </p>
                    </div>
                    <div className={styles.percentGrid}>
                        <article>
                            <span className={styles.percentLabel}>WIDTH</span>
                            <div className={styles.barTrack}>
                                <div style={{ width: "25%" }}>w-25</div>
                            </div>
                            <div className={styles.barTrack}>
                                <div style={{ width: "50%" }}>w-50</div>
                            </div>
                            <div className={styles.barTrack}>
                                <div style={{ width: "75%" }}>w-75</div>
                            </div>
                            <div className={styles.barTrack}>
                                <div style={{ width: "100%" }}>w-100</div>
                            </div>
                            <div className={styles.barTrack}>
                                <div className={styles.autoBar}>w-auto</div>
                            </div>
                        </article>
                        <article>
                            <span className={styles.percentLabel}>
                                HEIGHT / PARENT HEIGHT: 160PX
                            </span>
                            <div className={styles.heightBars}>
                                <div>
                                    <span>h-25</span>
                                    <i style={{ height: "25%" }}></i>
                                </div>
                                <div>
                                    <span>h-50</span>
                                    <i style={{ height: "50%" }}></i>
                                </div>
                                <div>
                                    <span>h-75</span>
                                    <i style={{ height: "75%" }}></i>
                                </div>
                                <div>
                                    <span>h-100</span>
                                    <i style={{ height: "100%" }}></i>
                                </div>
                                <div>
                                    <span>h-auto</span>
                                    <i className={styles.autoHeight}></i>
                                </div>
                            </div>
                        </article>
                    </div>
                </section>
                <section className={styles.rulesSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / PERCENTAGE SIZING RULES</p>
                            <h2>Make sure the parent has a usable size.</h2>
                        </div>
                        <p>
                            A child set to 50% width can use a known parent width. A child set to
                            50% height needs a parent with a definite height. If the parent's height
                            is just content-driven, there may be no definite height to calculate
                            from.
                        </p>
                    </div>
                    <div className={styles.rulesGrid}>
                        <article>
                            <span className={styles.ruleMark}>WIDTH</span>
                            <h3>Parent width is usually available</h3>
                            <p>
                                Block containers typically have a width from their containing area.
                                A percentage width can scale with that available space.
                            </p>
                            <code>parent width → child width</code>
                        </article>
                        <article>
                            <span className={styles.ruleMark}>HEIGHT</span>
                            <h3>Parent height often needs an explicit value</h3>
                            <p>
                                Set a height or min-height on the parent when a child needs a
                                percentage height. Check the full ancestor chain if the reference is
                                still unclear.
                            </p>
                            <code>defined parent height → child height</code>
                        </article>
                        <article>
                            <span className={styles.ruleMark}>AUTO</span>
                            <h3>Auto uses normal sizing rules</h3>
                            <p>
                                Auto is not another percentage. Width and height resolve from
                                available space, layout behavior, and content in different ways.
                            </p>
                            <code>w-auto / h-auto</code>
                        </article>
                    </div>
                </section>
                <section className={styles.maxSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / MAXIMUM SIZE</p>
                            <h2>Set a ceiling without forcing the full size.</h2>
                        </div>
                        <p>
                            Max-width and max-height limit how large an element can become. They are
                            useful for keeping images, panels, and content inside their parent.
                        </p>
                    </div>
                    <div className={styles.maxGrid}>
                        <article className={styles.maxCard}>
                            <div className={styles.maxWidthParent}>
                                <span>PARENT WIDTH: 50%</span>
                                <div>
                                    <b className={styles.overwide}>CONTENT WANTS 200%</b>
                                    <b className={styles.maxed}>mw-100</b>
                                </div>
                            </div>
                            <div>
                                <h3>Max width 100%</h3>
                                <p>
                                    <code>mw-100</code> applies max-width: 100%. It prevents the
                                    child from growing wider than its containing block.
                                </p>
                            </div>
                        </article>
                        <article className={styles.maxCard}>
                            <div className={styles.maxHeightParent}>
                                <span>PARENT HEIGHT: 130PX</span>
                                <div className={styles.maxHeightBox}>
                                    <b>mh-100</b>
                                    <small>maximum is parent height</small>
                                </div>
                            </div>
                            <div>
                                <h3>Max height 100%</h3>
                                <p>
                                    <code>mh-100</code> applies max-height: 100%. A meaningful
                                    parent height is needed for a percentage maximum to constrain
                                    the child.
                                </p>
                            </div>
                        </article>
                    </div>
                </section>
                <section className={styles.viewportSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / VIEWPORT SIZE</p>
                            <h2>Choose exact viewport size or a minimum.</h2>
                        </div>
                        <p>
                            Viewport utilities use the browser viewport dimensions. Exact height can
                            be useful for a full-screen panel, while minimum height lets content
                            make a section taller when needed.
                        </p>
                    </div>
                    <div className={styles.viewportGrid}>
                        <article>
                            <div className={styles.viewportVisual}>
                                <div className={styles.screenFrame}>
                                    <span>100vh</span>
                                    <i></i>
                                    <i></i>
                                    <i></i>
                                </div>
                                <b>vh-100</b>
                            </div>
                            <h3>Exact viewport height</h3>
                            <p>
                                Sets height to 100vh. If content grows past that fixed height, it
                                may overflow or need a scroll strategy.
                            </p>
                            <code>vh-100</code>
                        </article>
                        <article>
                            <div className={styles.viewportVisual}>
                                <div className={`${styles.screenFrame} ${styles.minScreen}`}>
                                    <span>min-height: 100vh</span>
                                    <i></i>
                                    <i></i>
                                    <i></i>
                                    <i></i>
                                    <i></i>
                                </div>
                                <b>min-vh-100</b>
                            </div>
                            <h3>At least viewport height</h3>
                            <p>
                                Sets min-height to 100vh. The section fills a short screen but can
                                grow naturally as content is added.
                            </p>
                            <code>min-vh-100</code>
                        </article>
                        <article>
                            <div className={styles.viewportVisual}>
                                <div className={styles.screenWidth}>
                                    <span>vw-100</span>
                                </div>
                                <b>vw-100</b>
                            </div>
                            <h3>Viewport width</h3>
                            <p>
                                Sets width to 100vw. On some pages, the viewport width includes the
                                vertical scrollbar, which can cause a horizontal edge or overflow.
                            </p>
                            <code>vw-100</code>
                        </article>
                    </div>
                </section>
                <section className={styles.responsiveSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>06 / RESPONSIVE SIZING</p>
                            <h2>Use media queries when the size should change by screen.</h2>
                        </div>
                        <p>
                            The built-in sizing utilities are not responsive by default. Add a
                            project class and a media query when a card or image needs a different
                            width at a breakpoint.
                        </p>
                    </div>
                    <div className={styles.responsiveLayout}>
                        <div className={styles.responsivePreview}>
                            <div className={styles.deviceFrame}>
                                <span>SMALL</span>
                                <div className={styles.deviceCard}></div>
                                <div className={styles.deviceCard}></div>
                            </div>
                            <div className={`${styles.deviceFrame} ${styles.wideDevice}`}>
                                <span>WIDE</span>
                                <div className={styles.deviceCard}></div>
                                <div className={styles.deviceCard}></div>
                            </div>
                        </div>
                        <div className={styles.responsiveCopy}>
                            <h3>Custom card sizing example</h3>
                            <p>
                                On a narrow screen, a card can take the full container width. From
                                medium screens, cap it at a readable width.
                            </p>
                            <CodeBlock label="CUSTOM CSS">
                                {
                                    ".profile-card {\n  width: 100%;\n  max-width: 32rem;\n}\n\n@media (min-width: 768px) {\n  .profile-card {\n    width: 75%;\n  }\n}"
                                }
                            </CodeBlock>
                            <p className={styles.note}>
                                <FiInfo aria-hidden="true" /> This media query is your own CSS rule.
                                It is not a responsive Bootstrap <code>w-*</code> utility.
                            </p>
                        </div>
                    </div>
                </section>
                <section className={styles.codeSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>07 / PRACTICAL IMAGE</p>
                            <h2>Keep an image inside its card.</h2>
                        </div>
                        <p>
                            Combine a parent-relative width utility with max-width so an image can
                            shrink on small screens without exceeding its container.
                        </p>
                    </div>
                    <div className={styles.codeLayout}>
                        <CodeBlock label="HTML">
                            {
                                '<div class="w-100">\n  <img\n    src="team-photo.jpg"\n    class="mw-100 rounded"\n    alt="A team looking at a project board"\n  >\n</div>'
                            }
                        </CodeBlock>
                        <aside className={styles.codeAside}>
                            <span className={styles.asideIcon}>
                                <FiInfo aria-hidden="true" />
                            </span>
                            <h3>Why pair w-100 with mw-100?</h3>
                            <p>
                                The wrapper can use all available width. The image is capped at the
                                wrapper's width, so it does not overflow if its intrinsic dimensions
                                are larger.
                            </p>
                            <div>
                                <b>Check the result</b>
                                <span>
                                    <FiCheck aria-hidden="true" /> Parent has the expected width
                                </span>
                                <span>
                                    <FiCheck aria-hidden="true" /> Image keeps its aspect ratio
                                </span>
                                <span>
                                    <FiCheck aria-hidden="true" /> Content fits on narrow screens
                                </span>
                            </div>
                        </aside>
                    </div>
                </section>
                <section className={styles.accessSection}>
                    <div className={styles.accessHeading}>
                        <span>
                            <FiInfo aria-hidden="true" />
                        </span>
                        <div>
                            <p className={styles.eyebrow}>LAYOUT AND ACCESSIBILITY</p>
                            <h2>Let content determine height when possible.</h2>
                        </div>
                    </div>
                    <div className={styles.accessGrid}>
                        <p>
                            Fixed heights can clip translated text, zoomed content, or longer
                            labels. Prefer min-height when a section needs to fill space but still
                            grow. Check at 200% zoom and with longer real content, then make sure
                            the full page remains scrollable.
                        </p>
                        <ul>
                            <li>
                                <FiCheck aria-hidden="true" /> Use max-width to keep long text lines
                                readable.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Avoid fixed heights around paragraphs
                                and form labels.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Remember a percentage height needs a
                                defined reference.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Test full-width elements for
                                horizontal overflow.
                            </li>
                        </ul>
                    </div>
                </section>
                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>08 / PRACTICE</p>
                            <h2>Exercises with answers.</h2>
                        </div>
                        <p>Try an answer first, then open its explanation.</p>
                    </div>
                    <div className={styles.exerciseList}>
                        <details>
                            <summary>
                                <span>01</span>
                                <b>Which class makes an element 75% as wide as its parent?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> <code>w-75</code>. The containing block
                                must provide the width that the percentage uses.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>02</span>
                                <b>Why might h-50 not make a child half as tall as expected?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> The parent may not have a definite height.
                                Give the parent an explicit height or a suitable minimum height,
                                then check the ancestor layout.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>03</span>
                                <b>How can an image avoid growing wider than its parent?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> Use <code>mw-100</code>, which sets
                                max-width to 100%. It caps the image at the parent's width.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>04</span>
                                <b>What is the difference between vh-100 and min-vh-100?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> <code>vh-100</code> sets an exact height of
                                100vh. <code>min-vh-100</code> sets a minimum height, so the element
                                can grow taller with its content.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>05</span>
                                <b>What does w-auto mean?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> It sets width to auto. The used width
                                follows normal CSS layout rules and available space. It does not
                                mean a fixed percentage.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>06</span>
                                <b>Are Bootstrap sizing classes like w-50 responsive by default?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> The documented sizing utilities are not
                                responsive by default. Use your own media query if size should
                                change at a breakpoint.
                            </p>
                        </details>
                    </div>
                </section>
                <section className={styles.challengeSection}>
                    <div className={styles.challengeIntro}>
                        <p className={styles.eyebrow}>09 / MINI CHALLENGE</p>
                        <h2>Make a full-height profile page that can grow.</h2>
                        <p>
                            The layout should fill at least the viewport height, keep a profile card
                            from getting too wide, and allow the page to grow when its biography is
                            long.
                        </p>
                        <div className={styles.challengePreview}>
                            <div className={styles.challengeMock}>
                                <span>PROFILE</span>
                                <b>Ash's design notes</b>
                                <small>
                                    A flexible profile panel grows with its content instead of
                                    cutting off the biography.
                                </small>
                            </div>
                        </div>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <CodeBlock label="CHALLENGE ANSWER">
                            {
                                '<main class="min-vh-100 d-flex align-items-center">\n  <article class="profile-card w-100 mw-100">\n    <h1>Profile</h1>\n    <p>Biography content can wrap and grow naturally.</p>\n  </article>\n</main>\n\n.profile-card {\n  max-width: 32rem;\n}'
                            }
                        </CodeBlock>
                        <p>
                            <FiCheck aria-hidden="true" /> The minimum viewport height fills short
                            screens, while the content-based height lets a long biography expand the
                            page.
                        </p>
                    </div>
                </section>
                <section className={styles.recapSection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Set the parent, pick the size, test the content.</h2>
                    </div>
                    <div className={styles.recapGrid}>
                        <span>
                            <b>w-25 to w-100</b>
                            <small>parent-relative width</small>
                        </span>
                        <span>
                            <b>h-25 to h-100</b>
                            <small>parent-relative height</small>
                        </span>
                        <span>
                            <b>mw-100</b>
                            <small>maximum width</small>
                        </span>
                        <span>
                            <b>vh-100</b>
                            <small>exact viewport height</small>
                        </span>
                        <span>
                            <b>min-vh-100</b>
                            <small>minimum viewport height</small>
                        </span>
                    </div>
                </section>
                <nav className={styles.topicNavigation} aria-label="Utilities topic navigation">
                    <NavLink to="/utilities/shadows">
                        <FiArrowLeft aria-hidden="true" />
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>Shadows</b>
                        </span>
                    </NavLink>
                    <NavLink to="/utilities/spacing">
                        <span>
                            <small>NEXT TOPIC</small>
                            <b>Spacing</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default SizingPage;
