import React from "react";
import { FiArrowUpRight, FiBox, FiCompass, FiGrid } from "react-icons/fi";
import styles from "./styles.module.css";

const projects = [
    { code: "LW", title: "Lumen brand system", client: "Lumen House", type: "Identity", status: "In progress", detail: "A calm visual system for a neighborhood lighting studio.", progress: 68, Icon: FiCompass, tone: "coral" },
    { code: "FN", title: "Field Notes platform", client: "Field Notes Co.", type: "Digital product", status: "Review", detail: "A simple tool for collecting and sharing local discoveries.", progress: 42, Icon: FiGrid, tone: "lavender" },
    { code: "CS", title: "Cedar mobile concept", client: "Cedar Supply", type: "Commerce", status: "Planning", detail: "A mobile shopping flow shaped around useful product details.", progress: 18, Icon: FiBox, tone: "sage" },
];

const Work = () => (
    <section className={styles.work} id="work" aria-labelledby="work-title">
        <div className={`container ${styles.content}`}>
            <div className={styles.heading}>
                <div><p className={styles.eyebrow}>Projects / 03 active</p><h2 id="work-title">Work in motion</h2></div>
                <p>Every project has an owner, a clear status, and a next step.</p>
            </div>
            <div className="row g-3">
                {projects.map(({ code, title, client, type, status, detail, progress, Icon, tone }) => (
                    <div className="col-lg-4" key={code}>
                        <article className={`${styles.card} ${styles[tone]}`}>
                            <div className={styles.cardTop}>
                                <span className={styles.code}>{code}</span>
                                <Icon aria-hidden="true" />
                                <span className={styles.type}>{type}</span>
                            </div>
                            <div className={styles.cardBody}>
                                <p className={styles.client}>{client}</p>
                                <h3>{title}</h3>
                                <p className={styles.detail}>{detail}</p>
                                <div className={styles.progressMeta}><span>{status}</span><span>{progress}%</span></div>
                                <div className={styles.track} role="progressbar" aria-label={`${title} progress`} aria-valuemin="0" aria-valuemax="100" aria-valuenow={progress}><span style={{ width: `${progress}%` }} /></div>
                                <a href="#process">View next steps <FiArrowUpRight aria-hidden="true" /></a>
                            </div>
                        </article>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export default Work;
