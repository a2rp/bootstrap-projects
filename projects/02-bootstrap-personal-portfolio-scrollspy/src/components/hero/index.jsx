function Hero({ profile, styles = {} }) {
    return (
        <section
            id="home"
            className={`min-vh-100 d-flex align-items-center py-5 ${styles.hero ?? ""}`.trim()}
            aria-labelledby="home-title"
        >
            <div className="container">
                <div className="row align-items-center gy-5">
                    <div className={`col-lg-7 ${styles.content ?? ""}`.trim()}>
                        <p className={`text-uppercase fw-semibold small mb-3 ${styles.eyebrow ?? ""}`.trim()}>
                            {profile.role}
                        </p>
                        <h1
                            className={`display-2 fw-bold ${styles.title ?? ""}`.trim()}
                            id="home-title"
                        >
                            Hello, I&apos;m {profile.name}.
                        </h1>
                        <p className={`lead mt-4 ${styles.introduction ?? ""}`.trim()}>
                            {profile.introduction}
                        </p>
                        <a
                            className={`btn btn-lg mt-3 ${styles.action ?? ""}`.trim()}
                            href="#projects"
                        >
                            Explore my work
                            <i
                                className="bi bi-arrow-down-right ms-2"
                                aria-hidden="true"
                            />
                        </a>
                    </div>
                    <div className={`col-lg-5 text-center ${styles.visual ?? ""}`.trim()}>
                        <img
                            className={`img-fluid rounded-circle ${styles.profileImage ?? ""}`.trim()}
                            src={profile.image}
                            alt={`Portrait of ${profile.name}`}
                            width="360"
                            height="360"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;
