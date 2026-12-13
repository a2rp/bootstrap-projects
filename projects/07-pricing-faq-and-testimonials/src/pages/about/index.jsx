import React from "react";
import { FiArrowUpRight, FiEye, FiRefreshCw, FiUsers } from "react-icons/fi";
import styles from "./styles.module.css";

const principles = [
    { icon: FiEye, title: "See the difference", text: "Each plan spells out its seats, projects, and support before you choose." },
    { icon: FiRefreshCw, title: "Change as you grow", text: "Start with the essentials and revisit your plan when your work changes." },
    { icon: FiUsers, title: "Choose as a team", text: "Compare per-person pricing with the people who will use the workspace." },
];

const About = () => (
    <section id="about" className={styles.about} aria-labelledby="about-title">
        <div className={styles.aboutTop}>
            <div>
                <p className={styles.eyebrow}>A better way to compare</p>
                <h2 id="about-title">Clarity makes good decisions easier.</h2>
            </div>
            <p className={styles.aboutIntro}>
                Tandem brings plan details, customer stories, and common questions into one place.
                Compare features, switch billing periods, and open only the answers you need.
            </p>
        </div>
        <div className={styles.principles}>
            {principles.map(({ icon: Icon, title, text }, index) => (
                <article className={styles.principle} key={title}>
                    <span className={styles.principleIndex}>0{index + 1}</span>
                    <span className={styles.principleIcon}><Icon aria-hidden="true" /></span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                </article>
            ))}
        </div>
        <a className={styles.compareLink} href="#pricing">Compare the plans <FiArrowUpRight aria-hidden="true" /></a>
    </section>
);

export default About;
