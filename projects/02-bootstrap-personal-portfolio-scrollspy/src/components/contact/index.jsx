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
                title="Contact me"
                description="Use the form to try browser-side validation, or visit my profile links."
            />
            <div className="row g-5">
                <div className="col-12 col-lg-7">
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
                            <div className="invalid-feedback">
                                Enter a valid email address.
                            </div>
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
                            Validate message
                        </button>
                        <p className="form-text mt-3 mb-0" aria-live="polite">
                            {status || "This demo validates your form but does not send messages."}
                        </p>
                    </form>
                </div>
                <div className="col-12 col-lg-5">
                    <h3 className="h5 fw-semibold mb-3">Find me online</h3>
                    <ul className="list-unstyled d-grid gap-3">
                        <li>
                            <a
                                className="link-body-emphasis"
                                href={portfolioData.profile.website}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <i className="bi bi-globe2 me-2" aria-hidden="true" />
                                Personal website
                            </a>
                        </li>
                        <li>
                            <a
                                className="link-body-emphasis"
                                href={portfolioData.profile.github}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <i className="bi bi-github me-2" aria-hidden="true" />
                                GitHub
                            </a>
                        </li>
                        <li>
                            <a
                                className="link-body-emphasis"
                                href={portfolioData.profile.linkedin}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <i className="bi bi-linkedin me-2" aria-hidden="true" />
                                LinkedIn
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default Contact;
