import { useEffect, useRef } from "react";
import { Modal } from "bootstrap";

function GalleryModal({ image, onClose }) {
    const modalElement = useRef(null);

    useEffect(() => {
        const element = modalElement.current;

        if (!element) {
            return undefined;
        }

        const modal = Modal.getOrCreateInstance(element);
        const handleHidden = () => onClose();
        element.addEventListener("hidden.bs.modal", handleHidden);

        if (image) {
            modal.show();
        } else {
            modal.hide();
        }

        return () => {
            element.removeEventListener("hidden.bs.modal", handleHidden);
        };
    }, [image, onClose]);

    return (
        <div
            className="modal fade"
            id="gallery-image-modal"
            tabIndex="-1"
            aria-labelledby="gallery-image-modal-title"
            aria-hidden="true"
            ref={modalElement}
        >
            <div className="modal-dialog modal-xl modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header">
                        <div>
                            <p className="text-uppercase small fw-semibold text-secondary mb-1">
                                {image?.category || "Restaurant gallery"}
                            </p>
                            <h2 className="modal-title fs-5" id="gallery-image-modal-title">
                                {image?.caption || "Gallery image"}
                            </h2>
                        </div>
                        <button
                            type="button"
                            className="btn-close"
                            data-bs-dismiss="modal"
                            aria-label="Close image"
                        />
                    </div>
                    <div className="modal-body text-center">
                        {image ? (
                            <img src={image.src} className="img-fluid rounded" alt={image.alt} />
                        ) : null}
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default GalleryModal;
