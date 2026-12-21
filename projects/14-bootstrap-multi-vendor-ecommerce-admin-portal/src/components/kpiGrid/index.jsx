import KpiCard from "../kpiCard/index.jsx";

export default function KpiGrid({ metrics }) {
    return (
        <section className="row g-3 g-xl-4 mb-4" aria-label="Marketplace key metrics">
            {metrics.map((metric) => (
                <div className="col-sm-6 col-xxl-3" key={metric.label}>
                    <KpiCard metric={metric} />
                </div>
            ))}
        </section>
    );
}
