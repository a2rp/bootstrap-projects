import { Link } from "react-router-dom";
import PageHeader from "../../components/pageHeader/index.jsx";
import { colorSwatches } from "../../data/foundationData.js";
import { siteData } from "../../data/siteData.js";

const principles = [
    {
        icon: "bi-universal-access",
        title: "Accessible by default",
        text: "Visible focus, readable contrast, and clear labels are part of each pattern.",
    },
    {
        icon: "bi-sliders",
        title: "Useful customization",
        text: "Bootstrap foundations are tuned into a consistent brand language.",
    },
    {
        icon: "bi-code-square",
        title: "Ready to reuse",
        text: "Explore working previews and copy concise markup for your own prototypes.",
    },
];

export default function Home() {
    return (
        <div className="container-fluid py-4 py-xl-5 px-3 px-xl-5">
            <PageHeader
                eyebrow="Interface toolkit"
                title="A system for clear, consistent UI."
                description="Forma turns Bootstrap into a cohesive, accessible interface language. Explore the foundations, try real component patterns, and switch the theme."
            />
            <section
                className="rounded-4 p-4 p-lg-5 mb-4 mb-xl-5 text-white overflow-hidden"
                style={{ background: "linear-gradient(125deg, #3525a5, #6454e8 58%, #0f766e)" }}
            >
                <div className="row align-items-center g-4">
                    <div className="col-lg-8">
                        <span className="badge rounded-pill bg-white text-primary mb-3">
                            FORMA 1.0 · BOOTSTRAP + REACT
                        </span>
                        <h2 className="display-5 fw-bold mb-3">Start with a strong foundation.</h2>
                        <p className="lead text-white mb-4">
                            Explore a practical UI kit designed for real product work, from color
                            and type to forms and theme modes.
                        </p>
                        <div className="d-flex flex-wrap gap-2">
                            <Link className="btn btn-light btn-lg" to="/foundations">
                                Explore foundations{" "}
                                <i className="bi bi-arrow-right ms-2" aria-hidden="true" />
                            </Link>
                            <Link className="btn btn-outline-light btn-lg" to="/components">
                                Browse components
                            </Link>
                        </div>
                    </div>
                    <div className="col-lg-4">
                        <div className="bg-white bg-opacity-10 border border-white border-opacity-25 rounded-4 p-4">
                            <div className="d-flex align-items-center justify-content-between mb-4">
                                <span className="small text-white-50">BRAND PALETTE</span>
                                <i className="bi bi-palette2 fs-4" aria-hidden="true" />
                            </div>
                            <div className="d-flex gap-2 mb-3">
                                {colorSwatches.slice(0, 4).map((swatch) => (
                                    <span
                                        key={swatch.token}
                                        className="rounded-circle border border-white border-opacity-50"
                                        style={{
                                            width: 42,
                                            height: 42,
                                            backgroundColor: swatch.value,
                                        }}
                                        aria-label={swatch.name}
                                        title={swatch.name}
                                    />
                                ))}
                            </div>
                            <div className="fs-5 fw-semibold">A deliberate visual language</div>
                            <div className="small text-white-50 mt-1">
                                Tokens stay consistent across every page.
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="mb-4 mb-xl-5">
                <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-3">
                    <div>
                        <p className="small fw-bold text-primary text-uppercase mb-1">
                            Explore the system
                        </p>
                        <h2 className="h3 mb-0">One toolkit, four useful views</h2>
                    </div>
                    <span className="text-body-secondary small">
                        Built for product teams and learning
                    </span>
                </div>
                <div className="row g-3">
                    {siteData.navigation.slice(1).map((item, index) => (
                        <div className="col-sm-6 col-xxl-3" key={item.to}>
                            <Link
                                to={item.to}
                                className="card h-100 border-0 shadow-sm rounded-4 text-decoration-none text-body"
                            >
                                <div className="card-body p-4">
                                    <span
                                        className="d-inline-flex align-items-center justify-content-center rounded-3 bg-primary-subtle text-primary fs-4 mb-3"
                                        style={{ width: 48, height: 48 }}
                                    >
                                        <i className={`bi ${item.icon}`} aria-hidden="true" />
                                    </span>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <h3 className="h5 mb-0">{item.label}</h3>
                                        <i
                                            className="bi bi-arrow-up-right text-body-secondary"
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <p className="small text-body-secondary mt-2 mb-0">
                                        {
                                            [
                                                "Color, type, spacing, and shape tokens.",
                                                "Live examples with reusable markup.",
                                                "Accessible field patterns and feedback.",
                                                "Three modes with saved preferences.",
                                            ][index]
                                        }
                                    </p>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </section>
            <section>
                <div className="row g-3">
                    {principles.map((item) => (
                        <div className="col-md-4" key={item.title}>
                            <article className="card h-100 border rounded-4 bg-transparent">
                                <div className="card-body p-4">
                                    <i
                                        className={`bi ${item.icon} text-primary fs-4`}
                                        aria-hidden="true"
                                    />
                                    <h3 className="h5 mt-3">{item.title}</h3>
                                    <p className="text-body-secondary mb-0">{item.text}</p>
                                </div>
                            </article>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
