import { useEffect, useRef } from "react";
import { Modal } from "bootstrap";

export default function DeleteTaskModal({ isOpen, task, onClose, onConfirm }) {
    const modalRef = useRef(null);
    const onCloseRef = useRef(onClose);

    useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    useEffect(() => {
        const element = modalRef.current;
        if (!element) return undefined;

        const modal = Modal.getOrCreateInstance(element);
        const handleHidden = () => onCloseRef.current?.();
        element.addEventListener("hidden.bs.modal", handleHidden);
        return () => {
            element.removeEventListener("hidden.bs.modal", handleHidden);
            modal.dispose();
        };
    }, []);

    useEffect(() => {
        const element = modalRef.current;
        if (!element) return;

        const modal = Modal.getOrCreateInstance(element);
        if (isOpen) modal.show();
        else modal.hide();
    }, [isOpen]);

    return (
        <div
            className="modal fade"
            tabIndex="-1"
            aria-labelledby="deleteTaskTitle"
            aria-hidden="true"
            ref={modalRef}
        >
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header border-0 pb-0">
                        <span
                            className="d-inline-flex align-items-center justify-content-center rounded-circle bg-danger-subtle text-danger"
                            style={{ width: 44, height: 44 }}
                        >
                            <i className="bi bi-trash3" aria-hidden="true" />
                        </span>
                        <button
                            type="button"
                            className="btn-close"
                            data-bs-dismiss="modal"
                            aria-label="Close confirmation"
                        />
                    </div>
                    <div className="modal-body pt-3">
                        <h2 className="h5 fw-bold" id="deleteTaskTitle">
                            Delete this task?
                        </h2>
                        <p className="text-body-secondary mb-0">
                            “{task?.title || "Untitled task"}” will be removed from this browser's
                            demo board. This action cannot be undone.
                        </p>
                    </div>
                    <div className="modal-footer border-0 pt-0">
                        <button
                            type="button"
                            className="btn btn-outline-secondary"
                            data-bs-dismiss="modal"
                        >
                            Keep task
                        </button>
                        <button
                            type="button"
                            className="btn btn-danger"
                            data-bs-dismiss="modal"
                            onClick={() => onConfirm(task?.id)}
                        >
                            <i className="bi bi-trash3 me-2" aria-hidden="true" />
                            Delete task
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
