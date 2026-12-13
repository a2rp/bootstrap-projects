import React from "react";
import { FiArrowDownRight, FiArrowUpRight, FiCode } from "react-icons/fi";
import styles from "./styles.module.css";

const skills = ["React", "Node.js", "MongoDB", "Bootstrap"];

const Home = () => (
    <section className={styles.home} id="home" aria-labelledby="home-title">
        <div className={`container ${styles.container}`}>
            <div className="row align-items-center g-3 g-lg-5">
                <div className={`col-lg-7 ${styles.copy}`}>
                    <p className={styles.eyebrow}><span /> Full Stack Developer | MERN</p>
                    <h1 id="home-title">I build useful <span>things</span> for the web.</h1>
                    <p className={styles.intro}>
                        I turn ideas into clean, fast, and practical web experiences. Explore a few builds,
                        the tools behind them, and the way I approach my work.
                    </p>
                    <div className={`d-flex flex-wrap align-items-center gap-3 ${styles.actions}`}>
                        <a className={styles.primaryButton} href="#work">Explore my work <FiArrowDownRight aria-hidden="true" /></a>
                        <a className={styles.secondaryButton} href="#contact">Get in touch <FiArrowUpRight aria-hidden="true" /></a>
                    </div>
                    <ul className={styles.skills} aria-label="Technologies">
                        {skills.map((skill) => <li key={skill}>{skill}</li>)}
                    </ul>
                </div>
                <div className={`col-lg-5 ${styles.visualColumn}`}>
                    <div className={styles.orbit} aria-hidden="true" />
                    <article className={styles.profileCard} aria-label="Developer profile card">
                        <div className={styles.cardTop}><span>Developer profile</span><span>01 / 01</span></div>
                        <div className={styles.identity}>
                            <img className={styles.avatar} src="/portrait.jpg" alt="" />
                            <div>
                                <p className={styles.status}><span /> Open to good ideas</p>
                                <h2>Ashish Ranjan</h2>
                                <p className={styles.role}>Full Stack Developer | MERN</p>
                            </div>
                        </div>
                        <p className={styles.cardText}>Building practical web experiences with thoughtful design and maintainable code.</p>
                        <div className={styles.cardBottom}>
                            <span><FiCode aria-hidden="true" /> Learning by building</span>
                            <span>India</span>
                        </div>
                    </article>
                    <p className={styles.visualCaption}>Ideas become interfaces <FiArrowDownRight aria-hidden="true" /></p>
                </div>
            </div>
        </div>
    </section>
);

export default Home;
