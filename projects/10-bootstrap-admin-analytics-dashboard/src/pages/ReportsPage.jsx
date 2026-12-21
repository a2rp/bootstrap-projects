import RevenueChart from "../components/revenueChart/index.jsx";
import { revenueChartData } from "../data/dashboardData.js";

export default function ReportsPage() {
    const latestRevenue = revenueChartData.revenue.at(-1);
    const latestExpenses = revenueChartData.expenses.at(-1);

    return (
        <>
            <header className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-4">
                <div>
                    <div className="small text-secondary mb-2">BUSINESS REVIEW</div>
                    <h1 className="h2 fw-bold mb-2">Reports</h1>
                    <p className="text-secondary mb-0">
                        A concise snapshot of the sample financial data in this dashboard.
                    </p>
                </div>
                <button
                    type="button"
                    className="btn btn-outline-primary"
                    onClick={() => window.print()}
                >
                    <i className="bi bi-download me-2" aria-hidden="true" />
                    Print this report
                </button>
            </header>
            <div className="alert alert-primary d-flex align-items-center gap-2 small" role="note">
                <i className="bi bi-info-circle-fill" aria-hidden="true" />
                <span>
                    Demo report only. The figures below are illustrative and are not connected to a
                    live account.
                </span>
            </div>
            <div className="row g-3 mb-4">
                <div className="col-12 col-md-4">
                    <div className="card border-0 shadow-sm rounded-4 h-100">
                        <div className="card-body p-4">
                            <div className="small text-secondary mb-2">Revenue this year</div>
                            <div className="h3 fw-bold mb-1">${latestRevenue.toLocaleString()}</div>
                            <div className="small text-success">
                                <i className="bi bi-arrow-up-right me-1" aria-hidden="true" />
                                12.8% from previous period
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-12 col-md-4">
                    <div className="card border-0 shadow-sm rounded-4 h-100">
                        <div className="card-body p-4">
                            <div className="small text-secondary mb-2">Operating expenses</div>
                            <div className="h3 fw-bold mb-1">
                                ${latestExpenses.toLocaleString()}
                            </div>
                            <div className="small text-secondary">Sample yearly total</div>
                        </div>
                    </div>
                </div>
                <div className="col-12 col-md-4">
                    <div className="card border-0 shadow-sm rounded-4 h-100">
                        <div className="card-body p-4">
                            <div className="small text-secondary mb-2">Net revenue</div>
                            <div className="h3 fw-bold mb-1">
                                ${(latestRevenue - latestExpenses).toLocaleString()}
                            </div>
                            <div className="small text-secondary">
                                Revenue less operating expenses
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="mb-4">
                <RevenueChart chartHeight={220} />
            </div>
        </>
    );
}
