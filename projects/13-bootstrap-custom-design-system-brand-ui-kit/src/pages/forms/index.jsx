import { useState } from "react";
import PageHeader from "../../components/pageHeader/index.jsx";
import CodeExample from "../../components/codeExample/index.jsx";
import { formSnippet } from "../../data/componentData.js";

export default function Forms() {
    const [submitted, setSubmitted] = useState(false);
    const [validated, setValidated] = useState(false);
    const handleSubmit = (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        setValidated(true);
        if (form.checkValidity()) setSubmitted(true);
    };
    return (
        <div className="container-fluid py-4 py-xl-5 px-3 px-xl-5">
            <PageHeader
                eyebrow="Form patterns"
                title="Inputs that guide, not guess."
                description="Use clear labels, helpful context, and validation that makes the next action obvious."
            />
            <div className="row g-4 align-items-start">
                <div className="col-xl-7">
                    <section className="card border-0 shadow-sm rounded-4">
                        <div className="card-body p-4 p-lg-5">
                            <div className="d-flex align-items-start justify-content-between gap-3 mb-4">
                                <div>
                                    <h2 className="h4">Create your workspace</h2>
                                    <p className="text-body-secondary mb-0">
                                        A small, accessible form example with native validation.
                                    </p>
                                </div>
                                <span className="badge bg-primary-subtle text-primary-emphasis">
                                    Step 1 of 2
                                </span>
                            </div>
                            {submitted && (
                                <div className="alert alert-success" role="status">
                                    <i className="bi bi-check-circle me-2" aria-hidden="true" />
                                    Workspace details look good. This demo does not send data.
                                </div>
                            )}
                            <form
                                className={validated ? "was-validated" : ""}
                                noValidate
                                onSubmit={handleSubmit}
                            >
                                <div className="mb-3">
                                    <label className="form-label" htmlFor="workspace-name">
                                        Workspace name <span className="text-danger">*</span>
                                    </label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <i className="bi bi-building" aria-hidden="true" />
                                        </span>
                                        <input
                                            className="form-control"
                                            id="workspace-name"
                                            name="workspace"
                                            required
                                            minLength="2"
                                            placeholder="Northstar Studio"
                                        />
                                        <div className="invalid-feedback">
                                            Enter a workspace name with at least two characters.
                                        </div>
                                    </div>
                                    <div className="form-text">You can change this name later.</div>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label" htmlFor="work-email">
                                        Work email <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        className="form-control"
                                        id="work-email"
                                        type="email"
                                        name="email"
                                        required
                                        placeholder="you@company.com"
                                    />
                                    <div className="invalid-feedback">
                                        Enter a valid email address.
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label" htmlFor="team-size">
                                        Team size
                                    </label>
                                    <select className="form-select" id="team-size" defaultValue="">
                                        <option value="" disabled>
                                            Select a range
                                        </option>
                                        <option>Just me</option>
                                        <option>2 to 10</option>
                                        <option>11 to 50</option>
                                        <option>51+</option>
                                    </select>
                                </div>
                                <div className="form-check form-switch mb-4">
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        role="switch"
                                        id="updates"
                                    />
                                    <label className="form-check-label" htmlFor="updates">
                                        Send me occasional product updates
                                    </label>
                                </div>
                                <div className="d-flex flex-wrap gap-2">
                                    <button type="submit" className="btn btn-primary">
                                        Continue{" "}
                                        <i className="bi bi-arrow-right ms-1" aria-hidden="true" />
                                    </button>
                                    <button
                                        type="reset"
                                        className="btn btn-outline-secondary"
                                        onClick={() => {
                                            setValidated(false);
                                            setSubmitted(false);
                                        }}
                                    >
                                        Reset fields
                                    </button>
                                </div>
                            </form>
                        </div>
                    </section>
                </div>
                <div className="col-xl-5">
                    <div className="card border-0 shadow-sm rounded-4 mb-4">
                        <div className="card-body p-4">
                            <h2 className="h5">Form ingredients</h2>
                            <ul className="list-unstyled vstack gap-3 mb-0 mt-3">
                                {[
                                    [
                                        "bi-tag",
                                        "Visible labels",
                                        "Every control has an associated label.",
                                    ],
                                    [
                                        "bi-chat-square-text",
                                        "Useful help",
                                        "Hints explain what happens next.",
                                    ],
                                    [
                                        "bi-shield-check",
                                        "Clear validation",
                                        "Errors are tied to the field and action.",
                                    ],
                                ].map(([icon, title, text]) => (
                                    <li className="d-flex gap-3" key={title}>
                                        <i
                                            className={"bi " + icon + " text-primary fs-5"}
                                            aria-hidden="true"
                                        />
                                        <div>
                                            <strong>{title}</strong>
                                            <div className="small text-body-secondary">{text}</div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <CodeExample code={formSnippet} />
                </div>
            </div>
        </div>
    );
}
