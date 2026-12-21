import { useEffect, useRef } from "react";
import { Modal } from "bootstrap";

function DeleteTaskModal({ isOpen, task, onConfirm, onClose }) {
    const modalElementRef = useRef(null);
    const modalInstanceRef = useRef(null);

    useEffect(() => {
        const modalElement = modalElementRef.current;
        if (!modalElement) return undefined;

        const modalInstance = Modal.getOrCreateInstance(modalElement);
        modalInstanceRef.current = modalInstance;

        function handleHidden() {
            onClose();
        }

        modalElement.addEventListener("hidden.bs.modal", handleHidden);

        return () => {
            modalElement.removeEventListener("hidden.bs.modal", handleHidden);
            modalInstance.dispose();
            modalInstanceRef.current = null;
        };
    }, [onClose]);

    useEffect(() => {
        const modalInstance = modalInstanceRef.current;
        if (!modalInstance) return;

        if (isOpen) modalInstance.show();
        else modalInstance.hide();
    }, [isOpen]);

    function confirmDelete() {
        if (!task) return;
        onConfirm(task.id);
        modalInstanceRef.current?.hide();
    }

    return (
        <div
            className="modal fade"
            tabIndex="-1"
            aria-labelledby="delete-task-title"
            aria-hidden="true"
            ref={modalElementRef}
        >
            <div className="modal-dialog modal-dialog-centered modal-sm">
                <div className="modal-content">
                    <div className="modal-header border-0 pb-0">
                        <span
                            className="rounded-circle bg-danger-subtle text-danger p-3"
                            aria-hidden="true"
                        >
                            <i className="bi bi-trash3 fs-5" />
                        </span>
                        <button
                            className="btn-close"
                            type="button"
                            data-bs-dismiss="modal"
                            aria-label="Cancel deletion"
                        />
                    </div>
                    <div className="modal-body pt-3">
                        <h2 className="h5" id="delete-task-title">
                            Delete this task?
                        </h2>
                        <p className="text-body-secondary mb-0">
                            <span className="fw-semibold text-body">{task?.title}</span> will be
                            removed from this browser. This cannot be undone.
                        </p>
                    </div>
                    <div className="modal-footer border-0 pt-0">
                        <button
                            className="btn btn-outline-secondary"
                            type="button"
                            data-bs-dismiss="modal"
                        >
                            Keep task
                        </button>
                        <button
                            className="btn btn-danger"
                            type="button"
                            onClick={confirmDelete}
                            disabled={!task}
                        >
                            Delete task
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DeleteTaskModal;
