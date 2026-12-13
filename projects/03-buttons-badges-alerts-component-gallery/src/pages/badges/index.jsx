import { useMemo, useState } from "react";
import { FiCheckCircle, FiClock, FiTag } from "react-icons/fi";
import styles from "./styles.module.css";

const statusItems = [
    { name: "Spring collection", detail: "Catalog update", status: "Ready", tone: "success" },
    { name: "Customer welcome email", detail: "Content draft", status: "In progress", tone: "info" },
    { name: "Checkout review", detail: "Needs a quick check", status: "Review", tone: "warning" },
    { name: "Inventory sync", detail: "Connection issue", status: "Blocked", tone: "danger" },
];

const filterOptions = ["All", "success", "info", "warning", "danger"];

const Badges = () => {
    const [activeFilter, setActiveFilter] = useState("All");
    const visibleItems = useMemo(
        () => activeFilter === "All" ? statusItems : statusItems.filter((item) => item.tone === activeFilter),
        [activeFilter],
    );

    return (
        <section className={styles.badges} id="badges" aria-labelledby="badges-title">
            <header className={styles.heading}>
                <p className={styles.eyebrow}>02 / Badges</p>
                <h2 id="badges-title">Add context at a glance.</h2>
                <p>Short labels can show status, category, or a count. Pair color with words so meaning is never carried by color alone.</p>
            </header>

            <div className={styles.topGrid}>
                <article className={styles.sampleCard}>
                    <span className={styles.kicker}>STATUS LABELS</span>
                    <div className={styles.statusExamples}>
                        <span className="badge text-bg-success"><FiCheckCircle aria-hidden="true" /> Ready</span>
                        <span className="badge text-bg-info">In progress</span>
                        <span className="badge text-bg-warning">Needs review</span>
                        <span className="badge text-bg-danger">Blocked</span>
                    </div>
                    <div className={styles.statusExamples}>
                        <span className="badge rounded-pill text-bg-success">Published</span>
                        <span className="badge rounded-pill text-bg-secondary">Draft</span>
                        <span className="badge rounded-pill text-bg-dark">Archived</span>
                    </div>
                </article>

                <article className={styles.sampleCard}>
                    <span className={styles.kicker}>COUNTS AND CATEGORIES</span>
                    <div className={styles.countExamples}>
                        <span className={styles.countItem}><FiTag aria-hidden="true" /> New feature <span className="badge text-bg-primary">New</span></span>
                        <span className={styles.countItem}><FiClock aria-hidden="true" /> Notifications <span className="badge rounded-pill text-bg-danger">4</span></span>
                        <span className={styles.countItem}>Cart items <span className="badge rounded-pill text-bg-dark">2</span></span>
                    </div>
                </article>
            </div>

            <div className={styles.listCard}>
                <div className={styles.listHeading}>
                    <div><span className={styles.kicker}>FILTER A STATUS LIST</span><h3>Work overview</h3></div>
                    <span className={styles.resultCount} aria-live="polite">{visibleItems.length} items</span>
                </div>
                <div className={styles.filters} role="group" aria-label="Filter items by status">
                    {filterOptions.map((filter) => (
                        <button
                            aria-pressed={activeFilter === filter}
                            className={`btn btn-sm ${activeFilter === filter ? "btn-dark" : "btn-outline-dark"}`}
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            type="button"
                        >
                            {filter === "All" ? "All statuses" : filter}
                        </button>
                    ))}
                </div>
                <ul className={styles.itemList}>
                    {visibleItems.map((item) => (
                        <li key={item.name}>
                            <div><strong>{item.name}</strong><span>{item.detail}</span></div>
                            <span className={`badge text-bg-${item.tone}`}>{item.status}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default Badges;
