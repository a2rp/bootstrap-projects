import galleryData from "../../data/galleryData";
import SectionHeading from "../sectionHeading";

function Gallery({ onImageSelect }) {
    return (
        <section id="gallery" className="container py-5" aria-label="Restaurant gallery">
            <SectionHeading
                eyebrow="A seat at our table"
                title="A taste of the evening."
                description="Explore the space, the shared plates, and the little details that make a meal memorable."
            />
            <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-3">
                {galleryData.map((image) => (
                    <div className="col" key={image.id}>
                        <article className="card h-100 overflow-hidden shadow-sm">
                            <button
                                className="btn p-0 border-0 rounded-0 text-start"
                                type="button"
                                onClick={() => onImageSelect(image)}
                                aria-label={`Open image: ${image.caption}`}
                            >
                                <img
                                    src={image.src}
                                    className="card-img-top object-fit-cover"
                                    style={{ height: "260px" }}
                                    alt={image.alt}
                                    loading="lazy"
                                />
                            </button>
                            <div className="card-body">
                                <p className="small text-uppercase text-secondary fw-semibold mb-1">
                                    {image.category}
                                </p>
                                <h3 className="h5 card-title mb-0">{image.caption}</h3>
                            </div>
                        </article>
                    </div>
                ))}
            </div>
            <p className="small text-body-secondary mt-3 mb-0">
                Photography used for this sample restaurant concept is sourced from Unsplash.
            </p>
        </section>
    );
}

export default Gallery;
