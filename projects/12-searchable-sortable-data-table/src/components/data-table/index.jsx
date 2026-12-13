import React, { useMemo, useState } from "react";
import {
  FiArrowDown, FiArrowDownUp, FiArrowUp, FiChevronDown, FiChevronLeft,
  FiChevronRight, FiDownload, FiSearch, FiSliders, FiX,
} from "react-icons/fi";
import styles from "./styles.module.css";

const records = [
  { id: "IDX-1048", name: "Customer portal refresh", owner: "Maya Chen", team: "Experience", category: "Product", status: "In progress", updated: "2026-12-13", value: 48200 },
  { id: "IDX-1047", name: "Q4 inventory reconciliation", owner: "Arjun Mehta", team: "Operations", category: "Finance", status: "Review", updated: "2026-12-12", value: 18600 },
  { id: "IDX-1046", name: "Mobile checkout improvements", owner: "Nina Patel", team: "Commerce", category: "Product", status: "In progress", updated: "2026-12-12", value: 39500 },
  { id: "IDX-1045", name: "Vendor contract renewal", owner: "Ethan Brooks", team: "Operations", category: "Legal", status: "Blocked", updated: "2026-12-11", value: 12300 },
  { id: "IDX-1044", name: "Usage analytics dashboard", owner: "Leah Kim", team: "Insights", category: "Research", status: "In progress", updated: "2026-12-10", value: 27400 },
  { id: "IDX-1043", name: "Accessibility audit", owner: "Omar Hassan", team: "Experience", category: "Research", status: "Review", updated: "2026-12-09", value: 8900 },
  { id: "IDX-1042", name: "Partner onboarding guide", owner: "Sofia Garcia", team: "Growth", category: "Operations", status: "Complete", updated: "2026-12-09", value: 6700 },
  { id: "IDX-1041", name: "Cloud cost controls", owner: "Noah Williams", team: "Platform", category: "Engineering", status: "In progress", updated: "2026-12-08", value: 31800 },
  { id: "IDX-1040", name: "Brand asset library", owner: "Priya Shah", team: "Marketing", category: "Design", status: "Complete", updated: "2026-12-07", value: 11200 },
  { id: "IDX-1039", name: "Support response playbook", owner: "Lucas Martin", team: "Support", category: "Operations", status: "Review", updated: "2026-12-06", value: 5400 },
  { id: "IDX-1038", name: "Data retention policy", owner: "Emma Wilson", team: "Security", category: "Legal", status: "In progress", updated: "2026-12-05", value: 15200 },
  { id: "IDX-1037", name: "Quarterly hiring plan", owner: "Aarav Rao", team: "People", category: "Planning", status: "Complete", updated: "2026-12-04", value: 22100 },
  { id: "IDX-1036", name: "Search relevance review", owner: "Isabella Rossi", team: "Product", category: "Research", status: "Blocked", updated: "2026-12-03", value: 16900 },
  { id: "IDX-1035", name: "Warehouse handoff checklist", owner: "Mateo Silva", team: "Operations", category: "Operations", status: "In progress", updated: "2026-12-02", value: 7500 },
  { id: "IDX-1034", name: "Invoice approval workflow", owner: "Amara Okafor", team: "Finance", category: "Finance", status: "Review", updated: "2026-12-01", value: 20300 },
  { id: "IDX-1033", name: "Design system tokens", owner: "Hana Park", team: "Experience", category: "Design", status: "In progress", updated: "2026-11-30", value: 28800 },
  { id: "IDX-1032", name: "API access review", owner: "Daniel Reed", team: "Platform", category: "Engineering", status: "Complete", updated: "2026-11-29", value: 13100 },
  { id: "IDX-1031", name: "Regional launch brief", owner: "Zara Ahmed", team: "Growth", category: "Planning", status: "Review", updated: "2026-11-28", value: 35200 },
  { id: "IDX-1030", name: "Customer feedback synthesis", owner: "Theo Laurent", team: "Insights", category: "Research", status: "In progress", updated: "2026-11-27", value: 9200 },
  { id: "IDX-1029", name: "Returns process update", owner: "Aisha Khan", team: "Commerce", category: "Operations", status: "Blocked", updated: "2026-11-26", value: 11700 },
  { id: "IDX-1028", name: "On-call rotation cleanup", owner: "Jack Turner", team: "Platform", category: "Engineering", status: "Complete", updated: "2026-11-25", value: 6100 },
  { id: "IDX-1027", name: "Campaign measurement plan", owner: "Mila Novak", team: "Marketing", category: "Planning", status: "In progress", updated: "2026-11-24", value: 19400 },
  { id: "IDX-1026", name: "Payment provider review", owner: "Ben Carter", team: "Finance", category: "Finance", status: "Review", updated: "2026-11-23", value: 42600 },
  { id: "IDX-1025", name: "New starter checklist", owner: "Ivy Thomas", team: "People", category: "Operations", status: "Complete", updated: "2026-11-22", value: 3800 },
];

