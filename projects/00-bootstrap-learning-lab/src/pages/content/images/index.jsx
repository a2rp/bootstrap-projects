import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiImage,
    FiMaximize2,
    FiZap,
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

const responsiveExample = [
    '<img src="images/city.jpg"',
    '     class="img-fluid"',
    '     width="1600" height="1000"',
    '     alt="City buildings beside a river">',
].join("\n");

const srcsetExample = [
    '<img src="team-800.jpg"',
    '     srcset="team-480.jpg 480w,',
    "             team-800.jpg 800w,",
    '             team-1200.jpg 1200w"',
    '     sizes="(max-width: 600px) 100vw, 50vw"',
    '     width="1200" height="800"',
    '     alt="The project team at a planning session">',
].join("\n");

const pictureExample = [
    "<picture>",
    '  <source media="(max-width: 700px)"',
    '          srcset="mountains-portrait.jpg">',
    '  <source srcset="mountains-wide.webp"',
    '          type="image/webp">',
    '  <img src="mountains-wide.jpg"',
    '       width="1600" height="900"',
    '       alt="Snowy mountain peaks at sunrise">',
    "</picture>",
].join("\n");

const performanceExample = [
    '<img src="article-photo.jpg"',
    '     width="1200" height="800"',
    '     loading="lazy" decoding="async"',
    '     alt="A close view of the finished wooden chair">',
].join("\n");

