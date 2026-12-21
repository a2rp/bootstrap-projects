import { useState } from "react";
import { siteData } from "../../data/siteData.js";

const NewsletterForm = () => {
    const [email, setEmail] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);
    const newsletter = siteData.newsletter;

    const handleSubmit = (event) => {
        event.preventDefault();
        setIsSubmitted(true);
        setEmail("");
    };

    return (
        <section
            className="bg-body-tertiary rounded-4 p-4 p-md-5"
            id="newsletter"
            aria-labelledby="newsletter-title"
        >
            <div className="row g-4 align-items-center">
                <div className="col-lg-7">
                    <p className="small fw-semibold text-uppercase text-secondary mb-2">
                        {newsletter.eyebrow}
                    </p>
                    <h2 className="display-6 fw-semibold mb-3" id="newsletter-title">
                        {newsletter.title}
                    </h2>
                    <p className="lead text-secondary mb-0">{newsletter.description}</p>
                </div>
                <div className="col-lg-5">
                    <form className="d-grid gap-3" onSubmit={handleSubmit}>
                        <div>
                            <label className="form-label fw-medium" htmlFor="newsletter-email">
                                {newsletter.emailLabel}
                            </label>
                            <input
                                className="form-control form-control-lg"
                                id="newsletter-email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                placeholder="you@example.com"
                                value={email}
                                required
                                onChange={(event) => {
                                    setEmail(event.target.value);
                                    setIsSubmitted(false);
                                }}
                            />
                        </div>
                        <button className="btn btn-dark btn-lg rounded-pill" type="submit">
                            {newsletter.buttonLabel}
                            <i className="bi bi-arrow-right ms-2" aria-hidden="true" />
                        </button>
                    </form>
                    {isSubmitted && (
                        <p className="alert alert-success mt-3 mb-0" role="status">
                            {newsletter.successMessage}
                        </p>
                    )}
                    <p className="small text-secondary mt-3 mb-0">
                        Frontend demo only. Your email is not sent or stored.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default NewsletterForm;
