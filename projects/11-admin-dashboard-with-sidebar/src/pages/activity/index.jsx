import React, { useMemo, useState } from "react";
import { FiArrowDown, FiArrowUpRight, FiDownload, FiFilter, FiPlus, FiSearch, FiX } from "react-icons/fi";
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
  const [projects, setProjects] = useState(rows);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All projects");
  const [sortNewest, setSortNewest] = useState(true);
  const [teamFilter, setTeamFilter] = useState("All teams");
  const [filterOpen, setFilterOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const filtered = useMemo(() => projects.filter((row) => {
    const text = `${row.name} ${row.code} ${row.lead} ${row.team}`.toLowerCase();
    return text.includes(query.toLowerCase()) && (status === "All projects" || row.status === status) && (teamFilter === "All teams" || row.team === teamFilter);
  }).sort((first, second) => (sortNewest ? 1 : -1) * (Date.parse(first.due) - Date.parse(second.due))), [query, status, sortNewest, teamFilter, projects]);
  const exportCsv = () => {
    const csv = ["Project,Code,Owner,Team,Status,Progress,Due date", ...filtered.map((row) => [row.name, row.code, row.lead, row.team, row.status, `${row.progress}%`, row.due].map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a"); link.href = url; link.download = "orbit-projects.csv"; link.click(); URL.revokeObjectURL(url);
  };
  const createProject = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("name").trim();
    const lead = data.get("lead").trim();
    if (!name || !lead) return;
    setProjects((current) => [{ name, code: `PRJ-${204 + current.length}`, lead, initials: lead.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase(), team: data.get("team"), status: "In progress", progress: 0, due: data.get("due"), tone: "violet" }, ...current]);
    event.currentTarget.reset();
    setCreateOpen(false);
  };
  return (
    <section id="activity" className={styles.activity} aria-labelledby="activity-title">
      <div className={styles.sectionHeading}>
        <div><p className={styles.eyebrow}>WORKSPACE OPERATIONS</p><h2 id="activity-title">Projects and activity</h2><p>Keep an eye on delivery, ownership, and upcoming dates.</p></div>
        <div className={styles.headingActions}><button type="button" onClick={exportCsv} className={styles.secondaryButton}><FiDownload /> Export CSV</button><button type="button" onClick={() => setCreateOpen(true)} className={styles.primaryButton}><FiPlus /> New project</button></div>
      </div>
      <div id="projects" className={styles.projectPanel}>
        <div className={styles.toolbar}>
          <label className={styles.search}><FiSearch /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects or people" aria-label="Search projects or people" /></label>
          <div className={styles.filterWrap}><button type="button" className={styles.filterButton} aria-expanded={filterOpen} onClick={() => setFilterOpen((value) => !value)}><FiFilter /> Team</button>{filterOpen && <label className={styles.filterPopover}>Filter by team<select value={teamFilter} onChange={(event) => setTeamFilter(event.target.value)}><option>All teams</option>{[...new Set(projects.map((row) => row.team))].map((team) => <option key={team}>{team}</option>)}</select></label>}</div>
        </div>
        <div className={styles.tabs} role="group" aria-label="Filter projects by status">{filters.map((item) => <button key={item} type="button" onClick={() => setStatus(item)} aria-pressed={status === item} className={status === item ? styles.selectedTab : ""}>{item}<span>{item === "All projects" ? projects.length : projects.filter((row) => row.status === item).length}</span></button>)}</div>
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
          {filtered.length === 0 && <p className={styles.emptyState}>No projects match those filters. Try another name, team, or status.</p>}
        </div>
        <div className={styles.tableFoot}><span>Showing <b>{filtered.length}</b> of {projects.length} projects</span><span>Sample workspace data</span></div>
      </div>
      {createOpen && <div className={styles.modalBackdrop} onMouseDown={(event) => { if (event.target === event.currentTarget) setCreateOpen(false); }}><form className={styles.createModal} role="dialog" aria-modal="true" aria-labelledby="create-title" onSubmit={createProject}><button className={styles.modalClose} type="button" aria-label="Close new project form" onClick={() => setCreateOpen(false)}><FiX /></button><p className={styles.eyebrow}>WORKSPACE</p><h3 id="create-title">Create a project</h3><label>Project name<input name="name" required maxLength="60" autoFocus placeholder="For example, Website refresh" /></label><label>Project lead<input name="lead" required maxLength="50" placeholder="Name" /></label><div className={styles.formRow}><label>Team<select name="team"><option>Product</option><option>Design</option><option>Engineering</option><option>Growth</option><option>Operations</option></select></label><label>Due date<input name="due" type="date" required defaultValue="2026-12-31" /></label></div><div className={styles.modalActions}><button type="button" className={styles.secondaryButton} onClick={() => setCreateOpen(false)}>Cancel</button><button type="submit" className={styles.primaryButton}><FiPlus /> Add project</button></div></form></div>}
    </section>
  );
};

export default Activity;
