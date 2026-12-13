import { useMemo, useState } from "react";
import { LuImages } from "react-icons/lu";
import photos from "../../data/photos";
import styles from "./styles.module.css";

const categories = ["All photos", "Landscapes", "Architecture", "Details"];

const Gallery = () => {
    const [activeCategory, setActiveCategory] = useState(categories[0]);
    const visiblePhotos = useMemo(
        () => activeCategory === "All photos"
            ? photos
            : photos.filter((photo) => photo.category === activeCategory),
        [activeCategory],
    );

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

                <div className={styles.grid}>
                    {visiblePhotos.map((photo, index) => (
                        <article
                            className={`${styles.card} ${styles[photo.shape]}`}
                            key={photo.id}
                            style={{ "--photo-order": index }}
                        >
                            <img className={styles.image} src={photo.image} alt={photo.alt} loading="lazy" />
                            <div className={styles.caption}>
                                <div>
                                    <h3>{photo.title}</h3>
                                    <p>{photo.location}</p>
                                </div>
                                <span>{photo.category}</span>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
