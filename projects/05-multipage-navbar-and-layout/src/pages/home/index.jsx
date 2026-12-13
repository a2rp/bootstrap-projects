import React from "react";
import { FiArrowDownRight, FiArrowUpRight, FiCheckCircle, FiClock, FiFolder, FiPlus, FiUsers } from "react-icons/fi";
import styles from "./styles.module.css";

const metrics = [
    { label: "Active projects", value: "08", detail: "+2 this month", Icon: FiFolder, tone: "coral" },
    { label: "Needs review", value: "03", detail: "1 due today", Icon: FiClock, tone: "lavender" },
    { label: "Team capacity", value: "76%", detail: "Across 6 people", Icon: FiUsers, tone: "sage" },
];

const projects = [
    { name: "Lumen brand refresh", client: "Lumen House", status: "In progress", progress: 68, tone: "coral" },
    { name: "Field Notes platform", client: "Field Notes Co.", status: "Review", progress: 42, tone: "lavender" },
    { name: "Cedar mobile concept", client: "Cedar Supply", status: "Planning", progress: 18, tone: "sage" },
];

const agenda = [
    { time: "10:30", title: "Concept review", note: "Lumen House" },
    { time: "13:00", title: "Content handoff", note: "Field Notes Co." },
    { time: "15:15", title: "Studio check-in", note: "Team sync" },
];

const today = new Date();
const todayLabel = new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "short" }).format(today);

const Home = () => (
    <section className={styles.home} id="home" aria-labelledby="home-title">
        <div className={`container ${styles.content}`}>
            <div className={styles.heading}>
                <div>
                    <p className={styles.eyebrow}>Workspace / <time dateTime={new Date().toISOString().slice(0, 10)}>{new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long" }).format(new Date())}</time></p>
                    <h1 id="home-title">Studio overview</h1>
                    <p className={styles.intro}>Your projects, reviews, and next steps in one place.</p>
                </div>
                <a className={styles.newBrief} href="#contact"><FiPlus aria-hidden="true" /> New brief</a>
            </div>

            <div className={`row g-3 ${styles.metrics}`} role="group" aria-label="Studio summary">
                {metrics.map(({ label, value, detail, Icon, tone }) => (
                    <div className="col-md-4" key={label}>
                        <article className={`${styles.metricCard} ${styles[tone]}`}>
                            <div className={styles.metricTop}><span>{label}</span><Icon aria-hidden="true" /></div>
                            <div className={styles.metricValue}>{value}</div>
                            <p>{detail}</p>
                        </article>
                    </div>
                ))}
            </div>

            <div className={`row g-3 ${styles.lowerGrid}`}>
                <div className="col-lg-8">
                    <section className={styles.projectsPanel} aria-labelledby="priorities-title">
                        <div className={styles.panelHeading}>
                            <div><p className={styles.panelEyebrow}>In motion</p><h2 id="priorities-title">Current priorities</h2></div>
                            <a href="#work" aria-label="View all projects">View all <FiArrowUpRight aria-hidden="true" /></a>
                        </div>
                        <div className={styles.projectList}>
                            {projects.map(({ name, client, status, progress, tone }) => (
                                <article className={styles.projectRow} key={name}>
                                    <span className={`${styles.projectMark} ${styles[tone]}`} aria-hidden="true"><FiFolder /></span>
                                    <div className={styles.projectInfo}><h3>{name}</h3><p>{client}</p></div>
                                    <span className={`${styles.status} ${styles[`status${tone}`]}`}><FiCheckCircle aria-hidden="true" /> {status}</span>
                                    <div className={styles.progressTrack} role="progressbar" aria-label={`${name} progress`} aria-valuemin="0" aria-valuemax="100" aria-valuenow={progress}>
                                        <span style={{ width: `${progress}%` }} />
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>
                </div>
                <div className="col-lg-4">
                    <aside className={styles.focusPanel} aria-labelledby="focus-title">
                        <div className={styles.panelHeading}>
                            <div><p className={styles.panelEyebrow}><time dateTime={today.toISOString().slice(0, 10)}>{todayLabel}</time></p><h2 id="focus-title">Today&apos;s focus</h2></div>
                            <FiArrowDownRight aria-hidden="true" />
                        </div>
                        <ol className={styles.agenda}>
                            {agenda.map(({ time, title, note }) => (
                                <li key={time}>
                                    <time>{time}</time>
                                    <div><h3>{title}</h3><p>{note}</p></div>
                                </li>
                            ))}
                        </ol>
                        <a className={styles.agendaLink} href="#process">See how we work <FiArrowUpRight aria-hidden="true" /></a>
                    </aside>
                </div>
            </div>
        </div>
    </section>
);

export default Home;
