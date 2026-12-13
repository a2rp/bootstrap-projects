import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import styles from "./styles.module.css";

const skills = ["React", "JavaScript", "Bootstrap", "Node.js", "MongoDB"];

const About = () => (
    <section className={styles.about} id="about" aria-labelledby="about-title">
        <div className={`container ${styles.content}`}>
            <div className={styles.photoWrap}>
                <img className={styles.photo} src="/portrait.jpg" alt="Ashish Ranjan" loading="lazy" />
                <span className={styles.photoLabel}>Developer profile</span>
            </div>
            <div className={styles.copy}>
                <p className={styles.eyebrow}>A little about me</p>
                <h2 id="about-title">I like making useful things for the web.</h2>
                <p className={styles.description}>
                    I&apos;m Ashish Ranjan, a full stack developer focused on practical web experiences. I enjoy
                    turning an idea into a clear interface, then connecting that interface to reliable application
                    logic. This portfolio is a small example of how React components and Bootstrap layout tools
                    can work together on a responsive page.
                </p>
                <ul className={styles.skills} aria-label="Technologies shown in this portfolio">
                    {skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
                <a className={styles.link} href="https://www.ashishranjan.net/" target="_blank" rel="noreferrer">
                    Visit my portfolio <FiArrowUpRight aria-hidden="true" />
                </a>
            </div>
        </div>
    </section>
);

export default About;
