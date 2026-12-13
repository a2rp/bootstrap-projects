import React from "react";
import { FiArrowUpRight, FiGrid, FiLayers, FiLayout } from "react-icons/fi";
import styles from "./styles.module.css";

const projects = [
    {
        number: "01",
        title: "Profile Card Starter",
        type: "React + Bootstrap",
        description: "A focused single-page profile card for practicing containers, spacing utilities, buttons, and responsive alignment.",
        href: "https://github.com/a2rp/bootstrap-projects/tree/main/projects/01-bootstrap-starter-and-profile-card",
        label: "View source",
        Icon: FiLayout,
        tone: "blue",
    },
    {
        number: "02",
        title: "Responsive Photo Gallery",
        type: "Grid + filters",
        description: "A responsive image gallery that demonstrates Bootstrap columns, gutters, breakpoints, and practical media sizing.",
        href: "https://responsive-grid-photo-gallery.vercel.app",
        label: "Open live demo",
        Icon: FiGrid,
        tone: "lime",
    },
    {
        number: "03",
        title: "Bootstrap UI Patterns",
        type: "Components + state",
        description: "An interactive component gallery for exploring button variants, badges, alerts, and simple React state.",
        href: "https://github.com/a2rp/bootstrap-projects/tree/main/projects/03-buttons-badges-alerts-component-gallery",
        label: "View source",
        Icon: FiLayers,
        tone: "orange",
    },
];

const Work = () => (
    <section className={styles.work} id="work" aria-labelledby="work-title">
        <div className={`container ${styles.content}`}>
            <div className={styles.heading}>
                <p className={styles.eyebrow}>Selected learning builds</p>
                <h2 id="work-title">Small projects. <span>Useful lessons.</span></h2>
                <p className={styles.intro}>Each build focuses on a practical interface pattern and the Bootstrap ideas behind it.</p>
            </div>
            <div className="row g-3 g-lg-4">
                {projects.map(({ number, title, type, description, href, label, Icon, tone }) => (
                    <div className="col-md-4" key={number}>
                        <article className={`${styles.projectCard} ${styles[tone]}`}>
                            <div className={styles.cardVisual}>
                                <span className={styles.projectNumber}>{number}</span>
                                <Icon aria-hidden="true" />
                                <span className={styles.visualMark} aria-hidden="true" />
                            </div>
                            <div className={styles.cardBody}>
                                <p className={styles.projectType}>{type}</p>
                                <h3>{title}</h3>
                                <p className={styles.description}>{description}</p>
                                <a className={styles.projectLink} href={href} target="_blank" rel="noreferrer">
                                    {label} <FiArrowUpRight aria-hidden="true" />
                                </a>
                            </div>
                        </article>
                    </div>
                ))}
            </div>
            <p className={styles.note}>These are frontend learning projects. Open a project README to see its implementation and learning goals.</p>
        </div>
    </section>
);

export default Work;
