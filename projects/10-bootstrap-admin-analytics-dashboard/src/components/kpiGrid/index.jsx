import KpiCard from "../kpiCard/index.jsx";

export default function KpiGrid({ metrics = [] }) {
    return (
        <section className="row g-3 mb-4" aria-label="Key performance indicators">
            {metrics.map((metric) => (
                <div className="col-12 col-sm-6 col-xxl-3" key={metric.label}>
                    <KpiCard metric={metric} />
                </div>
            ))}
        </section>
    );
}
