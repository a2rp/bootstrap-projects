import React, { useState } from "react";
import { FiCheckCircle, FiFilter, FiFolder, FiMessageSquare, FiUserPlus } from "react-icons/fi";
import styles from "./styles.module.css";

const updates = [
  { type: "Task", title: "Homepage review completed", detail: "Maya Chen closed the final design review", time: "12 min ago", icon: FiCheckCircle, tone: "green" },
  { type: "Project", title: "Atlas launch moved to review", detail: "Jordan Lee updated the project milestone", time: "48 min ago", icon: FiFolder, tone: "blue" },
  { type: "Team", title: "New teammate joined the workspace", detail: "Ravi Patel joined the Product team", time: "2 hours ago", icon: FiUserPlus, tone: "amber" },
  { type: "Task", title: "Customer notes added", detail: "Ava Brooks shared notes on the onboarding flow", time: "3 hours ago", icon: FiMessageSquare, tone: "violet" },
];

const ActivityFeed = () => {
  const [filter, setFilter] = useState("All activity");
  const visible = filter === "All activity" ? updates : updates.filter((item) => item.type === filter);
  return (
    <section className={styles.card} aria-labelledby="activity-title">
      <div className={styles.header}>
        <div><p className={styles.kicker}>FRESH FROM YOUR TEAM</p><h3 id="activity-title">Recent activity</h3></div>
        <label className={styles.filter}><FiFilter aria-hidden="true" /><span className={styles.srOnly}>Filter activity</span><select value={filter} onChange={(event) => setFilter(event.target.value)}><option>All activity</option><option>Task</option><option>Project</option><option>Team</option></select></label>
      </div>
      <ul className={styles.list}>
        {visible.map(({ type, title, detail, time, icon: Icon, tone }) => (
          <li className={styles.item} key={title}>
            <span className={`${styles.icon} ${styles[tone]}`}><Icon aria-hidden="true" /></span>
            <div className={styles.copy}><div className={styles.titleRow}><strong>{title}</strong><span className={styles.type}>{type}</span></div><p>{detail}</p></div>
            <time>{time}</time>
          </li>
        ))}
        {visible.length === 0 && <li className={styles.empty}>No updates match this filter yet.</li>}
      </ul>
      <button className={styles.more} type="button" onClick={() => setFilter("All activity")}>View all activity</button>
    </section>
  );
};

export default ActivityFeed;
