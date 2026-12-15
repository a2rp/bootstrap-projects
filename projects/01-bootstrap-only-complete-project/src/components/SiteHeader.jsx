const SiteHeader = ({ bagCount = 0 }) => {
    return (
        <header>
            <nav className="navbar navbar-expand-lg bg-white border-bottom sticky-top" aria-label="Main navigation">
                <div className="container py-2">
                    <a className="navbar-brand d-flex align-items-center gap-2 fw-bold" href="#home">
                        <img src="/logo.png" alt="" width="36" height="36" />
                        <span>COMMON GOODS</span>
                    </a>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#primaryNavigation"
                        aria-controls="primaryNavigation"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon" />
                    </button>

                    <div className="collapse navbar-collapse" id="primaryNavigation">
                        <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-3">
                            <li className="nav-item"><a className="nav-link" href="#shop">Shop</a></li>
                            <li className="nav-item"><a className="nav-link" href="#collections">Collections</a></li>
                            <li className="nav-item"><a className="nav-link" href="#story">Our story</a></li>
                        </ul>
                        <div className="d-flex gap-2 align-items-center">
                            <button className="btn btn-outline-dark" type="button" aria-label="Search products">
                                Search
                            </button>
                            <button
                                className="btn btn-dark position-relative"
                                type="button"
                                data-bs-toggle="offcanvas"
                                data-bs-target="#shoppingCart"
                                aria-controls="shoppingCart"
                            >
                                Bag <span className="badge text-bg-light ms-1">{bagCount}</span>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default SiteHeader;
