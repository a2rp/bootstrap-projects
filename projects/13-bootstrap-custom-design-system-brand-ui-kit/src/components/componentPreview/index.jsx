import { useState } from "react";
import CodeExample from "../codeExample/index.jsx";

export default function ComponentPreview({ title, description, code, children }) {
    const [tab, setTab] = useState("preview");
    return (
        <section
            className="card border-0 shadow-sm rounded-4 h-100"
            aria-labelledby={`preview-${title.toLowerCase().replaceAll(" ", "-")}`}
        >
            <div className="card-header bg-body border-bottom-0 px-4 pt-4">
                <div className="d-flex flex-column flex-sm-row justify-content-between gap-3">
                    <div>
                        <h2
                            className="h5 mb-1"
                            id={`preview-${title.toLowerCase().replaceAll(" ", "-")}`}
                        >
                            {title}
                        </h2>
                        <p className="small text-body-secondary mb-0">{description}</p>
                    </div>
                    <div
                        className="btn-group btn-group-sm align-self-start"
                        role="group"
                        aria-label={`${title} display mode`}
                    >
                        <button
                            className={`btn ${tab === "preview" ? "btn-primary" : "btn-outline-secondary"}`}
                            onClick={() => setTab("preview")}
                            aria-pressed={tab === "preview"}
                        >
                            Preview
                        </button>
                        <button
                            className={`btn ${tab === "code" ? "btn-primary" : "btn-outline-secondary"}`}
                            onClick={() => setTab("code")}
                            aria-pressed={tab === "code"}
                        >
                            Code
                        </button>
                    </div>
                </div>
            </div>
            <div className="card-body p-4">
                {tab === "preview" ? (
                    <div className="py-3">{children}</div>
                ) : (
                    <CodeExample code={code} />
                )}
            </div>
        </section>
    );
}
