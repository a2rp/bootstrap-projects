function ProductGallery({ images, selectedImageId, onSelect }) {
    const selectedImage = images.find((image) => image.id === selectedImageId) || images[0];

    return (
        <div aria-label="Product images">
            <div className="ratio ratio-1x1 bg-body-tertiary rounded-4 overflow-hidden mb-3">
                <img
                    className="w-100 h-100 object-fit-contain"
                    src={selectedImage.src}
                    alt={selectedImage.alt}
                />
            </div>
            <div className="row row-cols-4 g-2" aria-label="Choose a product view">
                {images.map((image) => {
                    const isSelected = image.id === selectedImage.id;

                    return (
                        <div className="col" key={image.id}>
                            <button
                                className={`btn p-0 w-100 border border-2 rounded-3 overflow-hidden ${isSelected ? "border-primary" : "border-body-tertiary"}`}
                                type="button"
                                onClick={() => onSelect(image.id)}
                                aria-label={`Show ${image.label.toLowerCase()}`}
                                aria-pressed={isSelected}
                            >
                                <span className="ratio ratio-1x1 bg-body-tertiary d-block">
                                    <img
                                        className="w-100 h-100 object-fit-cover"
                                        src={image.src}
                                        alt=""
                                    />
                                </span>
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default ProductGallery;
