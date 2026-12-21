import PageHeader from "../../components/pageHeader/index.jsx";
import ColorSwatch from "../../components/colorSwatch/index.jsx";
import { colorSwatches, shapeTokens, spacingScale, typeScale } from "../../data/foundationData.js";

export default function Foundations() {
    return (
        <div className="container-fluid py-4 py-xl-5 px-3 px-xl-5">
            <PageHeader
                eyebrow="Foundation"
                title="The details that make a system."
                description="Forma tokens create a dependable visual baseline. Use the values below to build interfaces that feel related, readable, and calm."
            />
            <section className="mb-5">
                <div className="d-flex align-items-end justify-content-between gap-3 mb-3">
                    <div>
                        <h2 className="h3 mb-1">Color palette</h2>
                        <p className="text-body-secondary mb-0">
                            Brand and neutral colors are exposed as reusable CSS custom properties.
                        </p>
                    </div>
                    <span className="badge text-bg-light border">5 core tokens</span>
                </div>
                <div className="row g-3">
                    {colorSwatches.map((color) => (
                        <div className="col-sm-6 col-xl-4 col-xxl-3" key={color.token}>
                            <ColorSwatch {...color} />
                        </div>
                    ))}
                </div>
            </section>
            <div className="row g-4 mb-5">
                <section className="col-xl-7">
                    <div className="card h-100 border-0 shadow-sm rounded-4">
                        <div className="card-body p-4">
                            <h2 className="h3">Type scale</h2>
                            <p className="text-body-secondary">
                                A compact hierarchy that keeps product copy easy to scan.
                            </p>
                            <div>
                                {typeScale.map((item) => (
                                    <div
                                        key={item.label}
                                        className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2 py-3 border-bottom"
                                    >
                                        <div className="small text-body-secondary">
                                            {item.label}
                                            <div className="font-monospace mt-1">{item.size}</div>
                                        </div>
                                        <div className={item.className}>{item.sample}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
                <section className="col-xl-5">
                    <div className="card h-100 border-0 shadow-sm rounded-4">
                        <div className="card-body p-4">
                            <h2 className="h3">Spacing scale</h2>
                            <p className="text-body-secondary">
                                A small rhythm for layout and component breathing room.
                            </p>
                            <div className="vstack gap-3 mt-4">
                                {spacingScale.map((item) => (
                                    <div
                                        key={item.token}
                                        className="d-flex align-items-center gap-3"
                                    >
                                        <code
                                            className="small text-body-secondary"
                                            style={{ width: 72 }}
                                        >
                                            {item.token}
                                        </code>
                                        <div
                                            className="bg-primary rounded-pill"
                                            style={{ height: 12, width: item.width, maxWidth: 240 }}
                                        />
                                        <span className="small font-monospace">{item.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </div>
            <section>
                <div className="card border-0 shadow-sm rounded-4">
                    <div className="card-body p-4">
                        <h2 className="h3">Shape and elevation</h2>
                        <p className="text-body-secondary">
                            Use shape and shadow consistently to show grouping and hierarchy.
                        </p>
                        <div className="row g-3 mt-1">
                            {shapeTokens.map((shape) => (
                                <div className="col-sm-4" key={shape.label}>
                                    <div
                                        className="bg-primary-subtle border border-primary-subtle p-4 text-center"
                                        style={{
                                            borderRadius: shape.radius,
                                            boxShadow: "var(--forma-shadow-card)",
                                        }}
                                    >
                                        <div className="fw-semibold">{shape.label}</div>
                                        <code>{shape.value}</code>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="alert alert-info mt-4 mb-0">
                            <i className="bi bi-universal-access me-2" aria-hidden="true" />
                            Keep text contrast at 4.5:1 or better for normal-sized text, and
                            preserve a visible keyboard focus ring.
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
