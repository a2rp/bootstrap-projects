const HeroSection = () => {
    return (
        <section className="container py-4 py-lg-5" id="home" aria-labelledby="hero-title">
            <div className="row g-0 align-items-stretch overflow-hidden rounded-4 bg-body-tertiary">
                <div className="col-lg-6 d-flex align-items-center">
                    <div className="p-4 p-md-5">
                        <span className="badge rounded-pill text-bg-success mb-3">MADE FOR EVERYDAY</span>
                        <h1 className="display-4 fw-bold lh-1 mb-4" id="hero-title">
                            Good things.<br />For the long run.
                        </h1>
                        <p className="lead text-secondary mb-4">
                            Thoughtful essentials for home, work, and everywhere the day takes you.
                        </p>
                        <div className="d-flex flex-wrap gap-2">
                            <a className="btn btn-dark btn-lg" href="#shop">Shop the collection</a>
                            <a className="btn btn-outline-dark btn-lg" href="#story">Why Common Goods?</a>
                        </div>
                        <p className="small text-secondary mt-4 mb-0">Free delivery on orders over $60</p>
                    </div>
                </div>
                <div className="col-lg-6">
                    <img
                        className="img-fluid w-100 h-100 object-fit-cover"
                        style={{ minHeight: "360px", maxHeight: "560px" }}
                        src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1200&q=85"
                        alt="Reusable water bottle ready for an everyday outing"
                        fetchPriority="high"
                    />
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
