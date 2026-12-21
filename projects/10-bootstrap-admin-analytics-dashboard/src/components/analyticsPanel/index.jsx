import RevenueChart from "../revenueChart/index.jsx";
import TrafficChart from "../trafficChart/index.jsx";

export default function AnalyticsPanel() {
    return (
        <section id="analytics" className="row g-3 mb-4" aria-label="Business analytics charts">
            <div className="col-12 col-xxl-8">
                <RevenueChart />
            </div>
            <div className="col-12 col-md-6 col-xxl-4">
                <TrafficChart />
            </div>
        </section>
    );
}
