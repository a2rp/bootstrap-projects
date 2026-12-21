import { useEffect, useRef } from "react";
import Modal from "bootstrap/js/dist/modal.js";

function GalleryModal({ media, onClose }) {
    const modalElementRef = useRef(null);
    const onCloseRef = useRef(onClose);

    useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    useEffect(() => {
        const modalElement = modalElementRef.current;
        const modal = Modal.getOrCreateInstance(modalElement, {
            backdrop: true,
            keyboard: true,
        });
        const handleHidden = () => onCloseRef.current();

        modalElement.addEventListener("hidden.bs.modal", handleHidden);

        return () => {
            modalElement.removeEventListener("hidden.bs.modal", handleHidden);
            modal.hide();
            modal.dispose();
        };
    }, []);

    useEffect(() => {
        const modal = Modal.getInstance(modalElementRef.current);

        if (!modal) {
            return;
        }

        if (media) {
            modal.show();
        } else {
            modal.hide();
        }
    }, [media]);

    return (
        <div
            className="modal fade"
            id="gallery-media-modal"
            ref={modalElementRef}
            tabIndex="-1"
            aria-labelledby="gallery-media-modal-title"
            aria-hidden="true"
        >
            <div className="modal-dialog modal-dialog-centered modal-xl">
                <div className="modal-content bg-dark text-light border-0">
                    <div className="modal-header border-secondary">
                        <div>
                            <p className="small text-uppercase text-info fw-semibold mb-1">
                                {media
                                    ? `${media.category} | ${media.type === "video" ? "Video" : "Photo"}`
                                    : "Gallery media"}
                            </p>
                            <h2 className="modal-title h4" id="gallery-media-modal-title">
                                {media?.title || "Selected media"}
                            </h2>
                        </div>
                        <button
                            className="btn-close btn-close-white"
                            type="button"
                            data-bs-dismiss="modal"
                            aria-label="Close media viewer"
                        />
                    </div>
                    <div className="modal-body p-3 p-lg-4">
                        {media ? (
                            media.type === "video" ? (
                                <video
                                    className="d-block w-100 rounded"
                                    controls
                                    playsInline
                                    preload="metadata"
                                    poster={media.poster}
                                    aria-label={media.alt}
                                >
                                    <source src={media.src} type="video/mp4" />
                                    Your browser does not support HTML video.
                                </video>
                            ) : (
                                <img
                                    className="d-block img-fluid rounded mx-auto"
                                    src={media.src}
                                    alt={media.alt}
                                />
                            )
                        ) : (
                            <p className="text-white-50 mb-0">
                                Choose a photo or video to preview it.
                            </p>
                        )}
                        {media ? <p className="text-white-50 mt-3 mb-0">{media.caption}</p> : null}
                    </div>
                    <div className="modal-footer border-secondary">
                        <button
                            className="btn btn-outline-light rounded-pill px-4"
                            type="button"
                            data-bs-dismiss="modal"
                        >
                            Close viewer
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default GalleryModal;
