import React, { useMemo, useState } from "react";
import { FiArrowDownRight, FiArrowRight, FiArrowUpRight, FiBriefcase, FiCheckCircle, FiClock, FiMoreHorizontal, FiUsers } from "react-icons/fi";
import styles from "./styles.module.css";

const metricData = [
  { label: "Total revenue", value: "$48,290", delta: "+12.8%", note: "vs. previous period", icon: FiBriefcase, color: "violet", points: "0,32 18,26 36,29 54,17 72,22 90,10 108,14 126,2" },
  { label: "Active members", value: "2,841", delta: "+8.2%", note: "vs. previous period", icon: FiUsers, color: "cyan", points: "0,28 18,31 36,19 54,23 72,12 90,17 108,7 126,2" },
  { label: "Tasks completed", value: "1,294", delta: "+18.4%", note: "vs. previous period", icon: FiCheckCircle, color: "green", points: "0,34 18,27 36,28 54,16 72,19 90,8 108,12 126,1" },
  { label: "Avg. response time", value: "2.4 hrs", delta: "-6.1%", note: "faster this period", icon: FiClock, color: "amber", points: "0,4 18,12 36,10 54,18 72,17 90,25 108,26 126,34", down: true },
];

const activity = [
  { initials: "JM", person: "Jordan Miller", action: "completed", target: "Q4 onboarding flow", time: "8 min ago", tone: "violet" },
  { initials: "SK", person: "Sam Kim", action: "added 3 members to", target: "Product Design", time: "24 min ago", tone: "cyan" },
  { initials: "AR", person: "Avery Reed", action: "shared a report in", target: "Growth & Insights", time: "1 hr ago", tone: "amber" },
];

const Home = () => {
  const [period, setPeriod] = useState("30 days");
  const total = useMemo(() => ({ "7 days": "$12,480", "30 days": "$48,290", "90 days": "$136,540" }[period]), [period]);
  return (
    <section id="home" className={styles.home} aria-labelledby="page-title">
      <div className={styles.pageHeading}>
        <div><p className={styles.eyebrow}>MONDAY, DECEMBER 14, 2026</p><h1 id="page-title">Good morning, Alex</h1><p>Here is what is happening across your workspace today.</p></div>
        <label className={styles.periodLabel}>Period<select value={period} onChange={(event) => setPeriod(event.target.value)} aria-label="Choose reporting period"><option>7 days</option><option>30 days</option><option>90 days</option></select></label>
      </div>
      <div className={`row g-3 ${styles.metrics}`}>
        {metricData.map(({ label, value, delta, note, icon: Icon, color, points, down }, index) => <div className="col-12 col-sm-6 col-xl-3" key={label}>
          <article className={`${styles.metricCard} ${styles[color]}`}>
            <div className={styles.metricTop}><span>{label}</span><span className={styles.metricIcon}><Icon /></span></div>
            <div className={styles.metricValue}>{index === 0 ? total : value}</div>
            <div className={styles.metricFoot}><span className={styles.delta}>{down ? <FiArrowDownRight /> : <FiArrowUpRight />}{delta}</span><span>{note}</span></div>
            <svg className={styles.sparkline} viewBox="0 0 128 40" role="img" aria-label={`${label} trend`}><polyline points={points} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </article>
        </div>)}
      </div>
      <div className={`row g-3 ${styles.insights}`}>
        <div className="col-12 col-xl-8">
          <article id="reports" className={styles.chartCard}>
            <div className={styles.panelHeading}><div><p className={styles.eyebrow}>PERFORMANCE</p><h2>Workspace growth</h2></div><button className={styles.moreButton} type="button" aria-label="More chart options"><FiMoreHorizontal /></button></div>
            <div className={styles.chartSummary}><strong>{total}</strong><span><FiArrowUpRight /> 12.8% <small>compared to last period</small></span></div>
            <div className={styles.chart} role="img" aria-label="Line chart showing workspace growth rising through the week">
              <div className={styles.yLabels}><span>$50k</span><span>$35k</span><span>$20k</span><span>$5k</span></div>
              <svg viewBox="0 0 640 170" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="growthFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#a78bfa" stopOpacity=".28" /><stop offset="1" stopColor="#a78bfa" stopOpacity="0" /></linearGradient></defs><path d="M0 140 C42 129 55 115 96 119 S156 94 192 106 S252 77 288 86 S348 92 384 62 S450 69 480 48 S550 59 576 28 S620 31 640 12 V170 H0 Z" fill="url(#growthFill)"/><path d="M0 140 C42 129 55 115 96 119 S156 94 192 106 S252 77 288 86 S348 92 384 62 S450 69 480 48 S550 59 576 28 S620 31 640 12" fill="none" stroke="#b6a1ff" strokeWidth="3" vectorEffect="non-scaling-stroke" /></svg>
              <div className={styles.xLabels}><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
            </div>
          </article>
        </div>
        <div className="col-12 col-xl-4">
          <article className={styles.activityCard}>
            <div className={styles.panelHeading}><div><p className={styles.eyebrow}>LIVE UPDATES</p><h2>Recent activity</h2></div><a href="#activity">View all</a></div>
            <div className={styles.activityList}>{activity.map((item) => <div className={styles.activityItem} key={item.person}>
              <span className={`${styles.avatar} ${styles[item.tone]}`}>{item.initials}</span><div className={styles.activityCopy}><p><b>{item.person}</b> {item.action} <strong>{item.target}</strong></p><small>{item.time}</small></div>
            </div>)}</div>
            <a className={styles.activityLink} href="#activity">Open activity log <FiArrowRight /></a>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Home;
