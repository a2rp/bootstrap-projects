import { useState } from "react";
import portfolioData from "../../data/portfolioData.js";
import SectionHeading from "../sectionHeading/index.jsx";

const Contact = () => {
    const [wasValidated, setWasValidated] = useState(false);
    const [status, setStatus] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        setWasValidated(true);

        if (!event.currentTarget.checkValidity()) {
            setStatus("Please check the required fields and try again.");
            return;
        }

        setStatus(
            "Your form is valid. This demo has no backend, so the message has not been sent.",
        );
    };

    return (
        <section id="contact" className="container py-5" aria-label="Contact">
            <SectionHeading
                eyebrow="Get in touch"
                title="Let’s start a conversation"
                description="For project discussions, technical collaboration, or a question about my work, connect with me through one of my profiles."
            />
            <div className="row g-5">
                <div className="col-12 col-lg-7">
                    <h3 className="h5 fw-semibold mb-2">Try the contact form</h3>
                    <p className="text-body-secondary mb-4">
                        This frontend demo checks required fields in your browser. It does not send
                        or store a message.
                    </p>
                    <form
                        className={wasValidated ? "was-validated" : ""}
                        onSubmit={handleSubmit}
                        noValidate
                    >
                        <div className="mb-3">
                            <label className="form-label" htmlFor="contact-name">
                                Name
                            </label>
                            <input
                                className="form-control"
                                id="contact-name"
                                name="name"
                                type="text"
                                autoComplete="name"
                                required
                            />
                            <div className="invalid-feedback">Please enter your name.</div>
                        </div>
                        <div className="mb-3">
                            <label className="form-label" htmlFor="contact-email">
                                Email address
                            </label>
                            <input
                                className="form-control"
                                id="contact-email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                            />
                            <div className="invalid-feedback">Enter a valid email address.</div>
                        </div>
                        <div className="mb-3">
                            <label className="form-label" htmlFor="contact-message">
                                Message
                            </label>
                            <textarea
                                className="form-control"
                                id="contact-message"
                                name="message"
                                rows="5"
                                minLength="10"
                                required
                            />
                            <div className="invalid-feedback">
                                Write a message with at least 10 characters.
                            </div>
                        </div>
                        <button className="btn btn-primary" type="submit">
                            Check form fields
                        </button>
                        <p className="form-text mt-3 mb-0" aria-live="polite">
                            {status || "This demo validates your form but does not send messages."}
                        </p>
                    </form>
                </div>
                <div className="col-12 col-lg-5">
                    <h3 className="h5 fw-semibold mb-2">Explore and connect</h3>
                    <p className="text-body-secondary mb-4">
                        Visit my website for more about my work, or find my code and professional
                        profile online.
                    </p>
                    <div className="list-group shadow-sm">
                        <a
                            className="list-group-item list-group-item-action d-flex align-items-center gap-3 p-3"
                            href={portfolioData.profile.website}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <i className="bi bi-globe2 fs-4 text-primary" aria-hidden="true" />
                            <span>
                                <strong className="d-block">Personal website</strong>
                                <span className="small text-body-secondary">
                                    More about my work and background
                                </span>
                            </span>
                        </a>
                        <a
                            className="list-group-item list-group-item-action d-flex align-items-center gap-3 p-3"
                            href={portfolioData.profile.github}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <i className="bi bi-github fs-4 text-primary" aria-hidden="true" />
                            <span>
                                <strong className="d-block">GitHub</strong>
                                <span className="small text-body-secondary">
                                    Browse code and project repositories
                                </span>
                            </span>
                        </a>
                        <a
                            className="list-group-item list-group-item-action d-flex align-items-center gap-3 p-3"
                            href={portfolioData.profile.linkedin}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <i className="bi bi-linkedin fs-4 text-primary" aria-hidden="true" />
                            <span>
                                <strong className="d-block">LinkedIn</strong>
                                <span className="small text-body-secondary">
                                    Connect and view my professional profile
                                </span>
                            </span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
