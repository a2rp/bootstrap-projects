import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiImage,
    FiType,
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

const basicFigureExample = [
    '<figure class="figure">',
    '  <img src="harbor.jpg"',
    '       class="figure-img img-fluid rounded"',
    '       width="1200" height="800"',
    '       alt="Fishing boats in a harbor at dawn">',
    '  <figcaption class="figure-caption">',
    "    Boats return to the harbor at first light.",
    "  </figcaption>",
    "</figure>",
].join("\n");

const alignmentExample = [
    '<figure class="figure">',
    '  <img src="garden.jpg"',
    '       class="figure-img img-fluid rounded"',
    '       alt="Rows of herbs growing in a garden">',
    '  <figcaption class="figure-caption text-end">',
    "    A small herb garden in early summer.",
    "  </figcaption>",
    "</figure>",
].join("\n");

const groupExample = [
    '<div class="row g-4">',
    '  <div class="col-md-6">',
    '    <figure class="figure">',
    '      <img class="figure-img img-fluid rounded" ...>',
    '      <figcaption class="figure-caption">First view</figcaption>',
    "    </figure>",
    "  </div>",
    '  <div class="col-md-6">',
    '    <figure class="figure">...</figure>',
    "  </div>",
    "</div>",
].join("\n");

const Figures = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/content">Content</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Figures</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiImage aria-hidden="true" /> CONTENT / 05
                    </p>
                    <h1>Keep an image and its caption together.</h1>
                    <p className={styles.heroText}>
                        The HTML figure element groups self-contained content such as a photo,
                        illustration, chart, or code sample with an optional caption. Bootstrap adds
                        a few small classes to make this pattern easier to style.
                    </p>
                    <div className={styles.heroActions}>
                        <a href="#figure-basics" className={styles.primaryAction}>
                            Explore figure patterns <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/content/figures/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Official documentation <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div
                    className={styles.heroVisual}
                    aria-label="An image, its caption, and their shared figure container"
                >
                    <div className={styles.visualTop}>
                        <span>RELATED CONTENT</span>
                        <span>ONE FIGURE</span>
                    </div>
                    <div className={styles.heroArtwork}>
                        <div className={styles.heroSun} />
                        <div className={styles.heroHills} />
                        <div className={styles.heroWater} />
                    </div>
                    <div className={styles.heroCaption}>
                        <span>figure-img</span>
                        <FiArrowDown aria-hidden="true" />
                        <span>figure-caption</span>
                    </div>
                    <p>
                        <FiCheck aria-hidden="true" /> One semantic group, with its own caption.
                    </p>
                </div>
            </header>

            <section className={styles.introSection} id="figure-basics">
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>WHAT A FIGURE IS</p>
                    <h2>
                        A figure groups content that can be understood as one self-contained unit.
                    </h2>
                </div>
                <div className={styles.introCopy}>
                    <p>
                        A figure often contains an image and a caption, but it can also hold a
                        diagram, chart, code sample, or other content that makes sense as a separate
                        piece. The optional figcaption explains or labels that piece.
                    </p>
                    <p>
                        Bootstrap's <code>.figure</code>, <code>.figure-img</code>, and
                        <code> .figure-caption</code> classes add baseline styling. Add
                        <code> .img-fluid</code> to the image when it should shrink with its parent.
                    </p>
                </div>
                <div className={styles.figureParts}>
                    <span>
                        <b>&lt;figure&gt;</b>
                        <small>the content group</small>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                    <span>
                        <b>&lt;img&gt;</b>
                        <small>the main content</small>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                    <span>
                        <b>&lt;figcaption&gt;</b>
                        <small>the related caption</small>
                    </span>
                </div>
            </section>

            <section className={styles.basicSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>A RESPONSIVE FIGURE</p>
                        <h2>Place the caption beside the image in the same semantic group.</h2>
                    </div>
                    <p>
                        The figure class gives the group a baseline. The image class adds bottom
                        spacing, while img-fluid controls its responsive width.
                    </p>
                </div>
                <div className={styles.basicGrid}>
                    <figure className={styles.figurePreview}>
                        <span className={styles.previewLabel}>PHOTO AND CAPTION</span>
                        <div className={styles.harborArtwork}>
                            <div />
                            <i />
                            <b />
                            <em />
                        </div>
                        <figcaption>
                            <b>HARBOR AT FIRST LIGHT</b>
                            <span>Fishing boats return as the sun rises above the water.</span>
                        </figcaption>
                    </figure>
                    <CodeBlock label="Basic Bootstrap figure">{basicFigureExample}</CodeBlock>
                </div>
                <div className={styles.ruleNote}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        Bootstrap does not give an image inside a figure an explicit size. Add{" "}
                        <code>.img-fluid</code> when the image should never exceed its parent width.
                    </p>
                </div>
            </section>

            <section className={styles.captionSection}>
                <div className={styles.captionCopy}>
                    <p className={styles.eyebrow}>ALT TEXT AND CAPTION HAVE DIFFERENT JOBS</p>
                    <h2>
                        Describe the image for assistive technology. Use the caption for context
                        everyone can see.
                    </h2>
                    <p>
                        Alt text is a short text alternative for the image itself. A caption can
                        identify the image, add context, or credit a source. Avoid repeating the
                        same sentence in both places unless that repetition is actually useful.
                    </p>
                    <div className={styles.captionChecklist}>
                        <span>
                            <FiCheck aria-hidden="true" /> Alt describes visible information.
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Caption adds context or attribution.
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Decorative art can use empty alt text.
                        </span>
                    </div>
                </div>
                <div className={styles.captionExample}>
                    <figure>
                        <div className={styles.captionArt}>
                            <i />
                            <b />
                            <em />
                        </div>
                        <figcaption>
                            <span>CAPTION</span>
                            <p>A field study recorded the wetland's seasonal water level.</p>
                        </figcaption>
                    </figure>
                    <div className={styles.altExample}>
                        <span>ALT TEXT</span>
                        <code>alt="A researcher measuring water depth beside a reed bed"</code>
                    </div>
                </div>
            </section>

            <section className={styles.alignmentSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>CAPTION ALIGNMENT</p>
                        <h2>Use text utilities to align the caption to the image.</h2>
                    </div>
                    <p>
                        The caption is ordinary text content. Classes such as text-end can align it
                        without custom CSS.
                    </p>
                </div>
                <div className={styles.alignmentGrid}>
                    <div className={styles.alignmentPreview}>
                        <span className={styles.previewLabel}>RIGHT-ALIGNED CAPTION</span>
                        <div className={styles.gardenArtwork}>
                            <i />
                            <b />
                            <em />
                        </div>
                        <p>
                            <b>HERB GARDEN</b>
                            <span>A compact garden in early summer.</span>
                        </p>
                    </div>
                    <CodeBlock label="Align the caption text to the end">
                        {alignmentExample}
                    </CodeBlock>
                </div>
            </section>

            <section className={styles.groupSection}>
                <div className={styles.groupCopy}>
                    <p className={styles.eyebrow}>FIGURES IN A GRID</p>
                    <h2>Use Bootstrap's layout classes to place several figures side by side.</h2>
                    <p>
                        Each figure stays a separate semantic unit. The row and column classes
                        control where those units appear on different screen sizes.
                    </p>
                    <div className={styles.gridTags}>
                        <span>row</span>
                        <span>g-4</span>
                        <span>col-md-6</span>
                        <span>figure</span>
                    </div>
                </div>
                <div className={styles.groupPreview}>
                    <span className={styles.previewLabel}>TWO RELATED VIEWS</span>
                    <div className={styles.miniFigureGrid}>
                        <figure>
                            <div className={styles.miniArtOne}>
                                <i />
                                <b />
                            </div>
                            <figcaption>Morning view</figcaption>
                        </figure>
                        <figure>
                            <div className={styles.miniArtTwo}>
                                <i />
                                <b />
                            </div>
                            <figcaption>Evening view</figcaption>
                        </figure>
                    </div>
                </div>
                <div className={styles.groupCode}>
                    <CodeBlock label="Place figures in responsive columns">
                        {groupExample}
                    </CodeBlock>
                </div>
            </section>

            <section className={styles.imageOptionsSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>IMAGE OPTIONS INSIDE A FIGURE</p>
                        <h2>Combine figure styles with image utilities for a chosen treatment.</h2>
                    </div>
                    <p>
                        The figure classes do not force a specific image shape or border. Add image
                        and utility classes that fit the design.
                    </p>
                </div>
                <div className={styles.optionsGrid}>
                    <article>
                        <div className={styles.optionPhoto}>
                            <i />
                            <b />
                            <em />
                        </div>
                        <span>
                            <code>.rounded</code>
                            <small>soft corners</small>
                        </span>
                    </article>
                    <article>
                        <div className={styles.optionPhoto}>
                            <i />
                            <b />
                            <em />
                        </div>
                        <span>
                            <code>.img-thumbnail</code>
                            <small>light border and frame</small>
                        </span>
                    </article>
                    <article>
                        <div className={styles.optionPhoto}>
                            <i />
                            <b />
                            <em />
                        </div>
                        <span>
                            <code>.mx-auto .d-block</code>
                            <small>center a block image</small>
                        </span>
                    </article>
                </div>
                <div className={styles.optionNote}>
                    <FiImage aria-hidden="true" />
                    <p>
                        Keep the image classes on the <code>&lt;img&gt;</code> element. Put the
                        caption class on <code>&lt;figcaption&gt;</code>.
                    </p>
                </div>
            </section>

            <section className={styles.practiceSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>PRACTICE AND CHECK YOURSELF</p>
                        <h2>Exercises with worked answers</h2>
                    </div>
                    <span className={styles.exerciseCount}>07 EXERCISES</span>
                </div>
                <div className={styles.exerciseList}>
                    <details>
                        <summary>
                            <span>01</span> What kind of content can be placed inside figure?
                        </summary>
                        <p>
                            <b>Answer:</b> Self-contained content such as a photo, diagram, chart,
                            illustration, or code sample. It should make sense as a grouped piece.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>02</span> Which element holds a figure's caption?
                        </summary>
                        <p>
                            <b>Answer:</b> Use <code>&lt;figcaption&gt;</code> inside the{" "}
                            <code>&lt;figure&gt;</code>. It can appear before or after the main
                            figure content.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>03</span> Which Bootstrap classes provide figure baseline styling?
                        </summary>
                        <p>
                            <b>Answer:</b> Use <code>.figure</code> on the figure,{" "}
                            <code>.figure-img</code> on its image, and <code>.figure-caption</code>{" "}
                            on its caption.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>04</span> Does figure-img automatically make a large image
                            responsive?
                        </summary>
                        <p>
                            <b>Answer:</b> No. Add <code>.img-fluid</code> to the image when it
                            should scale down to fit its parent.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>05</span> What is the difference between alt text and a caption?
                        </summary>
                        <p>
                            <b>Answer:</b> Alt text is a text alternative for the image. A visible
                            caption gives context, a label, or attribution. They can complement each
                            other.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>06</span> How do you align a caption to the right?
                        </summary>
                        <p>
                            <b>Answer:</b> Add <code>.text-end</code> to the{" "}
                            <code>&lt;figcaption&gt;</code> element.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>07</span> Where should .img-fluid go if the image is inside a
                            figure?
                        </summary>
                        <p>
                            <b>Answer:</b> Add it to the <code>&lt;img&gt;</code> element itself.
                            The figure is a wrapper, and the image receives the responsive image
                            styling.
                        </p>
                    </details>
                </div>
            </section>

            <section className={styles.challengeSection}>
                <div className={styles.challengeHeader}>
                    <div>
                        <p className={styles.eyebrow}>MINI CHALLENGE</p>
                        <h2>Create a credited photo figure.</h2>
                        <p>
                            Build a semantic figure with a responsive image, concise alt text, a
                            visible caption, and a source credit.
                        </p>
                    </div>
                    <div className={styles.challengeIcon}>
                        <FiType aria-hidden="true" />
                    </div>
                </div>
                <CodeBlock label="One possible answer">
                    {[
                        '<figure class="figure">',
                        '  <img src="night-sky.jpg"',
                        '       class="figure-img img-fluid rounded"',
                        '       width="1400" height="900"',
                        '       alt="The Milky Way above a mountain ridge">',
                        '  <figcaption class="figure-caption">',
                        "    The Milky Way above the ridge.",
                        '    <span class="d-block">Photo by A. Patel.</span>',
                        "  </figcaption>",
                        "</figure>",
                    ].join("\n")}
                </CodeBlock>
                <p className={styles.challengeNote}>
                    <FiCheck aria-hidden="true" /> The alt text describes the image. The visible
                    caption and credit add context for all readers.
                </p>
            </section>

            <section className={styles.referenceSection}>
                <div>
                    <p className={styles.eyebrow}>KEEP LEARNING</p>
                    <h2>Official figure references</h2>
                    <p>Review the related image classes and text alignment utilities.</p>
                </div>
                <div className={styles.referenceLinks}>
                    <a
                        href="https://getbootstrap.com/docs/5.3/content/figures/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Bootstrap figures <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/content/images/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Bootstrap images <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/utilities/text/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Text alignment utilities <FiExternalLink aria-hidden="true" />
                    </a>
                </div>
            </section>

            <nav className={styles.pageNavigation} aria-label="Lesson navigation">
                <NavLink to="/content/tables" className={styles.previousLink}>
                    <span>PREVIOUS TOPIC</span>
                    <b>
                        <FiArrowRight aria-hidden="true" /> Tables
                    </b>
                </NavLink>
                <NavLink to="/forms/overview" className={styles.nextLink}>
                    <span>NEXT TOPIC</span>
                    <b>
                        Forms overview <FiArrowRight aria-hidden="true" />
                    </b>
                </NavLink>
            </nav>
        </div>
    </article>
);

export default Figures;
