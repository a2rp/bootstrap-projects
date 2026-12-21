import MediaCard from "../mediaCard/index.jsx";

function MediaGrid({ items, onSelect }) {
    if (items.length === 0) {
        return (
            <div
                className="alert alert-light border text-body-secondary text-center py-5"
                role="status"
            >
                <i className="bi bi-images fs-2 d-block mb-2" aria-hidden="true" />
                No media in this collection yet. Choose another filter to keep exploring.
            </div>
        );
    }

    return (
        <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4" aria-live="polite">
            {items.map((media) => (
                <div className="col" key={media.id}>
                    <MediaCard media={media} onSelect={onSelect} />
                </div>
            ))}
        </div>
    );
}

export default MediaGrid;
