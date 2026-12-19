import portfolioData from "../../data/portfolioData.js";

const Footer = () => {
    return (
        <footer className="border-top py-4 mt-5">
            <div className="container d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">
                <p className="text-body-secondary small mb-0">
                    &copy; {new Date().getFullYear()} {portfolioData.profile.name}. All rights
                    reserved.
                </p>
                <nav aria-label="Social links">
                    <ul className="list-inline mb-0">
                        <li className="list-inline-item">
                            <a
                                className="link-body-emphasis"
                                href={portfolioData.profile.website}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Website
                            </a>
                        </li>
                        <li className="list-inline-item ms-3">
                            <a
                                className="link-body-emphasis"
                                href={portfolioData.profile.github}
                                target="_blank"
                                rel="noreferrer"
                            >
                                GitHub
                            </a>
                        </li>
                        <li className="list-inline-item ms-3">
                            <a
                                className="link-body-emphasis"
                                href={portfolioData.profile.linkedin}
                                target="_blank"
                                rel="noreferrer"
                            >
                                LinkedIn
                            </a>
                        </li>
                    </ul>
                </nav>
            </div>
        </footer>
    );
};

export default Footer;
