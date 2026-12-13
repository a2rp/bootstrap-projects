import React, { useMemo, useState } from "react";
import { FiArrowDown, FiArrowUpRight, FiDownload, FiFilter, FiPlus, FiSearch } from "react-icons/fi";
import styles from "./styles.module.css";

const rows = [
  { name: "Q4 onboarding flow", code: "PRJ-204", lead: "Jordan Miller", initials: "JM", team: "Product", status: "In progress", progress: 74, due: "Dec 18, 2026", tone: "violet" },
  { name: "Mobile checkout refresh", code: "PRJ-198", lead: "Sam Kim", initials: "SK", team: "Design", status: "In progress", progress: 58, due: "Dec 21, 2026", tone: "cyan" },
  { name: "Analytics event cleanup", code: "PRJ-191", lead: "Avery Reed", initials: "AR", team: "Engineering", status: "At risk", progress: 36, due: "Dec 16, 2026", tone: "amber" },
  { name: "Customer health report", code: "PRJ-187", lead: "Casey Lane", initials: "CL", team: "Growth", status: "Complete", progress: 100, due: "Dec 12, 2026", tone: "green" },
  { name: "Workspace access audit", code: "PRJ-183", lead: "Morgan Lee", initials: "ML", team: "Operations", status: "In progress", progress: 82, due: "Dec 19, 2026", tone: "violet" },
  { name: "Design system tokens", code: "PRJ-176", lead: "Jamie Park", initials: "JP", team: "Design", status: "Complete", progress: 100, due: "Dec 10, 2026", tone: "green" },
];
const filters = ["All projects", "In progress", "Complete", "At risk"];

const Activity = () => {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All projects");
  const [sortNewest, setSortNewest] = useState(true);
  const filtered = useMemo(() => rows.filter((row) => {
    const text = `${row.name} ${row.code} ${row.lead} ${row.team}`.toLowerCase();
    return text.includes(query.toLowerCase()) && (status === "All projects" || row.status === status);
  }).sort((first, second) => (sortNewest ? 1 : -1) * (Date.parse(first.due) - Date.parse(second.due))), [query, status, sortNewest]);
  return (
    <section id="activity" className={styles.activity} aria-labelledby="activity-title">
      <div className={styles.sectionHeading}>
        <div><p className={styles.eyebrow}>WORKSPACE OPERATIONS</p><h2 id="activity-title">Projects and activity</h2><p>Keep an eye on delivery, ownership, and upcoming dates.</p></div>
        <div className={styles.headingActions}><button type="button" className={styles.secondaryButton}><FiDownload /> Export</button><button type="button" className={styles.primaryButton}><FiPlus /> New project</button></div>
      </div>
      <div id="projects" className={styles.projectPanel}>
        <div className={styles.toolbar}>
          <label className={styles.search}><FiSearch /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects or people" aria-label="Search projects or people" /></label>
          <button type="button" className={styles.filterButton}><FiFilter /> Filters</button>
        </div>
        <div className={styles.tabs} role="group" aria-label="Filter projects by status">{filters.map((item) => <button key={item} type="button" onClick={() => setStatus(item)} aria-pressed={status === item} className={status === item ? styles.selectedTab : ""}>{item}<span>{item === "All projects" ? rows.length : rows.filter((row) => row.status === item).length}</span></button>)}</div>
        <div className="table-responsive">
          <table id="team" className={`table ${styles.table}`}>
            <thead><tr><th scope="col">Project</th><th scope="col">Owner</th><th scope="col">Team</th><th scope="col">Status</th><th scope="col">Progress</th><th scope="col"><button type="button" className={styles.sortButton} onClick={() => setSortNewest((value) => !value)} aria-label="Toggle due date sorting">Due date <FiArrowDown /></button></th><th scope="col"><span className="visually-hidden">Open project</span></th></tr></thead>
            <tbody>{filtered.map((row) => <tr key={row.code}>
              <td><div className={styles.projectName}>{row.name}<small>{row.code}</small></div></td>
              <td><div className={styles.owner}><span className={`${styles.ownerAvatar} ${styles[row.tone]}`}>{row.initials}</span>{row.lead}</div></td>
              <td>{row.team}</td>
              <td><span className={`${styles.status} ${styles[row.status.toLowerCase().replace(" ", "")]}`}>{row.status}</span></td>
              <td><div className={styles.progressWrap}><div className={styles.progressTrack}><i style={{ width: `${row.progress}%` }} /></div><small>{row.progress}%</small></div></td>
              <td>{row.due}</td>
              <td><a href="#reports" className={styles.openLink} aria-label={`View ${row.name}`}><FiArrowUpRight /></a></td>
            </tr>)}</tbody>
          </table>
          {filtered.length === 0 && <p className={styles.emptyState}>No projects match that search. Try another name or status.</p>}
        </div>
        <div className={styles.tableFoot}><span>Showing <b>{filtered.length}</b> of {rows.length} projects</span><span>Sample workspace data</span></div>
      </div>
    </section>
  );
};

export default Activity;
