import React from "react";
import { FiCheck, FiCompass, FiEdit3, FiMessageCircle } from "react-icons/fi";
import styles from "./styles.module.css";

const stages = [
    { number: "01", name: "Listen", outcome: "Align on the goal, audience, constraints, and what success should look like.", Icon: FiMessageCircle, label: "Brief" },
    { number: "02", name: "Map", outcome: "Turn the brief into a shared plan with clear milestones and owners.", Icon: FiCompass, label: "Plan" },
    { number: "03", name: "Make", outcome: "Explore directions, test the useful parts, and shape the strongest idea.", Icon: FiEdit3, label: "Build" },
    { number: "04", name: "Review", outcome: "Collect focused feedback, make the final checks, and share the handoff.", Icon: FiCheck, label: "Deliver" },
];

const Process = () => (
    <section className={styles.process} id="process" aria-labelledby="process-title">
        <div className={`container ${styles.content}`}>
            <div className={styles.heading}>
                <div><p className={styles.eyebrow}>Workflow / four clear stages</p><h2 id="process-title">How work moves</h2></div>
                <p>Keep the team aligned from the first conversation to the final handoff.</p>
            </div>
            <div className="row g-3">
                {stages.map(({ number, name, outcome, Icon, label }) => (
                    <div className="col-md-6 col-xl-3" key={number}>
                        <article className={styles.stage}>
                            <div className={styles.stageTop}><span>{number}</span><Icon aria-hidden="true" /></div>
                            <p className={styles.stageLabel}>{label}</p>
                            <h3>{name}</h3>
                            <p className={styles.outcome}>{outcome}</p>
                            <span className={styles.stepLine} aria-hidden="true" />
                        </article>
                    </div>
                ))}
            </div>
            <p className={styles.note}>Each stage leaves a clear update for the next person who picks up the work.</p>
        </div>
    </section>
);

export default Process;