const Images = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/content">Content</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Images</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiImage aria-hidden="true" /> CONTENT / 03
                    </p>
                    <h1>Make images fit the layout and keep their meaning.</h1>
                    <p className={styles.heroText}>
                        Bootstrap helps images scale inside their parent, but good image markup also
                        needs useful alternative text, dimensions, and a sensible loading strategy.
                        Learn how to choose the right pattern.
                    </p>
                    <div className={styles.heroActions}>
                        <a href="#responsive-images" className={styles.primaryAction}>
                            Explore image patterns <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/content/images/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Official documentation <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div
                    className={styles.heroVisual}
                    aria-label="An image scales within its container while retaining its aspect ratio"
                >
                    <div className={styles.visualTop}>
                        <span>RESPONSIVE IMAGE</span>
                        <span>MAX WIDTH: 100%</span>
                    </div>
                    <div className={styles.landscape}>
                        <div className={styles.sun} />
                        <div className={styles.farMountain} />
                        <div className={styles.nearMountain} />
                        <div className={styles.waterLine} />
                    </div>
                    <div className={styles.visualCaption}>
                        <code>.img-fluid</code>
                        <span>height: auto</span>
                        <FiCheck aria-hidden="true" />
                    </div>
                </div>
            </header>

            <section className={styles.introSection} id="responsive-images">
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>START WITH THE JOB OF THE IMAGE</p>
                    <h2>Images can explain, decorate, link, or tell a story.</h2>
                </div>
                <div className={styles.introCopy}>
                    <p>
                        Decide why an image is on the page before choosing markup. If it
                        communicates useful information, write a concise alt description. If it is
                        purely decoration and nearby text already gives the same meaning, use an
                        empty alt value so assistive technology can skip it.
                    </p>
                    <p>
                        Bootstrap's <code>.img-fluid</code> is a small responsive rule: it limits
                        the image to its parent's width and keeps its aspect ratio. It does not
                        choose image files, write alt text, or decide which crop is best for each
                        screen.
                    </p>
                </div>
                <div className={styles.imageChecklist}>
                    <span>
                        <b>Purpose</b>
                        <small>What should this image add?</small>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                    <span>
                        <b>Alternative text</b>
                        <small>What would a reader need to know?</small>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                    <span>
                        <b>Responsive behavior</b>
                        <small>How should it fit this layout?</small>
                    </span>
                </div>
            </section>

            <section className={styles.responsiveSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>RESPONSIVE IMAGES</p>
                        <h2>Use .img-fluid to fit an image inside its parent.</h2>
                    </div>
                    <p>
                        Bootstrap applies max-width: 100% and height: auto. The image can shrink on
                        a narrow screen without stretching out of proportion.
                    </p>
                </div>
                <div className={styles.responsiveGrid}>
                    <div className={styles.resizeDemo}>
                        <span className={styles.previewLabel}>
                            IMAGE WIDTH FOLLOWS THE CONTAINER
                        </span>
                        <div className={styles.imageFrame}>
                            <div className={styles.miniLandscape}>
                                <div />
                                <i />
                                <b />
                            </div>
                        </div>
                        <div className={styles.frameMeasure}>
                            <span>wide parent</span>
                            <i />
                            <span>narrow parent</span>
                            <i className={styles.shortMeasure} />
                        </div>
                        <p>Intrinsic proportions stay intact as the parent gets narrower.</p>
                    </div>
                    <CodeBlock label="Bootstrap responsive image">{responsiveExample}</CodeBlock>
                </div>
                <div className={styles.tipRow}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        Add real <code>width</code> and <code>height</code> attributes. They
                        describe the source image's intrinsic dimensions and help the browser
                        reserve its space.
                    </p>
                </div>
            </section>

            <section className={styles.altSection}>
                <div className={styles.altCopy}>
                    <p className={styles.eyebrow}>ALTERNATIVE TEXT</p>
                    <h2>Write alt text for the image's purpose in this page.</h2>
                    <p>
                        A useful description gives the information the image contributes. It usually
                        does not begin with "Image of" because the screen reader already announces
                        that an image is present. Keep it short and specific to the context.
                    </p>
                    <div className={styles.altRule}>
                        <FiCheck aria-hidden="true" />
                        <span>Informative image: describe the important content.</span>
                    </div>
                    <div className={styles.altRule}>
                        <FiCheck aria-hidden="true" />
                        <span>
                            Decorative image: use <code>alt=""</code>.
                        </span>
                    </div>
                    <div className={styles.altRule}>
                        <FiCheck aria-hidden="true" />
                        <span>Image link: describe the destination or action.</span>
                    </div>
                </div>
                <div className={styles.altCards}>
                    <article>
                        <span>INFORMATIVE</span>
                        <div className={styles.altIllustration}>
                            <i />
                            <b />
                            <em />
                        </div>
                        <p>
                            <code>alt="A red bicycle leaning against a brick wall"</code>
                        </p>
                    </article>
                    <article>
                        <span>DECORATIVE</span>
                        <div className={styles.decorativeIllustration}>
                            <i />
                            <b />
                            <em />
                        </div>
                        <p>
                            <code>alt=""</code> when the background art adds no new information.
                        </p>
                    </article>
                </div>
            </section>

            <section className={styles.sourceSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>CHOOSE A SOURCE FOR THE DEVICE</p>
                        <h2>srcset and sizes let the browser select a suitable file.</h2>
                    </div>
                    <p>
                        Responsive image candidates can reduce downloads on small screens while
                        preserving detail on larger ones.
                    </p>
                </div>
                <div className={styles.sourceGrid}>
                    <CodeBlock label="Width descriptor candidates">{srcsetExample}</CodeBlock>
                    <div className={styles.sourceNotes}>
                        <div>
                            <b>src</b>
                            <p>A reliable fallback image for browsers and simple cases.</p>
                        </div>
                        <div>
                            <b>srcset</b>
                            <p>A list of candidate files with their intrinsic pixel widths.</p>
                        </div>
                        <div>
                            <b>sizes</b>
                            <p>
                                An estimate of the image's rendered slot width at different viewport
                                widths.
                            </p>
                        </div>
                        <div>
                            <b>Browser choice</b>
                            <p>
                                The browser combines the slot size, screen density, and network
                                context to pick a candidate.
                            </p>
                        </div>
                    </div>
                </div>
                <div className={styles.densityNote}>
                    <FiZap aria-hidden="true" />
                    <p>
                        For width descriptors, use values such as <code>480w</code> and give the
                        browser a matching <code>sizes</code> description. Do not mix width
                        descriptors and pixel-density descriptors in the same <code>srcset</code>.
                    </p>
                </div>
            </section>

            <section className={styles.pictureSection}>
                <div className={styles.pictureCopy}>
                    <p className={styles.eyebrow}>ART DIRECTION WITH PICTURE</p>
                    <h2>Serve a different crop when the composition needs to change.</h2>
                    <p>
                        Use <code>&lt;picture&gt;</code> when a portrait crop tells the story better
                        on a phone than a wide crop. Put the <code>source</code>
                        options first, then keep one fallback <code>img</code> with its alt text and
                        Bootstrap image classes.
                    </p>
                    <div className={styles.pictureChecklist}>
                        <span>
                            <FiCheck aria-hidden="true" /> Source options first
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Fallback img last
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Alt belongs on img
                        </span>
                    </div>
                </div>
                <div className={styles.pictureGrid}>
                    <CodeBlock label="Art direction and format fallback">
                        {pictureExample}
                    </CodeBlock>
                    <div className={styles.cropDemo}>
                        <span className={styles.previewLabel}>SAME SUBJECT, DIFFERENT CROP</span>
                        <div className={styles.cropPair}>
                            <div className={styles.wideCrop}>
                                <i />
                                <b />
                                <em />
                            </div>
                            <div className={styles.portraitCrop}>
                                <i />
                                <b />
                                <em />
                            </div>
                        </div>
                        <div>
                            <span>wide desktop composition</span>
                            <span>portrait phone composition</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className={styles.thumbnailSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>THUMBNAILS AND ALIGNMENT</p>
                        <h2>Add a border or align an image with layout utilities.</h2>
                    </div>
                    <p>
                        Bootstrap keeps these patterns opt-in, so images do not all receive the same
                        frame or alignment.
                    </p>
                </div>
                <div className={styles.thumbnailGrid}>
                    <div className={styles.thumbnailPreview}>
                        <span className={styles.previewLabel}>THUMBNAIL TREATMENT</span>
                        <div className={styles.thumbnailImage}>
                            <div />
                            <i />
                            <b />
                        </div>
                        <code>.img-thumbnail</code>
                    </div>
                    <div className={styles.alignPreview}>
                        <span className={styles.previewLabel}>CENTER A BLOCK IMAGE</span>
                        <div>
                            <i />
                            <span>mx-auto d-block</span>
                        </div>
                        <p>
                            Use <code>.mx-auto</code> with <code>.d-block</code>, or place a rounded
                            inline image inside <code>.text-center</code>.
                        </p>
                    </div>
                    <CodeBlock label="A thumbnail aligned in its parent">
                        {[
                            '<img src="avatar.jpg"',
                            '     class="img-thumbnail rounded-circle mx-auto d-block"',
                            '     width="160" height="160"',
                            '     alt="Portrait of Sam Lee">',
                        ].join("\n")}
                    </CodeBlock>
                </div>
            </section>

            <section className={styles.performanceSection}>
                <div className={styles.performanceCopy}>
                    <p className={styles.eyebrow}>LOADING AND LAYOUT STABILITY</p>
                    <h2>Reserve image space and defer images that start below the fold.</h2>
                    <p>
                        Adding intrinsic dimensions prevents a blank image from suddenly pushing
                        content down after it loads. Lazy loading is helpful for off-screen images,
                        but keep the main above-the-fold image eager so it can appear quickly.
                    </p>
                    <div className={styles.performanceSteps}>
                        <span>1. Set dimensions</span>
                        <span>2. Lazy load later images</span>
                        <span>3. Keep the main image eager</span>
                    </div>
                </div>
                <CodeBlock label="Lazy load a supporting article image">
                    {performanceExample}
                </CodeBlock>
            </section>

            <section className={styles.figureSection}>
                <div className={styles.figureCopy}>
                    <p className={styles.eyebrow}>IMAGE WITH A CAPTION</p>
                    <h2>Use figure when the image and caption form one unit.</h2>
                    <p>
                        A caption can explain context that does not belong in the alt description.
                        The alt text should still describe the image for someone who cannot see it.
                    </p>
                </div>
                <figure className={styles.figureCard}>
                    <div className={styles.figureArt}>
                        <div />
                        <i />
                        <b />
                        <em />
                    </div>
                    <figcaption>Morning light reaches the valley just before sunrise.</figcaption>
                </figure>
                <CodeBlock label="Figure, responsive image, and caption">
                    {[
                        '<figure class="figure">',
                        '  <img src="valley.jpg" class="figure-img img-fluid rounded"',
                        '       width="1200" height="800"',
                        '       alt="Sunlight on a green valley at sunrise">',
                        '  <figcaption class="figure-caption">',
                        "    Morning light reaches the valley just before sunrise.",
                        "  </figcaption>",
                        "</figure>",
                    ].join("\n")}
                </CodeBlock>
            </section>

            <section className={styles.practiceSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>PRACTICE AND CHECK YOURSELF</p>
                        <h2>Exercises with worked answers</h2>
                    </div>
                    <span className={styles.exerciseCount}>08 EXERCISES</span>
                </div>
                <div className={styles.exerciseList}>
                    <details>
                        <summary>
                            <span>01</span> Which Bootstrap class keeps an image inside its parent?
                        </summary>
                        <p>
                            <b>Answer:</b> Add <code>.img-fluid</code> to the{" "}
                            <code>&lt;img&gt;</code>. It applies max-width 100 percent and height
                            auto.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>02</span> How should alt text work for a decorative divider?
                        </summary>
                        <p>
                            <b>Answer:</b> Use <code>alt=""</code> when the image adds no
                            information that the reader needs. The empty value lets assistive
                            technology skip it.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>03</span> Where do Bootstrap image classes go inside picture?
                        </summary>
                        <p>
                            <b>Answer:</b> Put classes such as <code>.img-fluid</code> on the
                            fallback <code>&lt;img&gt;</code>, not on the{" "}
                            <code>&lt;picture&gt;</code> wrapper.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>04</span> What is the job of srcset?
                        </summary>
                        <p>
                            <b>Answer:</b> It lists alternative image files and their width or
                            pixel-density descriptors so the browser can choose a candidate.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>05</span> What does sizes describe?
                        </summary>
                        <p>
                            <b>Answer:</b> It tells the browser how wide the image is expected to
                            appear in the layout at different viewport widths. Pair it with width
                            descriptors.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>06</span> When should you use picture instead of only srcset?
                        </summary>
                        <p>
                            <b>Answer:</b> Use <code>&lt;picture&gt;</code> when you need art
                            direction with different crops, or when offering format sources with a
                            fallback.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>07</span> Why include width and height attributes?
                        </summary>
                        <p>
                            <b>Answer:</b> They provide the intrinsic aspect ratio so the browser
                            can reserve image space before the file downloads and reduce layout
                            shift.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>08</span> Should the main hero image usually be lazy loaded?
                        </summary>
                        <p>
                            <b>Answer:</b> No. Keep an important above-the-fold image eager so it
                            can load promptly. Use <code>loading="lazy"</code> for images that begin
                            off screen.
                        </p>
                    </details>
                </div>
            </section>

            <section className={styles.challengeSection}>
                <div className={styles.challengeHeader}>
                    <div>
                        <p className={styles.eyebrow}>MINI CHALLENGE</p>
                        <h2>Make an accessible responsive project image.</h2>
                        <p>
                            Use a smaller image source for narrow screens, a wider source for larger
                            screens, intrinsic dimensions, and useful alternative text.
                        </p>
                    </div>
                    <div className={styles.challengeIcon}>
                        <FiMaximize2 aria-hidden="true" />
                    </div>
                </div>
                <CodeBlock label="One possible answer">
                    {[
                        "<picture>",
                        '  <source media="(max-width: 640px)"',
                        '          srcset="project-card-mobile.jpg">',
                        '  <img src="project-card-wide.jpg"',
                        '       class="img-fluid rounded"',
                        '       width="1440" height="900"',
                        '       loading="lazy" decoding="async"',
                        '       alt="A mobile banking dashboard showing recent transactions">',
                        "</picture>",
                    ].join("\n")}
                </CodeBlock>
                <p className={styles.challengeNote}>
                    <FiCheck aria-hidden="true" /> For a hero that appears immediately, remove
                    loading lazy. Add matching files with the same subject and clear focal point.
                </p>
            </section>

            <section className={styles.referenceSection}>
                <div>
                    <p className={styles.eyebrow}>KEEP LEARNING</p>
                    <h2>Official image references</h2>
                    <p>
                        Read about Bootstrap's image classes and the HTML features that help images
                        adapt to different contexts.
                    </p>
                </div>
                <div className={styles.referenceLinks}>
                    <a
                        href="https://getbootstrap.com/docs/5.3/content/images/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Bootstrap images <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/content/figures/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Bootstrap figures <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/utilities/object-fit/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Object fit utilities <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img"
                        target="_blank"
                        rel="noreferrer"
                    >
                        HTML img reference <FiExternalLink aria-hidden="true" />
                    </a>
                </div>
            </section>

            <nav className={styles.pageNavigation} aria-label="Lesson navigation">
                <NavLink to="/content/typography" className={styles.previousLink}>
                    <span>PREVIOUS TOPIC</span>
                    <b>
                        <FiArrowRight aria-hidden="true" /> Typography
                    </b>
                </NavLink>
                <NavLink to="/content/tables" className={styles.nextLink}>
                    <span>NEXT TOPIC</span>
                    <b>
                        Tables <FiArrowRight aria-hidden="true" />
                    </b>
                </NavLink>
            </nav>
        </div>
    </article>
);

export default Images;
