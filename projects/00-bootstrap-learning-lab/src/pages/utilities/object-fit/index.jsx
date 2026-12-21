import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiCrop,
    FiExternalLink,
    FiImage,
    FiInfo,
    FiMove,
    FiSliders,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const values = [
    { value: "contain", title: "Contain", note: "Show the full image. Empty space can remain." },
    { value: "cover", title: "Cover", note: "Fill the frame. Overflow is cropped." },
    { value: "fill", title: "Fill", note: "Fill the frame exactly. The image may stretch." },
    { value: "scale", title: "Scale down", note: "Use the smaller result of none or contain." },
    { value: "none", title: "None", note: "Keep the image at its intrinsic size." },
];

const scene = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 620"><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#f6a56c"/><stop offset="1" stop-color="#625d7b"/></linearGradient><linearGradient id="w" x2="0" y2="1"><stop stop-color="#4e8b91"/><stop offset="1" stop-color="#183e50"/></linearGradient></defs><rect width="900" height="620" fill="url(#s)"/><circle cx="660" cy="160" r="78" fill="#ffe0a0"/><path d="M0 365 185 160l168 205 150-175 185 190 130-136 82 96v280H0Z" fill="#596477"/><path d="m0 400 212-180 150 176 173-151 194 171 111-104 60 56v252H0Z" fill="#354b5c"/><path d="M0 375c145-35 280 22 415 0s310-16 485 7v238H0Z" fill="url(#w)"/><path d="M0 470c125-27 204 18 345-2s255-23 555 0M0 536c155-22 268 18 425-1s279-21 475 0" fill="none" stroke="#b9d3c1" stroke-opacity=".45" stroke-width="8"/></svg>`;
const imageSource = `data:image/svg+xml,${encodeURIComponent(scene)}`;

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

const ObjectFitPage = () => {
    const [fit, setFit] = useState("cover");
    const [breakpoint, setBreakpoint] = useState("md");
    const [position, setPosition] = useState("50% 50%");
    const cssFit = fit === "scale" ? "scale-down" : fit;
    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/utilities">Utilities</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Object fit</span>
                </nav>
                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiCrop aria-hidden="true" /> UTILITIES / OBJECT FIT
                        </p>
                        <h1>Make every image fit its frame with purpose.</h1>
                        <p className={styles.heroText}>
                            Bootstrap object-fit utilities control how an image or video is resized
                            inside a box. Learn when to show the whole picture, fill a crop,
                            preserve proportions, or keep the original size.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#fit-playground">
                                Try the image controls <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/utilities/object-fit/"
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
                                <i /> IMAGE / FRAME / FIT
                            </span>
                            <FiImage aria-hidden="true" />
                        </div>
                        <div className={styles.heroFrame}>
                            <img src={imageSource} alt="Illustrated sunset over a mountain lake" />
                            <span>FIXED FRAME</span>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>CSS PROPERTY</span>
                            <b>object-fit: cover</b>
                        </div>
                    </div>
                </header>
                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Fit the image content, not the frame.</h2>
                    </div>
                    <p className={styles.introText}>
                        The frame gets its dimensions from your layout. The object-fit value decides
                        how image content behaves inside it. Use it for consistent cards, profile
                        pictures, product thumbnails, and video previews. Give the frame a size or
                        aspect ratio so there is a box to fit into.
                    </p>
                </section>
                <section className={styles.playgroundSection} id="fit-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INTERACTIVE FIT PLAYGROUND</p>
                            <h2>Change the fit and watch the crop.</h2>
                        </div>
                        <p>
                            Choose a utility value and responsive breakpoint. The preview shows one
                            image in a fixed landscape frame.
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
                                <span>Object fit value</span>
                                <select
                                    value={fit}
                                    onChange={(event) => setFit(event.target.value)}
                                >
                                    {values.map((item) => (
                                        <option key={item.value} value={item.value}>
                                            {item.title}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <label className={styles.selectControl}>
                                <span>Responsive class breakpoint</span>
                                <select
                                    value={breakpoint}
                                    onChange={(event) => setBreakpoint(event.target.value)}
                                >
                                    {["sm", "md", "lg", "xl", "xxl"].map((item) => (
                                        <option key={item} value={item}>
                                            {item} and up
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <label className={styles.selectControl}>
                                <span>Image focal position</span>
                                <select
                                    value={position}
                                    onChange={(event) => setPosition(event.target.value)}
                                >
                                    <option value="50% 50%">Center</option>
                                    <option value="50% 25%">Upper area</option>
                                    <option value="75% 50%">Right side</option>
                                    <option value="25% 50%">Left side</option>
                                </select>
                            </label>
                            <p className={styles.controlHint}>
                                <FiInfo aria-hidden="true" /> Focal position uses CSS
                                object-position. Bootstrap's fit utilities do not set the focal
                                point.
                            </p>
                        </div>
                        <div className={styles.previewColumn}>
                            <div className={styles.previewHeader}>
                                <span>LIVE IMAGE PREVIEW</span>
                                <span>{fit.toUpperCase()} FIT</span>
                            </div>
                            <div className={styles.previewSurface}>
                                <div className={styles.previewMeta}>
                                    <span>MOUNTAIN LAKE</span>
                                    <span>Frame: 16:10</span>
                                </div>
                                <div className={styles.previewFrame}>
                                    <img
                                        src={imageSource}
                                        alt="Illustrated mountain lake at sunset"
                                        className={styles.previewImage}
                                        style={{ objectFit: cssFit, objectPosition: position }}
                                    />
                                </div>
                                <div className={styles.previewFoot}>
                                    <span>GENERATED RESPONSIVE UTILITY</span>
                                    <code>
                                        object-fit-{breakpoint}-{fit}
                                    </code>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className={styles.valuesSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / FIVE FIT VALUES</p>
                            <h2>Pick the trade-off that fits your design.</h2>
                        </div>
                        <p>
                            Compare each value with the same image and frame. Decide whether the
                            whole picture or a full frame matters more.
                        </p>
                    </div>
                    <div className={styles.valueGrid}>
                        {values.map((item) => (
                            <article className={styles.valueCard} key={item.value}>
                                <div className={styles.valueImage}>
                                    <img
                                        src={imageSource}
                                        alt="Mountain lake illustration fit example"
                                        style={{
                                            objectFit:
                                                item.value === "scale" ? "scale-down" : item.value,
                                        }}
                                    />
                                </div>
                                <div className={styles.valueCopy}>
                                    <span className={styles.valueNumber}>
                                        FIT / {item.value.toUpperCase()}
                                    </span>
                                    <h3>{item.title}</h3>
                                    <p>{item.note}</p>
                                    <code>object-fit-{item.value}</code>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
                <section className={styles.explainSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / HOW TO CHOOSE</p>
                            <h2>Use the content and frame as your guide.</h2>
                        </div>
                        <p>
                            A useful image treatment keeps the subject understandable while fitting
                            the shape the interface needs.
                        </p>
                    </div>
                    <div className={styles.explainGrid}>
                        <article className={styles.explainCard}>
                            <FiCheck aria-hidden="true" />
                            <div>
                                <h3>Contain when the whole item matters</h3>
                                <p>
                                    Good for logos, diagrams, and products where cutting off an edge
                                    could hide information. Set the frame background for any unused
                                    space.
                                </p>
                                <code>object-fit-contain</code>
                            </div>
                        </article>
                        <article className={styles.explainCard}>
                            <FiCrop aria-hidden="true" />
                            <div>
                                <h3>Cover for consistent photo cards</h3>
                                <p>
                                    Cover preserves proportions while filling the frame. It crops
                                    overflow, so inspect the subject and adjust its focal point when
                                    needed.
                                </p>
                                <code>object-fit-cover</code>
                            </div>
                        </article>
                        <article className={styles.explainCard}>
                            <FiMove aria-hidden="true" />
                            <div>
                                <h3>Fill only when stretching is acceptable</h3>
                                <p>
                                    Fill changes width and height independently to match the box.
                                    That can distort faces and objects, so avoid it for photography
                                    unless intentional.
                                </p>
                                <code>object-fit-fill</code>
                            </div>
                        </article>
                        <article className={styles.explainCard}>
                            <FiImage aria-hidden="true" />
                            <div>
                                <h3>Scale down for oversized originals</h3>
                                <p>
                                    Bootstrap calls this value <code>scale</code>. It maps to CSS{" "}
                                    <code>scale-down</code>, the smaller result of <code>none</code>{" "}
                                    and <code>contain</code>.
                                </p>
                                <code>object-fit-scale</code>
                            </div>
                        </article>
                    </div>
                </section>
                <section className={styles.responsiveSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / RESPONSIVE UTILITIES</p>
                            <h2>Change the fit at a breakpoint.</h2>
                        </div>
                        <p>
                            Responsive class names use <code>object-fit-breakpoint-value</code>.
                            Bootstrap is mobile-first, so a class applies at that breakpoint and
                            wider.
                        </p>
                    </div>
                    <div className={styles.responsiveLayout}>
                        <div className={styles.responsivePreview}>
                            <div className={styles.deviceBadge}>
                                <span>DEFAULT</span>
                                <b>contain</b>
                            </div>
                            <div className={styles.deviceBadge}>
                                <span>MEDIUM AND UP</span>
                                <b>cover</b>
                            </div>
                            <img
                                src={imageSource}
                                alt="Same landscape image with responsive fit behavior"
                            />
                        </div>
                        <div className={styles.responsiveCopy}>
                            <h3>Example: preserve detail on small screens</h3>
                            <p>
                                Show a complete product image in a narrow card, then use a crop for
                                a wider editorial layout.
                            </p>
                            <CodeBlock label="RESPONSIVE IMAGE">
                                {
                                    '<img src="product-photo.jpg" class="object-fit-contain object-fit-md-cover" alt="Blue ceramic mug with a curved handle">'
                                }
                            </CodeBlock>
                            <p className={styles.note}>
                                <FiInfo aria-hidden="true" /> Bootstrap 5.3 supports <code>sm</code>
                                , <code>md</code>, <code>lg</code>, <code>xl</code>, and{" "}
                                <code>xxl</code> variants.
                            </p>
                        </div>
                    </div>
                </section>
                <section className={styles.codeSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / PRACTICAL CARD</p>
                            <h2>Build a cropped image card.</h2>
                        </div>
                        <p>
                            The image needs a constrained frame. Bootstrap's ratio helper can make
                            that frame predictable.
                        </p>
                    </div>
                    <div className={styles.codeLayout}>
                        <CodeBlock label="HTML">
                            {
                                '<article class="card">\n  <div class="ratio ratio-4x3">\n    <img src="mountain-lake.jpg" class="object-fit-cover" alt="Sunset over a mountain lake">\n  </div>\n  <div class="card-body">\n    <h2 class="card-title">A quiet evening</h2>\n    <p class="card-text">A short description of the place.</p>\n  </div>\n</article>'
                            }
                        </CodeBlock>
                        <aside className={styles.codeAside}>
                            <span className={styles.asideIcon}>
                                <FiInfo aria-hidden="true" />
                            </span>
                            <h3>Why add the ratio wrapper?</h3>
                            <p>
                                The ratio helper reserves a 4:3 frame. The image can cover that
                                known shape even before it loads. Without a defined frame, the crop
                                may not appear.
                            </p>
                            <div>
                                <b>Check these details</b>
                                <span>
                                    <FiCheck aria-hidden="true" /> The frame has a predictable shape
                                </span>
                                <span>
                                    <FiCheck aria-hidden="true" /> The image has useful alt text
                                </span>
                                <span>
                                    <FiCheck aria-hidden="true" /> The subject stays visible
                                </span>
                            </div>
                        </aside>
                    </div>
                </section>
                <section className={styles.videoSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>06 / VIDEO SUPPORT</p>
                            <h2>The same utilities work on video.</h2>
                        </div>
                        <p>
                            Video is also replaced content. Size its element or frame, then choose
                            how its picture fits.
                        </p>
                    </div>
                    <div className={styles.videoExample}>
                        <div className={styles.videoVisual}>
                            <img
                                src={imageSource}
                                alt="Illustrated landscape used as a video poster preview"
                            />
                            <span>VIDEO POSTER PREVIEW</span>
                        </div>
                        <div className={styles.videoText}>
                            <h3>Keep a video preview consistent</h3>
                            <p>
                                For a video in a 16:9 frame, <code>object-fit-cover</code> fills the
                                area and may crop. Use <code>object-fit-contain</code> when viewers
                                need to see the whole frame.
                            </p>
                            <CodeBlock label="VIDEO">
                                {
                                    '<video class="w-100 object-fit-cover" controls poster="preview.jpg">\n  <source src="clip.mp4" type="video/mp4">\n  Your browser does not support embedded video.\n</video>'
                                }
                            </CodeBlock>
                        </div>
                    </div>
                </section>
                <section className={styles.positionSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>07 / CONTROL THE CROP</p>
                            <h2>Move the focal point separately.</h2>
                        </div>
                        <p>
                            Object fit decides how content scales. CSS <code>object-position</code>{" "}
                            decides which part is aligned inside the frame.
                        </p>
                    </div>
                    <div className={styles.positionGrid}>
                        <div className={styles.positionVisual}>
                            <img
                                src={imageSource}
                                alt="Mountain lake with the sunset toward the right side"
                                style={{ objectFit: "cover", objectPosition: position }}
                            />
                        </div>
                        <div className={styles.positionCopy}>
                            <h3>Keep the subject in view</h3>
                            <p>
                                If cover cuts off a subject, adjust <code>object-position</code>.
                                Use values such as <code>center</code>, <code>top</code>, or{" "}
                                <code>70% 40%</code>. Bootstrap's object-fit utilities do not set
                                this property.
                            </p>
                            <CodeBlock label="CUSTOM CSS">
                                {
                                    ".card-image {\n  width: 100%;\n  height: 18rem;\n  object-fit: cover;\n  object-position: 70% 40%;\n}"
                                }
                            </CodeBlock>
                        </div>
                    </div>
                </section>
                <section className={styles.accessibilitySection}>
                    <div className={styles.accessHeader}>
                        <span>
                            <FiInfo aria-hidden="true" />
                        </span>
                        <div>
                            <p className={styles.eyebrow}>ACCESSIBILITY AND IMAGE QUALITY</p>
                            <h2>A neat crop should still communicate.</h2>
                        </div>
                    </div>
                    <div className={styles.accessGrid}>
                        <p>
                            Write <code>alt</code> text for the useful information in the image, not
                            its CSS treatment. If a crop removes the meaningful subject, adjust the
                            focal point or use <code>contain</code>. For decorative images use{" "}
                            <code>alt=""</code>. Check the result at each breakpoint.
                        </p>
                        <ul>
                            <li>
                                <FiCheck aria-hidden="true" /> Keep faces, labels, and product
                                details in frame.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Avoid tiny source images in large
                                frames.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Do not describe an image as
                                "object-fit cover."
                            </li>
                        </ul>
                    </div>
                </section>
                <section className={styles.exercisesSection}>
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
                                <b>
                                    A product photo must show its full outline in a square
                                    thumbnail. Which fit?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> Use <code>object-fit-contain</code>. Set a
                                background color for unused space in the square.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>02</span>
                                <b>
                                    A photo grid needs every image to fill identical 16:9 frames.
                                    What is practical?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> Use a <code>ratio ratio-16x9</code> frame
                                with <code>object-fit-cover</code>. Check that the crop keeps the
                                subject visible.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>03</span>
                                <b>
                                    Show contain below medium and cover at medium and wider. Which
                                    classes?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong>{" "}
                                <code>object-fit-contain object-fit-md-cover</code>. The responsive
                                class overrides the default from medium upward.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>04</span>
                                <b>
                                    Which property moves the focal point but leaves the fit value
                                    alone?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> CSS <code>object-position</code>, for
                                example <code>70% 35%</code>. It is separate from Bootstrap's
                                object-fit utilities.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>05</span>
                                <b>Why can cover seem to do nothing on an image?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> The image may have no constrained frame.
                                Give it or its wrapper a width and height or an aspect ratio, then
                                apply the fit class.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>06</span>
                                <b>What CSS value does Bootstrap's object-fit-scale utility use?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> <code>scale-down</code>. It chooses the
                                smaller rendered result of <code>none</code> and{" "}
                                <code>contain</code>.
                            </p>
                        </details>
                    </div>
                </section>
                <section className={styles.challengeSection}>
                    <div className={styles.challengeIntro}>
                        <p className={styles.eyebrow}>09 / MINI CHALLENGE</p>
                        <h2>Create a responsive event card image.</h2>
                        <p>
                            Make a 4:3 event poster frame. Show the full poster on small screens,
                            crop it at large screens, keep the subject near the top, and add useful
                            alternative text.
                        </p>
                    </div>
                    <CodeBlock label="CHALLENGE ANSWER">
                        {
                            '<div class="ratio ratio-4x3">\n  <img src="festival-poster.jpg" class="object-fit-contain object-fit-lg-cover" alt="Two-day outdoor music festival poster" style="object-position: center 30%;">\n</div>'
                        }
                    </CodeBlock>
                    <p className={styles.challengeNote}>
                        <FiCheck aria-hidden="true" /> The frame stays consistent, the fit changes
                        at large screens, and object-position keeps the upper subject visible. Put
                        custom positioning in a stylesheet in production.
                    </p>
                </section>
                <section className={styles.recapSection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Frame first. Fit second. Check the crop.</h2>
                    </div>
                    <div className={styles.recapGrid}>
                        <span>
                            <b>contain</b>
                            <small>show all content</small>
                        </span>
                        <span>
                            <b>cover</b>
                            <small>fill and crop</small>
                        </span>
                        <span>
                            <b>fill</b>
                            <small>stretch to box</small>
                        </span>
                        <span>
                            <b>scale</b>
                            <small>scale-down behavior</small>
                        </span>
                        <span>
                            <b>none</b>
                            <small>keep intrinsic size</small>
                        </span>
                    </div>
                </section>
                <nav className={styles.topicNavigation} aria-label="Utilities topic navigation">
                    <NavLink to="/utilities/link">
                        <FiArrowLeft aria-hidden="true" />
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>Link</b>
                        </span>
                    </NavLink>
                    <NavLink to="/utilities/opacity">
                        <span>
                            <small>NEXT TOPIC</small>
                            <b>Opacity</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default ObjectFitPage;
