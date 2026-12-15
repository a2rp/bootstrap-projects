const StorySection = () => {
    return (
        <section className="container py-5" id="story" aria-labelledby="story-title">
            <div className="row g-0 overflow-hidden rounded-4 bg-dark text-white">
                <div className="col-lg-6">
                    <img
                        className="img-fluid w-100 h-100 object-fit-cover"
                        style={{ minHeight: "320px", maxHeight: "480px" }}
                        src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1100&q=80"
                        alt="Quiet, sunlit home filled with well-loved everyday objects"
                        loading="lazy"
                    />
                </div>
                <div className="col-lg-6 d-flex align-items-center">
                    <div className="p-4 p-md-5">
                        <p className="text-uppercase small fw-semibold text-white-50 mb-3">Less, but better</p>
                        <h2 className="display-6 fw-bold mb-3" id="story-title">Useful things deserve a longer life.</h2>
                        <p className="text-white-50 mb-4">
                            We look for honest materials, careful details, and useful design. The result is a small collection of everyday goods you can keep reaching for.
                        </p>
                        <a className="btn btn-light" href="#faq">Get to know us <span aria-hidden="true">→</span></a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default StorySection;
