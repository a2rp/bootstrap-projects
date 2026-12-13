import styles from "./styles.module.css";

const Home = () => {
    return (
        <section className={styles.section} id="home" aria-labelledby="home-title">
            <div className={`${styles.layout} container-xxl`}>
                <div className={styles.intro}>
                    <p className={styles.eyebrow}>
                        <span aria-hidden="true" /> Full stack developer · Bengaluru, India
                    </p>
                    <h1 id="home-title">
                        Hi, I&apos;m <span>Ashish Ranjan.</span>
                        <br />
                        I build useful things for the web.
                    </h1>
                    <p className={styles.summary}>
                        I enjoy turning ideas into clean, fast, and practical web
                        applications. I work across the stack, from thoughtful interfaces
                        to dependable APIs.
                    </p>

                    <div className={styles.actions}>
                        <a className={`${styles.primaryAction} btn`} href="#about">
                            Explore my profile <span aria-hidden="true">↘</span>
                        </a>
                        <a className={`${styles.secondaryAction} btn`} href="mailto:ash.ranjan09@gmail.com">
                            Get in touch <span aria-hidden="true">↗</span>
                        </a>
                    </div>

                    <ul className={styles.skills} aria-label="Technology interests">
                        <li className="badge rounded-pill">React</li>
                        <li className="badge rounded-pill">Node.js</li>
                        <li className="badge rounded-pill">MongoDB</li>
                        <li className="badge rounded-pill">Web development</li>
                    </ul>
                </div>

                <article className={`${styles.profileCard} card shadow-lg`} aria-label="Ashish Ranjan profile card">
                    <div className={styles.cardTopline}>
                        <span>DEVELOPER PROFILE</span>
                        <span className={styles.cardIndex}>01 / 01</span>
                    </div>

                    <div className={styles.identity}>
                        <div className={styles.avatarFrame}>
                            <img
                                className={styles.avatar}
                                src="/logo.png"
                                alt="Ashish Ranjan AR monogram"
                                width="96"
                                height="96"
                            />
                        </div>
                        <div>
                            <p className={styles.availability}>
                                <span aria-hidden="true" /> Open to good ideas
                            </p>
                            <h2>Ashish Ranjan</h2>
                            <p className={styles.role}>Full Stack Developer | MERN</p>
                        </div>
                    </div>

                    <p className={styles.cardBio}>
                        Building practical web experiences with a focus on clear design,
                        useful details, and maintainable code.
                    </p>

                    <div className={styles.cardMeta}>
                        <span>Based in</span>
                        <strong>Bangalore / Bengaluru, India</strong>
                    </div>

                    <div className={styles.cardLinks}>
                        <a className="btn" href="https://github.com/a2rp" target="_blank" rel="noreferrer">
                            GitHub <span aria-hidden="true">↗</span>
                        </a>
                        <a className="btn" href="https://www.ashishranjan.net/" target="_blank" rel="noreferrer">
                            Portfolio <span aria-hidden="true">↗</span>
                        </a>
                    </div>
                </article>
            </div>
            <a className={styles.scrollCue} href="#about">
                Scroll to know more <span aria-hidden="true">↓</span>
            </a>
        </section>
    );
};

export default Home;
