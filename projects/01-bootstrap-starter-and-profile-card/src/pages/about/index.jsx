import styles from "./styles.module.css";

const profileLinks = [
    { label: "Portfolio", href: "https://www.ashishranjan.net/" },
    { label: "GitHub", href: "https://github.com/a2rp" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aashishranjan" },
    { label: "YouTube", href: "https://www.youtube.com/@ashishranjan-ashz" },
    { label: "CodePen", href: "https://codepen.io/ash1198" },
    { label: "Email", href: "mailto:ash.ranjan09@gmail.com" },
];

const About = () => {
    return (
        <section className={styles.section} id="about" aria-labelledby="about-title">
            <div className={`${styles.layout} container-xxl`}>
                <div className={styles.content}>
                    <p className={styles.eyebrow}>A little about me</p>
                    <h2 id="about-title">
                        Good work starts with <span>curiosity.</span>
                    </h2>
                    <p className={styles.intro}>
                        I&apos;m Ashish, a full stack developer who likes making the web
                        easier to use. I enjoy learning how a product works from the
                        interface down to the data behind it, then improving the details
                        that make it feel clear and dependable.
                    </p>
                    <p className={styles.intro}>
                        This page is a simple, single-page profile card. Use the links to
                        find my work, follow along, or get in touch.
                    </p>

                    <div className={styles.highlights}>
                        <article>
                            <span>01</span>
                            <h3>Thoughtful interfaces</h3>
                            <p>Readable layouts that work well on small and large screens.</p>
                        </article>
                        <article>
                            <span>02</span>
                            <h3>Practical engineering</h3>
                            <p>Maintainable code and useful features, without extra fuss.</p>
                        </article>
                    </div>
                </div>

                <aside className={`${styles.sidePanel} card`} aria-label="Profile details and links">
                    <div className={styles.brandImage}>
                        <img
                            src="/profile.png"
                            alt="Ashish Ranjan AR profile mark"
                            width="640"
                            height="360"
                            loading="lazy"
                        />
                    </div>
                    <div className={styles.location}>
                        <span>Currently based in</span>
                        <strong>Bangalore / Bengaluru, India</strong>
                    </div>
                    <h3 className={styles.linksTitle}>Find me online</h3>
                    <ul className={styles.links}>
                        {profileLinks.map(({ label, href }) => (
                            <li key={label}>
                                <a
                                    className="btn btn-outline-light"
                                    href={href}
                                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                                    rel="noreferrer"
                                >
                                    {label}
                                    <span aria-hidden="true">↗</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </aside>
            </div>
        </section>
    );
};

export default About;
