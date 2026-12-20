import AlertsPanel from "../components/alertsPanel/index.jsx";
import KpiGrid from "../components/kpiGrid/index.jsx";
import PageHeader from "../components/pageHeader/index.jsx";
import { kpiData } from "../data/dashboardData.js";

export default function OverviewPage({ range, onRangeChange }) {
    return (
        <>
            <PageHeader range={range} onRangeChange={onRangeChange} />
            <KpiGrid metrics={kpiData} />
            <AlertsPanel />
        </>
    );
}
