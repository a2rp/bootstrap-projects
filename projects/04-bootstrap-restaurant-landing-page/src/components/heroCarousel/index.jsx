import siteData from "../../data/siteData";

const slides = [
    {
        id: "welcome",
        image: "/images/evening-table.jpg",
        alt: "A welcoming dinner table with colourful dishes ready to share",
        eyebrow: siteData.hero.eyebrow,
        title: siteData.hero.title,
        description: siteData.hero.description,
    },
    {
        id: "the-kitchen",
        image: "/images/plated-dinner.jpg",
        alt: "A thoughtfully plated dinner prepared for an evening meal",
        eyebrow: "Seasonal ingredients, carefully prepared",
        title: "A little smoke in every story.",
        description: "Discover familiar Indian flavours with a fresh, fire-led point of view.",
    },
    {
        id: "the-space",
        image: "/images/dining-room.jpg",
        alt: "A warm restaurant dining room set for an evening gathering",
        eyebrow: "Your table is waiting",
        title: "Make room for a good evening.",
        description:
            "Settle in with friends, order a few plates, and stay for one more conversation.",
    },
];

function HeroCarousel() {
    return (
        <section id="home" aria-label="Restaurant introduction">
            <div
                id="restaurant-hero-carousel"
                className="carousel slide carousel-fade"
                data-bs-ride="carousel"
                data-bs-interval="6500"
            >
                <div className="carousel-indicators">
                    {slides.map((slide, index) => (
                        <button
                            key={slide.id}
                            type="button"
                            data-bs-target="#restaurant-hero-carousel"
                            data-bs-slide-to={index}
                            className={index === 0 ? "active" : ""}
                            aria-current={index === 0 ? "true" : undefined}
                            aria-label={`Show slide ${index + 1}: ${slide.eyebrow}`}
                        />
                    ))}
                </div>
                <div className="carousel-inner">
                    {slides.map((slide, index) => (
                        <div
                            className={`carousel-item${index === 0 ? " active" : ""}`}
                            key={slide.id}
                        >
                            <img
                                src={slide.image}
                                className="d-block w-100 object-fit-cover"
                                style={{ height: "min(76vh, 720px)" }}
                                alt={slide.alt}
                            />
                            <div className="carousel-caption d-flex h-100 align-items-center text-start">
                                <div className="bg-dark bg-opacity-75 rounded-4 p-4 p-md-5 col-lg-8 col-xl-7">
                                    <p className="text-uppercase fw-semibold small mb-3">
                                        {slide.eyebrow}
                                    </p>
                                    <h1 className="display-3 fw-bold mb-3">{slide.title}</h1>
                                    <p className="lead mb-4">{slide.description}</p>
                                    <div className="d-flex flex-wrap gap-3">
                                        <a
                                            className="btn btn-danger btn-lg"
                                            href={siteData.hero.primaryAction.href}
                                        >
                                            {siteData.hero.primaryAction.label}
                                            <i
                                                className="bi bi-arrow-down-right ms-2"
                                                aria-hidden="true"
                                            />
                                        </a>
                                        <button
                                            className="btn btn-outline-light btn-lg"
                                            type="button"
                                            data-bs-toggle="modal"
                                            data-bs-target={
                                                siteData.hero.secondaryAction.modalTarget
                                            }
                                        >
                                            {siteData.hero.secondaryAction.label}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <button
                    className="carousel-control-prev"
                    type="button"
                    data-bs-target="#restaurant-hero-carousel"
                    data-bs-slide="prev"
                    aria-label="Previous slide"
                >
                    <span className="carousel-control-prev-icon" aria-hidden="true" />
                </button>
                <button
                    className="carousel-control-next"
                    type="button"
                    data-bs-target="#restaurant-hero-carousel"
                    data-bs-slide="next"
                    aria-label="Next slide"
                >
                    <span className="carousel-control-next-icon" aria-hidden="true" />
                </button>
            </div>
        </section>
    );
}

export default HeroCarousel;