const statuses = ["All records", "In progress", "Review", "Blocked", "Complete"];
const categories = ["All categories", ...new Set(records.map((record) => record.category))];
const sortFields = {
  name: "name", owner: "owner", category: "category", status: "status", updated: "updated", value: "value",
};

const formatDate = (date) => new Date(`${date}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" });
const formatValue = (value) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);

const DataTable = () => {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All records");
  const [category, setCategory] = useState("All categories");
  const [sort, setSort] = useState({ key: "updated", direction: "desc" });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);
  const [selected, setSelected] = useState([]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return records.filter((row) => {
      const matchesSearch = !term || Object.values(row).some((value) => String(value).toLowerCase().includes(term));
      const matchesStatus = status === "All records" || row.status === status;
      const matchesCategory = category === "All categories" || row.category === category;
      return matchesSearch && matchesStatus && matchesCategory;
    }).sort((a, b) => {
      const left = a[sort.key];
      const right = b[sort.key];
      const comparison = typeof left === "number" ? left - right : String(left).localeCompare(String(right));
      return sort.direction === "asc" ? comparison : -comparison;
    });
  }, [query, status, category, sort]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const visibleRows = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const visibleSelected = visibleRows.length > 0 && visibleRows.every((row) => selected.includes(row.id));
  const selectedRows = records.filter((row) => selected.includes(row.id));
  const exportRows = selectedRows.length ? selectedRows : filtered;
  const pageStart = filtered.length ? (currentPage - 1) * pageSize + 1 : 0;
  const pageEnd = Math.min(currentPage * pageSize, filtered.length);

  const toggleSort = (key) => {
    setPage(1);
    setSort((current) => ({ key, direction: current.key === key && current.direction === "asc" ? "desc" : "asc" }));
  };
  const toggleRow = (id) => setSelected((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]);
  const togglePage = () => setSelected((current) => visibleSelected
    ? current.filter((id) => !visibleRows.some((row) => row.id === id))
    : [...new Set([...current, ...visibleRows.map((row) => row.id)])]);
  const resetFilters = () => { setQuery(""); setStatus("All records"); setCategory("All categories"); setPage(1); };
  const exportCsv = () => {
    const columns = ["id", "name", "owner", "team", "category", "status", "updated", "value"];
    const lines = [columns.join(","), ...exportRows.map((row) => columns.map((key) => `"${String(row[key]).replaceAll('"', '""')}"`).join(","))];
    const blob = new Blob([lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "index-records.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const sortIcon = (key) => sort.key === key
    ? (sort.direction === "asc" ? <FiArrowUp aria-hidden="true" /> : <FiArrowDown aria-hidden="true" />)
    : <FiArrowDownUp aria-hidden="true" />;
  const sortButton = (label, key) => (
    <button className={`${styles.sortButton} ${sort.key === key ? styles.sortActive : ""}`} type="button" onClick={() => toggleSort(key)} aria-label={`Sort by ${label}`} aria-sort={sort.key === key ? (sort.direction === "asc" ? "ascending" : "descending") : "none"}>
      {label} {sortIcon(key)}
    </button>
  );

  return (
    <section className={styles.tableCard} aria-label="Searchable and sortable records">
      <div className={styles.toolbar}>
        <label className={styles.searchBox}>
          <FiSearch aria-hidden="true" />
          <span className={styles.srOnly}>Search records</span>
          <input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Search name, owner, ID, or keyword..." />
          {query && <button className={styles.clearSearch} type="button" onClick={() => setQuery("")} aria-label="Clear search"><FiX aria-hidden="true" /></button>}
          <kbd>âŒ˜ K</kbd>
        </label>
        <div className={styles.toolbarActions}>
          <label className={styles.categorySelect}>
            <FiSliders aria-hidden="true" />
            <span className={styles.srOnly}>Filter by category</span>
            <select value={category} onChange={(event) => { setCategory(event.target.value); setPage(1); }}>
              {categories.map((item) => <option key={item}>{item}</option>)}
            </select>
            <FiChevronDown aria-hidden="true" />
          </label>
          <button className={styles.exportButton} type="button" onClick={exportCsv}>
            <FiDownload aria-hidden="true" /> <span>{selectedRows.length ? `Export ${selectedRows.length}` : "Export view"}</span>
          </button>
        </div>
      </div>
      <div className={styles.statusBar} role="group" aria-label="Filter by record status">
        {statuses.map((item) => (
          <button key={item} type="button" className={`${styles.statusTab} ${status === item ? styles.statusActive : ""}`} onClick={() => { setStatus(item); setPage(1); }} aria-pressed={status === item}>
            {item}<span>{item === "All records" ? records.length : records.filter((row) => row.status === item).length}</span>
          </button>
        ))}
        {(query || status !== "All records" || category !== "All categories") && (
          <button className={styles.resetButton} type="button" onClick={resetFilters}><FiX aria-hidden="true" /> Reset</button>
        )}
      </div>
      {selectedRows.length > 0 && (
        <div className={styles.selectionBar} role="status">
          <span>{selectedRows.length} {selectedRows.length === 1 ? "record" : "records"} selected</span>
          <button type="button" onClick={() => setSelected([])}>Clear selection</button>
        </div>
      )}
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.checkColumn}><input type="checkbox" checked={visibleSelected} onChange={togglePage} aria-label="Select all records on this page" /></th>
              <th scope="col">Record {sortButton("Name", "name")}</th>
              <th scope="col">Owner {sortButton("Owner", "owner")}</th>
              <th scope="col">Category {sortButton("Category", "category")}</th>
              <th scope="col">Status {sortButton("Status", "status")}</th>
              <th scope="col">Updated {sortButton("Updated date", "updated")}</th>
              <th scope="col" className={styles.valueColumn}>Value {sortButton("Value", "value")}</th>
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row) => (
              <tr key={row.id} className={selected.includes(row.id) ? styles.selectedRow : ""}>
                <td className={styles.checkColumn}><input type="checkbox" checked={selected.includes(row.id)} onChange={() => toggleRow(row.id)} aria-label={`Select ${row.name}`} /></td>
                <td><span className={styles.recordName}>{row.name}</span><span className={styles.recordId}>{row.id} <span>Â·</span> {row.team}</span></td>
                <td><span className={styles.owner}><span className={styles.avatar}>{row.owner.split(" ").map((part) => part[0]).join("")}</span>{row.owner}</span></td>
                <td><span className={styles.categoryPill}>{row.category}</span></td>
                <td><span className={`${styles.statusPill} ${styles[`status${row.status.replaceAll(" ", "")}`]}`}><span />{row.status}</span></td>
                <td className={styles.dateCell}>{formatDate(row.updated)}</td>
                <td className={styles.valueCell}>{formatValue(row.value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {visibleRows.length === 0 && (
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon}><FiSearch aria-hidden="true" /></span>
            <h2>No records match this view</h2>
            <p>Try a different search term or clear your filters.</p>
            <button type="button" onClick={resetFilters}>Clear filters</button>
          </div>
        )}
      </div>
      <div className={styles.tableFooter}>
        <p>Showing <strong>{pageStart}-{pageEnd}</strong> of <strong>{filtered.length}</strong> records</p>
        <div className={styles.pager}>
          <label>Rows per page
            <select value={pageSize} onChange={(event) => { setPageSize(Number(event.target.value)); setPage(1); }} aria-label="Rows per page">
              {[8, 12, 24].map((size) => <option key={size} value={size}>{size}</option>)}
            </select>
          </label>
          <button type="button" onClick={() => setPage((value) => Math.max(1, value - 1))} disabled={currentPage === 1} aria-label="Previous page"><FiChevronLeft aria-hidden="true" /></button>
          <span>Page {currentPage} of {pageCount}</span>
          <button type="button" onClick={() => setPage((value) => Math.min(pageCount, value + 1))} disabled={currentPage === pageCount} aria-label="Next page"><FiChevronRight aria-hidden="true" /></button>
        </div>
      </div>
    </section>
  );
};

export default DataTable;
