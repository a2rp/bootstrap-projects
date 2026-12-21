import AlertsPanel from "../components/alertsPanel/index.jsx";
import AnalyticsPanel from "../components/analyticsPanel/index.jsx";

export default function AnalyticsPage() {
    return (
        <>
            <header className="mb-4">
                <div className="small text-secondary mb-2">PERFORMANCE</div>
                <h1 className="h2 fw-bold mb-2">Analytics</h1>
                <p className="text-secondary mb-0">
                    Explore revenue trends, traffic sources, and the latest business signals.
                </p>
            </header>
            <AnalyticsPanel />
            <AlertsPanel />
        </>
    );
}
