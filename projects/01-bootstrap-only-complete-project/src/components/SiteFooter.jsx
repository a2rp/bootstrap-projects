const SiteFooter = () => {
    return (
        <footer className="border-top bg-body-tertiary" id="footer">
            <div className="container py-5">
                <div className="row g-4">
                    <div className="col-12 col-lg-5">
                        <a className="navbar-brand d-inline-flex align-items-center gap-2 fw-bold mb-3" href="#home">
                            <img src="/logo.png" alt="" width="36" height="36" />
                            <span>COMMON GOODS</span>
                        </a>
                        <p className="text-secondary" style={{ maxWidth: "340px" }}>
                            Useful things for everyday life, chosen with care and made to be kept.
                        </p>
                    </div>
                    <div className="col-6 col-lg-3">
                        <h2 className="h6 fw-bold">Explore</h2>
                        <ul className="nav flex-column gap-2">
                            <li className="nav-item"><a className="nav-link p-0 text-secondary" href="#shop">Shop all</a></li>
                            <li className="nav-item"><a className="nav-link p-0 text-secondary" href="#collections">Collections</a></li>
                            <li className="nav-item"><a className="nav-link p-0 text-secondary" href="#story">Our story</a></li>
                        </ul>
                    </div>
                    <div className="col-6 col-lg-3">
                        <h2 className="h6 fw-bold">Need a hand?</h2>
                        <ul className="nav flex-column gap-2">
                            <li className="nav-item"><a className="nav-link p-0 text-secondary" href="#faq">FAQs</a></li>
                            <li className="nav-item"><a className="nav-link p-0 text-secondary" href="#newsletter">Newsletter</a></li>
                            <li className="nav-item"><a className="nav-link p-0 text-secondary" href="#home">Back to top ↑</a></li>
                        </ul>
                    </div>
                </div>
                <div className="d-flex flex-column flex-sm-row justify-content-between gap-2 border-top mt-4 pt-4 small text-secondary">
                    <span>© {new Date().getFullYear()} Common Goods. Demo project for Bootstrap.</span>
                    <span>Built with Bootstrap 5.3</span>
                </div>
            </div>
        </footer>
    );
};

export default SiteFooter;
