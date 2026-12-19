function Footer({ profile }) {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-top py-4">
            <div className="container d-flex flex-column flex-sm-row align-items-center justify-content-between gap-3">
                <p className="small text-secondary mb-0">
                    <i className="bi bi-c-circle me-1" aria-hidden="true" />
                    {currentYear} {profile.name}. All rights reserved.
                </p>

                <div className="d-flex align-items-center gap-3">
                    <p className="small text-secondary mb-0">
                        Built by{" "}
                        <a
                            className="link-light fw-semibold link-offset-2 link-underline-opacity-0 link-underline-opacity-75-hover"
                            href={profile.website}
                            target="_blank"
                            rel="noreferrer"
                        >
                            {profile.name}
                        </a>
                    </p>
                    <a
                        className="text-secondary fs-5"
                        href={profile.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${profile.name} on GitHub`}
                    >
                        <i className="bi bi-github" aria-hidden="true" />
                    </a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
