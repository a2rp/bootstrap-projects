import React, { useMemo, useState } from "react";
import { FiArrowDown, FiArrowUp, FiChevronDown, FiChevronLeft, FiChevronRight, FiSearch, FiSliders } from "react-icons/fi";
import styles from "./styles.module.css";

const records = [
  { id: "IDX-1048", name: "Customer portal refresh", owner: "Maya Chen", team: "Experience", category: "Product", status: "In progress", updated: "2026-12-13" },
  { id: "IDX-1047", name: "Q4 inventory reconciliation", owner: "Arjun Mehta", team: "Operations", category: "Finance", status: "Review", updated: "2026-12-12" },
  { id: "IDX-1046", name: "Mobile checkout improvements", owner: "Nina Patel", team: "Commerce", category: "Product", status: "In progress", updated: "2026-12-12" },
  { id: "IDX-1045", name: "Vendor contract renewal", owner: "Ethan Brooks", team: "Operations", category: "Legal", status: "Blocked", updated: "2026-12-11" },
  { id: "IDX-1044", name: "Usage analytics dashboard", owner: "Leah Kim", team: "Insights", category: "Research", status: "In progress", updated: "2026-12-10" },
  { id: "IDX-1043", name: "Accessibility audit", owner: "Omar Hassan", team: "Experience", category: "Research", status: "Review", updated: "2026-12-09" },
  { id: "IDX-1042", name: "Partner onboarding guide", owner: "Sofia Garcia", team: "Growth", category: "Operations", status: "Complete", updated: "2026-12-09" },
  { id: "IDX-1041", name: "Cloud cost controls", owner: "Noah Williams", team: "Platform", category: "Engineering", status: "In progress", updated: "2026-12-08" },
  { id: "IDX-1040", name: "Brand asset library", owner: "Priya Shah", team: "Marketing", category: "Design", status: "Complete", updated: "2026-12-07" },
  { id: "IDX-1039", name: "Support response playbook", owner: "Lucas Martin", team: "Support", category: "Operations", status: "Review", updated: "2026-12-06" },
  { id: "IDX-1038", name: "Data retention policy", owner: "Emma Wilson", team: "Security", category: "Legal", status: "In progress", updated: "2026-12-05" },
  { id: "IDX-1037", name: "Quarterly hiring plan", owner: "Aarav Rao", team: "People", category: "Planning", status: "Complete", updated: "2026-12-04" },
  { id: "IDX-1036", name: "Search relevance review", owner: "Isabella Rossi", team: "Product", category: "Research", status: "Blocked", updated: "2026-12-03" },
  { id: "IDX-1035", name: "Warehouse handoff checklist", owner: "Mateo Silva", team: "Operations", category: "Operations", status: "In progress", updated: "2026-12-02" },
  { id: "IDX-1034", name: "Invoice approval workflow", owner: "Amara Okafor", team: "Finance", category: "Finance", status: "Review", updated: "2026-12-01" },
  { id: "IDX-1033", name: "Design system tokens", owner: "Hana Park", team: "Experience", category: "Design", status: "In progress", updated: "2026-11-30" },
  { id: "IDX-1032", name: "API access review", owner: "Daniel Reed", team: "Platform", category: "Engineering", status: "Complete", updated: "2026-11-29" },
  { id: "IDX-1031", name: "Regional launch brief", owner: "Zara Ahmed", team: "Growth", category: "Planning", status: "Review", updated: "2026-11-28" },
];

