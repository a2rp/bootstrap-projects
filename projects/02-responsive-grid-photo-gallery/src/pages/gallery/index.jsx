import { useCallback, useMemo, useState } from "react";
import { LuImages } from "react-icons/lu";
import PhotoViewer from "../../components/photo-viewer";
import photos from "../../data/photos";
import styles from "./styles.module.css";

const categories = ["All photos", "Landscapes", "Architecture", "Details"];

const Gallery = () => {
    const [activeCategory, setActiveCategory] = useState(categories[0]);
    const [selectedPhoto, setSelectedPhoto] = useState(null);
    const visiblePhotos = useMemo(
        () => activeCategory === "All photos"
            ? photos
            : photos.filter((photo) => photo.category === activeCategory),
        [activeCategory],
    );
    const closeViewer = useCallback(() => setSelectedPhoto(null), []);
    const movePhoto = useCallback((offset) => {
        setSelectedPhoto((current) => {
            if (!current || visiblePhotos.length < 2) return current;
            const currentIndex = visiblePhotos.findIndex((photo) => photo.id === current.id);
            const nextIndex = (currentIndex + offset + visiblePhotos.length) % visiblePhotos.length;
            return visiblePhotos[nextIndex];
        });
    }, [visiblePhotos]);

    return (
        <section className={styles.section} id="gallery" aria-labelledby="gallery-title">
            <div className={styles.content}>
                <div className={styles.headingRow}>
                    <div>
                        <p className={styles.eyebrow}>Collected moments <LuImages aria-hidden="true" /></p>
                        <h2 id="gallery-title">A view worth keeping.</h2>
                    </div>
                    <p className={styles.intro}>Small details, faraway places, and the light in between.</p>
                </div>

                <div className={styles.toolbar}>
                    <div className={styles.filters} role="group" aria-label="Filter photos by category">
                        {categories.map((category) => (
                            <button
                                className={activeCategory === category ? styles.activeFilter : styles.filter}
                                key={category}
                                type="button"
                                aria-pressed={activeCategory === category}
                                onClick={() => setActiveCategory(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                    <p className={styles.count} aria-live="polite">
                        {visiblePhotos.length} {visiblePhotos.length === 1 ? "photo" : "photos"}
                    </p>
                </div>

                <div className={`row g-3 ${styles.grid}`}>
                    {visiblePhotos.map((photo, index) => (
                        <div
                            className={`col-12 col-sm-6 ${photo.shape === "wide" ? "col-lg-6" : "col-lg-3"}`}
                            key={photo.id}
                        >
                            <article className={`${styles.card} ${photo.shape === "tall" ? styles.tall : ""}`}>
                                <img className={styles.image} src={photo.image} alt="" loading="lazy" />
                                <button
                                    className={styles.openPhoto}
                                    type="button"
                                    aria-label={`Open ${photo.title}, ${photo.location}`}
                                    onClick={() => setSelectedPhoto(photo)}
                                />
                                <div className={styles.caption}>
                                    <div>
                                        <h3>{photo.title}</h3>
                                        <p>{photo.location}</p>
                                    </div>
                                    <span>{photo.category}</span>
                                </div>
                            </article>
                        </div>
                    ))}
                </div>
            </div>
            {selectedPhoto && (
                <PhotoViewer
                    photo={selectedPhoto}
                    onClose={closeViewer}
                    onPrevious={() => movePhoto(-1)}
                    onNext={() => movePhoto(1)}
                />
            )}
        </section>
    );
};

export default Gallery;
