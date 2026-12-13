import React from "react";
import { FiCompass, FiLayers, FiMove } from "react-icons/fi";
import styles from "./styles.module.css";

const principles = [
    { number: "01", title: "Keep the map visible", copy: "A persistent navigation bar keeps the main destinations within reach.", Icon: FiCompass },
    { number: "02", title: "Show where you are", copy: "The active link follows the section currently in view.", Icon: FiLayers },
    { number: "03", title: "Make small screens work", copy: "The same destinations fit a compact menu without changing the page structure.", Icon: FiMove },
];

const About = () => (
    <section className={styles.about} id="about" aria-labelledby="about-title">
        <div className={`container ${styles.content}`}>
            <div className={styles.heading}>
                <p className={styles.eyebrow}>About this workspace</p>
                <h2 id="about-title">One page. <span>Clear paths.</span></h2>
                <p className={styles.intro}>
                    Studio Workbench is a small layout study for teams that need a quick view of projects, process, and people.
                    Its navigation moves between page-like sections on the same page, so the structure stays simple while
                    the active link keeps your place clear.
                </p>
            </div>
            <div className={styles.principles}>
                {principles.map(({ number, title, copy, Icon }) => (
                    <article className={styles.principle} key={number}>
                        <span className={styles.number}>{number}</span>
                        <Icon aria-hidden="true" />
                        <div>
                            <h3>{title}</h3>
                            <p>{copy}</p>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    </section>
);

export default About;
