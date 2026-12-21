import { useCallback, useMemo, useState } from "react";
import CategoryFilter from "./components/categoryFilter/index.jsx";
import Footer from "./components/footer/index.jsx";
import GalleryModal from "./components/galleryModal/index.jsx";
import Hero from "./components/hero/index.jsx";
import MediaGrid from "./components/mediaGrid/index.jsx";
import Navigation from "./components/navigation/index.jsx";
import SectionHeading from "./components/sectionHeading/index.jsx";
import { galleryCategories, galleryData } from "./data/galleryData.js";
import { siteData } from "./data/siteData.js";

function isInCategory(media, category) {
    if (category === "All") {
        return true;
    }

    if (category === "Photos") {
        return media.type === "image";
    }

    if (category === "Videos") {
        return media.type === "video";
    }

    return media.category === category;
}

function App() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [selectedMedia, setSelectedMedia] = useState(null);

    const filteredMedia = useMemo(
        () => galleryData.filter((media) => isInCategory(media, activeCategory)),
        [activeCategory],
    );

    const getCount = useCallback(
        (category) => galleryData.filter((media) => isInCategory(media, category)).length,
        [],
    );

    const closeMedia = useCallback(() => setSelectedMedia(null), []);

    return (
        <div className="min-vh-100 bg-body text-body">
            <a
                className="visually-hidden-focusable position-absolute top-0 start-0 p-3 bg-body"
                href="#gallery"
            >
                Skip to collection
            </a>
            <Navigation />
            <main>
                <Hero />

                <section className="container py-5" id="gallery" aria-labelledby="gallery-title">
                    <div className="row align-items-end g-4 mb-4">
                        <div className="col-lg-6">
                            <SectionHeading
                                eyebrow="The collection"
                                title="Collected in the moment."
                                description="Browse photographs and short films by format or subject. Select a frame to open it in the viewer."
                                titleId="gallery-title"
                                className="mb-lg-0"
                            />
                        </div>
                        <div className="col-lg-6">
                            <CategoryFilter
                                categories={galleryCategories}
                                activeCategory={activeCategory}
                                onCategoryChange={setActiveCategory}
                                getCount={getCount}
                            />
                        </div>
                    </div>
                    <p className="small text-body-secondary mb-3" aria-live="polite">
                        Showing{" "}
                        <span className="fw-semibold text-body">{filteredMedia.length}</span> of{" "}
                        {galleryData.length} frames
                    </p>
                    <MediaGrid items={filteredMedia} onSelect={setSelectedMedia} />
                </section>

                <section className="bg-body-tertiary py-5" id="about" aria-labelledby="about-title">
                    <div className="container">
                        <div className="row align-items-center gx-4 gy-5">
                            <div className="col-lg-6">
                                <SectionHeading
                                    eyebrow={siteData.about.eyebrow}
                                    title={siteData.about.title}
                                    description={siteData.about.description}
                                    titleId="about-title"
                                    className="mb-0"
                                />
                            </div>
                            <div className="col-lg-6">
                                <ul className="list-unstyled mb-0">
                                    <li className="d-flex gap-3 border-bottom py-3">
                                        <i
                                            className="bi bi-folder2-open text-primary fs-4"
                                            aria-hidden="true"
                                        />
                                        <div>
                                            <h3 className="h6 fw-semibold mb-1">Local by design</h3>
                                            <p className="small text-body-secondary mb-0">
                                                Photos, video, and posters are bundled with the
                                                project.
                                            </p>
                                        </div>
                                    </li>
                                    <li className="d-flex gap-3 border-bottom py-3">
                                        <i
                                            className="bi bi-aspect-ratio text-primary fs-4"
                                            aria-hidden="true"
                                        />
                                        <div>
                                            <h3 className="h6 fw-semibold mb-1">
                                                One focused viewer
                                            </h3>
                                            <p className="small text-body-secondary mb-0">
                                                View photos at a larger size or play video with
                                                native controls.
                                            </p>
                                        </div>
                                    </li>
                                    <li className="d-flex gap-3 py-3">
                                        <i
                                            className="bi bi-phone text-primary fs-4"
                                            aria-hidden="true"
                                        />
                                        <div>
                                            <h3 className="h6 fw-semibold mb-1">
                                                Comfortable on every screen
                                            </h3>
                                            <p className="small text-body-secondary mb-0">
                                                Bootstrap grid and responsive navigation adapt from
                                                phone to desktop.
                                            </p>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
            <GalleryModal media={selectedMedia} onClose={closeMedia} />
        </div>
    );
}

export default App;
