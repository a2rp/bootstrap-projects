import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import styles from "./styles.module.css";

const About = () => (
    <section className={styles.about} id="about" aria-labelledby="about-title">
        <div className={`container ${styles.content}`}>
            <div className={styles.copy}>
                <p className={styles.eyebrow}>About the journal</p>
                <h2 id="about-title">A place for considered stories.</h2>
                <p className={styles.intro}>The Margin is an independent journal for people who like to understand how things are made, why ideas matter, and what thoughtful work looks like in practice.</p>
                <p>We publish approachable notes about design, technology, and creative work. Each story aims to explain one useful idea clearly, give it enough context, and leave room for readers to form their own view.</p>
                <ul className={styles.principles}>
                    <li><strong>Clarity</strong><span>Make a complex idea easier to follow.</span></li>
                    <li><strong>Curiosity</strong><span>Ask better questions before reaching for quick answers.</span></li>
                    <li><strong>Craft</strong><span>Notice the care behind useful, lasting work.</span></li>
                </ul>
            </div>
            <aside className={styles.author} aria-label="About the publisher">
                <img src="/profile.png" alt="Ashish Ranjan" />
                <p className={styles.authorLabel}>Publisher and developer</p>
                <h3>Ashish Ranjan</h3>
                <p>Building practical web experiences and collecting useful ideas along the way.</p>
                <a href="https://www.ashishranjan.net/">Visit portfolio <FiArrowUpRight aria-hidden="true" /></a>
            </aside>
        </div>
    </section>
);

export default About;
