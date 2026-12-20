import { useEffect } from "react";
import Modal from "bootstrap/js/dist/modal.js";

function GalleryModal({ media, onClose }) {
    useEffect(() => {
        const modalElement = document.getElementById("gallery-media-modal");

        if (!modalElement || !media) {
            return undefined;
        }

        const modal = Modal.getOrCreateInstance(modalElement, {
            backdrop: true,
            keyboard: true,
        });
        const handleHidden = () => onClose();

        modalElement.addEventListener("hidden.bs.modal", handleHidden);
        modal.show();

        return () => {
            modalElement.removeEventListener("hidden.bs.modal", handleHidden);
            modal.hide();
            modal.dispose();
        };
    }, [media, onClose]);

    if (!media) {
        return null;
    }

    return (
        <div
            className="modal fade"
            id="gallery-media-modal"
            tabIndex="-1"
            aria-labelledby="gallery-media-modal-title"
            aria-hidden="true"
        >
            <div className="modal-dialog modal-dialog-centered modal-xl">
                <div className="modal-content bg-dark text-light border-0">
                    <div className="modal-header border-secondary">
                        <div>
                            <p className="small text-uppercase text-info fw-semibold mb-1">
                                {media.category} · {media.type === "video" ? "Video" : "Photo"}
                            </p>
                            <h2 className="modal-title h4" id="gallery-media-modal-title">
                                {media.title}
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
                        {media.type === "video" ? (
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
                            <img className="d-block img-fluid rounded mx-auto" src={media.src} alt={media.alt} />
                        )}
                        <p className="text-white-50 mt-3 mb-0">{media.caption}</p>
                    </div>
                    <div className="modal-footer border-secondary">
                        <button className="btn btn-outline-light rounded-pill px-4" type="button" data-bs-dismiss="modal">
                            Close viewer
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default GalleryModal;
