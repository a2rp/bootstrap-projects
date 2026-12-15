import { useState } from "react";

const NewsletterSection = () => {
    const [subscribed, setSubscribed] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();
        setSubscribed(true);
    };

    return (
        <section className="container py-5" id="newsletter" aria-labelledby="newsletter-title">
            <div className="rounded-4 bg-body-tertiary p-4 p-lg-5">
                <div className="row align-items-center g-4">
                    <div className="col-lg-6">
                        <p className="text-uppercase text-secondary small fw-semibold mb-2">Notes from Common Goods</p>
                        <h2 className="h2 fw-bold mb-2" id="newsletter-title">A little good in your inbox.</h2>
                        <p className="text-secondary mb-0">New arrivals, useful ideas, and the occasional note from our makers.</p>
                    </div>
                    <div className="col-lg-6">
                        {subscribed ? (
                            <div className="alert alert-success mb-0" role="status">Thanks for signing up. You are on the list.</div>
                        ) : (
                            <form className="needs-validation" onSubmit={handleSubmit}>
                                <label className="form-label" htmlFor="newsletterEmail">Email address</label>
                                <div className="input-group input-group-lg">
                                    <input
                                        className="form-control"
                                        id="newsletterEmail"
                                        type="email"
                                        name="email"
                                        placeholder="you@example.com"
                                        autoComplete="email"
                                        required
                                    />
                                    <button className="btn btn-dark" type="submit">Sign me up</button>
                                </div>
                                <p className="form-text mb-0">By subscribing, you agree to receive occasional email updates. Unsubscribe any time.</p>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NewsletterSection;
