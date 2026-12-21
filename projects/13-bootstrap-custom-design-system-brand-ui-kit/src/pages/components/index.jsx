import { useState } from "react";
import ComponentPreview from "../../components/componentPreview/index.jsx";
import PageHeader from "../../components/pageHeader/index.jsx";
import { componentGroups } from "../../data/componentData.js";

function PreviewContent({ id, count, onAction, activeTab, setActiveTab, expanded, setExpanded }) {
    if (id === "buttons")
        return (
            <div className="d-flex flex-wrap align-items-center gap-2">
                <button className="btn btn-primary" onClick={onAction}>
                    Create workspace
                </button>
                <button className="btn btn-outline-secondary" onClick={onAction}>
                    Preview
                </button>
                <button className="btn btn-link" onClick={onAction}>
                    Learn more
                </button>
                <span className="small text-body-secondary ms-sm-2">
                    {count ? "Actions tried: " + count : "Try an action to see the interaction."}
                </span>
            </div>
        );
    if (id === "badges-alerts")
        return (
            <div className="vstack gap-3 align-items-start">
                <div className="d-flex flex-wrap gap-2">
                    <span className="badge text-bg-success">Published</span>
                    <span className="badge text-bg-warning">Needs review</span>
                    <span className="badge text-bg-secondary">Draft</span>
                </div>
                <div className="alert alert-primary mb-0 w-100">
                    <i className="bi bi-check-circle me-2" aria-hidden="true" />
                    Your workspace changes are saved.
                </div>
            </div>
        );
    if (id === "cards")
        return (
            <div className="card border rounded-4" style={{ maxWidth: 420 }}>
                <div className="card-body p-4">
                    <div className="d-flex justify-content-between">
                        <div>
                            <p className="small text-body-secondary mb-1">ACTIVE WORKSPACE</p>
                            <h3 className="h4">Northstar Studio</h3>
                        </div>
                        <span className="badge bg-success-subtle text-success-emphasis align-self-start">
                            Live
                        </span>
                    </div>
                    <p className="text-body-secondary">
                        A reusable card groups related information and one clear action.
                    </p>
                    <button className="btn btn-sm btn-outline-primary">Open workspace</button>
                </div>
            </div>
        );
    return (
        <div>
            <div className="nav nav-pills gap-2 mb-3" role="tablist" aria-label="Preview tabs">
                {["Overview", "Tokens", "Usage"].map((tab) => (
                    <button
                        key={tab}
                        className={"nav-link " + (activeTab === tab ? "active" : "")}
                        role="tab"
                        aria-selected={activeTab === tab}
                        onClick={() => setActiveTab(tab)}
                    >
                        {tab}
                    </button>
                ))}
            </div>
            <div className="border rounded-3 p-3">
                <strong>{activeTab} content</strong>
                <p className="text-body-secondary mb-0 mt-1">
                    Bootstrap tabs provide a compact way to switch between related panels.
                </p>
            </div>
            <div className="accordion mt-3">
                <div className="accordion-item">
                    <h3 className="accordion-header">
                        <button
                            className={"accordion-button " + (expanded ? "" : "collapsed")}
                            onClick={() => setExpanded(!expanded)}
                            aria-expanded={expanded}
                        >
                            Why use progressive disclosure?
                        </button>
                    </h3>
                    {expanded && (
                        <div className="accordion-body">
                            Keep secondary details available without making the page feel crowded.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function Components() {
    const [count, setCount] = useState(0);
    const [activeTab, setActiveTab] = useState("Overview");
    const [expanded, setExpanded] = useState(true);
    return (
        <div className="container-fluid py-4 py-xl-5 px-3 px-xl-5">
            <PageHeader
                eyebrow="Component library"
                title="Patterns you can put to work."
                description="Preview branded Bootstrap components in context, inspect the markup, and copy a starting point for your own project."
            />
            <div className="alert alert-light border d-flex align-items-start gap-2 mb-4">
                <i className="bi bi-info-circle text-primary mt-1" aria-hidden="true" />
                <span>
                    These examples are live interface patterns. Use the Preview and Code controls to
                    explore each one.
                </span>
            </div>
            <div className="row g-4">
                {componentGroups.map((group) => (
                    <div className="col-12" key={group.id}>
                        <ComponentPreview {...group}>
                            <PreviewContent
                                id={group.id}
                                count={count}
                                onAction={() => setCount((value) => value + 1)}
                                activeTab={activeTab}
                                setActiveTab={setActiveTab}
                                expanded={expanded}
                                setExpanded={setExpanded}
                            />
                        </ComponentPreview>
                    </div>
                ))}
            </div>
        </div>
    );
}
