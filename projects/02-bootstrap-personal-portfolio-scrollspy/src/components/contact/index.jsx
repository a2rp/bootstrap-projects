import { useState } from "react";

function Contact({ section }) {
    const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
    const [status, setStatus] = useState(null);

    function handleSubmit(event) {
        event.preventDefault();
        setHasAttemptedSubmit(true);

        if (!event.currentTarget.checkValidity()) {
            setStatus({
                type: "error",
                message: "Please complete the required fields and check the email address.",
            });
            return;
        }

        setStatus({
            type: "success",
            message: "Your form is valid. Message delivery is not connected in this demo yet.",
        });
    }

    return (
        <section
            className="py-5 border-top"
            id={section.id}
            aria-labelledby={`${section.id}-title`}
        >
            <div className="container py-lg-5">
                <div className="row g-5 align-items-start">
                    <div className="col-lg-5">
                        <header>
                            <p className="text-uppercase fw-semibold small mb-2 text-warning">
                                {section.number} / {section.eyebrow}
                            </p>
                            <h2 className="display-5 fw-bold" id={`${section.id}-title`}>
                                {section.title}
                            </h2>
                            <p className="lead mt-3 text-secondary">
                                {section.description}
                            </p>
                        </header>
                    </div>

                    <div className="col-lg-7">
                        <form
                            className={`needs-validation ${hasAttemptedSubmit ? "was-validated" : ""}`.trim()}
                            noValidate
                            onSubmit={handleSubmit}
                        >
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <label className="form-label" htmlFor="contact-name">
                                        Name <span aria-hidden="true">*</span>
                                    </label>
                                    <input
                                        className="form-control"
                                        id="contact-name"
                                        name="name"
                                        type="text"
                                        autoComplete="name"
                                        minLength={2}
                                        maxLength={80}
                                        required
                                        aria-describedby="contact-name-feedback"
                                    />
                                    <div className="invalid-feedback" id="contact-name-feedback">
                                        Enter a name with at least 2 characters.
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label" htmlFor="contact-email">
                                        Email <span aria-hidden="true">*</span>
                                    </label>
                                    <input
                                        className="form-control"
                                        id="contact-email"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        maxLength={254}
                                        required
                                        aria-describedby="contact-email-feedback"
                                    />
                                    <div className="invalid-feedback" id="contact-email-feedback">
                                        Enter a valid email address.
                                    </div>
                                </div>

                                <div className="col-12">
                                    <label className="form-label" htmlFor="contact-subject">
                                        Subject
                                    </label>
                                    <input
                                        className="form-control"
                                        id="contact-subject"
                                        name="subject"
                                        type="text"
                                        maxLength={120}
                                    />
                                </div>

                                <div className="col-12">
                                    <label className="form-label" htmlFor="contact-message">
                                        Message <span aria-hidden="true">*</span>
                                    </label>
                                    <textarea
                                        className="form-control"
                                        id="contact-message"
                                        name="message"
                                        rows="5"
                                        minLength={20}
                                        maxLength={2000}
                                        required
                                        aria-describedby="contact-message-feedback"
                                    />
                                    <div className="invalid-feedback" id="contact-message-feedback">
                                        Enter a message with at least 20 characters.
                                    </div>
                                </div>

                                <div className="col-12 d-flex flex-column align-items-start gap-3">
                                    <button className="btn btn-warning fw-semibold px-4 py-2" type="submit">
                                        Check message
                                        <i className="bi bi-arrow-right ms-2" aria-hidden="true" />
                                    </button>
                                    {status && (
                                        <p
                                            className={`small mb-0 ${status.type === "error" ? "text-danger" : "text-success"}`}
                                            role={status.type === "error" ? "alert" : "status"}
                                        >
                                            {status.message}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Contact;
