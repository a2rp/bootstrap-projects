import React, { useState } from "react";
import { FiDownload, FiArrowUpRight, FiCheck, FiClock, FiSun, FiUsers, FiZap } from "react-icons/fi";
import StatCard from "../../components/stat-card/index.jsx";
import TrendChart from "../../components/trend-chart/index.jsx";
import FocusCard from "../../components/focus-card/index.jsx";
import ActivityFeed from "../../components/activity-feed/index.jsx";
import styles from "./styles.module.css";

const ranges = {
  Week: [
    { label: "Active projects", value: "12", change: "8.2%", detail: "vs last week", icon: FiZap, tone: "mint" },
    { label: "Team members", value: "24", change: "2 new", detail: "this week", icon: FiUsers, tone: "sky" },
    { label: "Tasks completed", value: "86", change: "12.4%", detail: "vs last week", icon: FiCheck, tone: "sand" },
    { label: "Hours focused", value: "148.5", change: "5.6%", detail: "vs last week", icon: FiClock, tone: "lilac" },
  ],
  Month: [
    { label: "Active projects", value: "18", change: "14.1%", detail: "vs last month", icon: FiZap, tone: "mint" },
    { label: "Team members", value: "26", change: "4 new", detail: "this month", icon: FiUsers, tone: "sky" },
    { label: "Tasks completed", value: "342", change: "18.7%", detail: "vs last month", icon: FiCheck, tone: "sand" },
    { label: "Hours focused", value: "612.0", change: "9.3%", detail: "vs last month", icon: FiClock, tone: "lilac" },
  ],
};

const Home = () => {
  const [range, setRange] = useState("Week");
  return (
    <section id="home" className={styles.home} aria-labelledby="home-title">
      <div className={styles.content}>
        <div className={styles.headingRow}>
          <div>
            <p className={styles.eyebrow}>WEEKLY SNAPSHOT <span aria-hidden="true">/</span> YOUR WORKSPACE</p>
            <h1 id="home-title">Good morning, Ashish <FiSun className={styles.greetingIcon} aria-hidden="true" /></h1>
            <p className={styles.subtitle}>Here is what is moving across your team today.</p>
          </div>
          <button className={styles.exportButton} type="button" onClick={() => window.print()}>
            <FiDownload aria-hidden="true" /> Export snapshot
          </button>
        </div>
        <div className={styles.sectionHeading}>
          <div><h2>Team overview</h2><p>A quick read on your team's momentum.</p></div>
          <div className={styles.rangeSwitch} role="group" aria-label="Choose summary period">
            {Object.keys(ranges).map((item) => <button key={item} className={range === item ? styles.selected : ""} aria-pressed={range === item} onClick={() => setRange(item)}>{item}</button>)}
          </div>
        </div>
        <div className={`${styles.metricGrid} row g-3`}>
          {ranges[range].map((card) => <div className="col-6 col-xl-3" key={card.label}><StatCard {...card} /></div>)}
        </div>
        <div className={styles.insightGrid}>
          <TrendChart range={range} />
          <FocusCard />
        </div>
        <div className={styles.activityRow}><ActivityFeed /></div>
        <a className={styles.aboutLink} href="#about">How this dashboard works <FiArrowUpRight aria-hidden="true" /></a>
      </div>
    </section>
  );
};

export default Home;