const statuses = ["All", "In progress", "Review", "Blocked", "Complete"];
const categories = ["All categories", ...new Set(records.map((record) => record.category))];
const formatDate = (date) => new Date(`${date}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

const DataTable = () => {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [category, setCategory] = useState("All categories");
  const [sort, setSort] = useState({ key: "updated", direction: "desc" });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);

  const filteredRows = useMemo(() => {
    const search = query.trim().toLowerCase();
    return records.filter((record) => {
      const matchesSearch = !search || Object.values(record).some((value) => String(value).toLowerCase().includes(search));
      const matchesStatus = status === "All" || record.status === status;
      const matchesCategory = category === "All categories" || record.category === category;
      return matchesSearch && matchesStatus && matchesCategory;
    }).sort((first, second) => {
      const comparison = String(first[sort.key]).localeCompare(String(second[sort.key]));
      return sort.direction === "ascending" ? comparison : -comparison;
    });
  }, [query, status, category, sort]);

  const pageCount = Math.max(1, Math.ceil(filteredRows.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const pageRows = filteredRows.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const firstRow = filteredRows.length ? (currentPage - 1) * pageSize + 1 : 0;
  const lastRow = Math.min(currentPage * pageSize, filteredRows.length);

  const updateSort = (key) => {
    setPage(1);
    setSort((current) => ({
      key,
      direction: current.key === key && current.direction === "ascending" ? "descending" : "ascending",
    }));
  };
  const resetFilters = () => {
    setQuery("");
    setStatus("All");
    setCategory("All categories");
    setPage(1);
  };
  const sortIcon = (key) => sort.key === key && sort.direction === "ascending"
    ? <FiArrowUp aria-hidden="true" />
    : <FiArrowDown aria-hidden="true" />;
  const columnHeading = (label, key) => (
    <button className={styles.sortButton} type="button" onClick={() => updateSort(key)} aria-label={`Sort by ${label}`} aria-pressed={sort.key === key}>
      {label} {sortIcon(key)}
    </button>
  );
  const sortState = (key) => sort.key !== key ? "none" : sort.direction;

  return (
    <section className={styles.tableCard} aria-label="Project records">
      <div className={`${styles.toolbar} row g-2 align-items-center`}>
        <div className="col-12 col-lg">
          <div className={`${styles.searchBox} input-group`}>
            <span className="input-group-text"><FiSearch aria-hidden="true" /></span>
            <label className={styles.srOnly} htmlFor="record-search">Search records</label>
            <input className="form-control" id="record-search" type="search" value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Search name, owner, team, or ID" />
          </div>
        </div>
        <div className="col-12 col-sm-auto">
          <label className={styles.categoryLabel} htmlFor="category-filter"><FiSliders aria-hidden="true" /> Category</label>
          <select id="category-filter" className="form-select form-select-sm" value={category} onChange={(event) => { setCategory(event.target.value); setPage(1); }}>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
        {(query || category !== "All categories" || status !== "All") && (
          <div className="col-12 col-sm-auto">
            <button className="btn btn-outline-secondary btn-sm" type="button" onClick={resetFilters}>Clear filters</button>
          </div>
        )}
      </div>

      <div className={styles.statusFilters} role="group" aria-label="Filter by status">
        {statuses.map((item) => (
          <button className={`btn btn-sm ${status === item ? styles.activeStatus : styles.inactiveStatus}`} type="button" key={item} onClick={() => { setStatus(item); setPage(1); }} aria-pressed={status === item}>
            {item}<span className="badge rounded-pill">{item === "All" ? records.length : records.filter((record) => record.status === item).length}</span>
          </button>
        ))}
      </div>

      <div className={`${styles.tableWrap} table-responsive`}>
        <table className={`${styles.table} table table-hover align-middle mb-0`}>
          <thead>
            <tr>
              <th scope="col" aria-sort={sortState("name")}>{columnHeading("Name", "name")}</th>
              <th scope="col" aria-sort={sortState("owner")}>{columnHeading("Owner", "owner")}</th>
              <th scope="col">Team</th>
              <th scope="col">Category</th>
              <th scope="col">Status</th>
              <th scope="col" aria-sort={sortState("updated")}>{columnHeading("Updated date", "updated")}</th>
            </tr>
          </thead>
          <tbody>
            {pageRows.map((record) => (
              <tr key={record.id}>
                <td><span className={styles.recordName}>{record.name}</span><span className={styles.recordId}>{record.id}</span></td>
                <td>{record.owner}</td>
                <td>{record.team}</td>
                <td><span className={`badge ${styles.categoryBadge}`}>{record.category}</span></td>
                <td><span className={`badge rounded-pill ${styles[`status${record.status.replaceAll(" ", "")}`]}`}>{record.status}</span></td>
                <td>{formatDate(record.updated)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {pageRows.length === 0 && (
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon}><FiSearch aria-hidden="true" /></span>
            <h2>No matching records</h2>
            <p>Try another search or clear the selected filters.</p>
            <button className="btn btn-outline-success btn-sm" type="button" onClick={resetFilters}>Show all records</button>
          </div>
        )}
      </div>

      <div className={styles.tableFooter}>
        <p className="mb-0">Showing <strong>{firstRow}-{lastRow}</strong> of <strong>{filteredRows.length}</strong> records</p>
        <div className={styles.pagingControls}>
          <label htmlFor="rows-per-page">Rows per page</label>
          <select id="rows-per-page" className="form-select form-select-sm" value={pageSize} onChange={(event) => { setPageSize(Number(event.target.value)); setPage(1); }}>
            {[6, 12, 18].map((size) => <option key={size} value={size}>{size}</option>)}
          </select>
          <nav aria-label="Record table pages">
            <ul className="pagination pagination-sm mb-0">
              <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                <button className="page-link" type="button" onClick={() => setPage((value) => Math.max(1, value - 1))} disabled={currentPage === 1} aria-label="Previous page"><FiChevronLeft aria-hidden="true" /></button>
              </li>
              <li className={`${styles.pageCount} page-item`} aria-live="polite">Page {currentPage} of {pageCount}</li>
              <li className={`page-item ${currentPage === pageCount ? "disabled" : ""}`}>
                <button className="page-link" type="button" onClick={() => setPage((value) => Math.min(pageCount, value + 1))} disabled={currentPage === pageCount} aria-label="Next page"><FiChevronRight aria-hidden="true" /></button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
};

export default DataTable;