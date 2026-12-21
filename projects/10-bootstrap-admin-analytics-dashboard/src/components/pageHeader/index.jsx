import { dateRanges } from "../../data/dashboardData.js";
import { siteData } from "../../data/siteData.js";

export default function PageHeader({ range = dateRanges[1], onRangeChange }) {
    return (
        <section
            id="overview"
            className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-4"
            aria-labelledby="dashboard-title"
        >
            <div>
                <div className="small text-secondary mb-2">Tuesday, December 20, 2026</div>
                <h1 id="dashboard-title" className="h2 fw-bold mb-2">
                    Good morning, {siteData.profile.name.split(" ")[0]}{" "}
                    <span aria-hidden="true">👋</span>
                </h1>
                <p className="text-secondary mb-0">
                    Here is what is happening with your business today.
                </p>
            </div>
            <div className="d-flex flex-wrap gap-2">
                <label className="visually-hidden" htmlFor="date-range">
                    Analytics date range
                </label>
                <select
                    id="date-range"
                    className="form-select w-auto"
                    value={range}
                    onChange={(event) => onRangeChange?.(event.target.value)}
                >
                    {dateRanges.map((item) => (
                        <option key={item}>{item}</option>
                    ))}
                </select>
                <button type="button" className="btn btn-primary" onClick={() => window.print()}>
                    <i className="bi bi-download me-2" aria-hidden="true" />
                    Export report
                </button>
            </div>
        </section>
    );
}
