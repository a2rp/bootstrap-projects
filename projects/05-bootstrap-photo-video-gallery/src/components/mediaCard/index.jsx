function MediaCard({ media, onSelect }) {
    const imageSource = media.type === "video" ? media.poster : media.src;
    const mediaKind = media.type === "video" ? "Video" : "Photo";

    return (
        <article className="card h-100 border-0 shadow-sm overflow-hidden">
            <button
                className="btn p-0 border-0 rounded-0 text-start position-relative"
                type="button"
                onClick={() => onSelect(media)}
                aria-label={`Open ${mediaKind.toLowerCase()}: ${media.title}`}
            >
                <div className="ratio ratio-4x3">
                    <img
                        className="object-fit-cover"
                        src={imageSource}
                        alt={media.alt}
                        loading="lazy"
                    />
                </div>
                <span className="position-absolute top-0 start-0 m-3 badge rounded-pill text-bg-light">
                    <i
                        className={`bi ${media.type === "video" ? "bi-play-fill" : "bi-camera"} me-1`}
                        aria-hidden="true"
                    />
                    {mediaKind}
                </span>
                {media.type === "video" ? (
                    <span className="position-absolute top-50 start-50 translate-middle rounded-circle bg-light bg-opacity-75 text-dark p-3">
                        <i className="bi bi-play-fill fs-3" aria-hidden="true" />
                    </span>
                ) : null}
            </button>
            <div className="card-body d-flex flex-column p-3 p-lg-4">
                <div className="d-flex justify-content-between align-items-center gap-2 mb-2">
                    <span className="small text-uppercase fw-semibold text-primary">
                        {media.category}
                    </span>
                    <span className="small text-body-secondary">{mediaKind}</span>
                </div>
                <h3 className="h5 card-title fw-semibold mb-2">{media.title}</h3>
                <p className="card-text text-body-secondary small mb-0">{media.caption}</p>
            </div>
        </article>
    );
}

export default MediaCard;
