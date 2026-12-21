import { useEffect, useRef } from "react";
import { Modal } from "bootstrap";
import TaskForm from "../taskForm/index.jsx";

export default function TaskModal({ isOpen, task, defaultStatus, onClose, onSubmit }) {
    const modalRef = useRef(null);
    const onCloseRef = useRef(onClose);
    const isEditing = Boolean(task);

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
            aria-labelledby="taskModalTitle"
            aria-hidden="true"
            ref={modalRef}
        >
            <div className="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable">
                <div className="modal-content">
                    <div className="modal-header">
                        <div>
                            <div className="text-uppercase small fw-semibold text-primary mb-1">
                                Workspace task
                            </div>
                            <h2 className="modal-title fs-5" id="taskModalTitle">
                                {isEditing ? "Edit task" : "Create a task"}
                            </h2>
                        </div>
                        <button
                            type="button"
                            className="btn-close"
                            data-bs-dismiss="modal"
                            aria-label="Close task form"
                        />
                    </div>
                    <div className="modal-body">
                        {isOpen && (
                            <TaskForm
                                key={`${task?.id || "new"}-${defaultStatus}`}
                                initialTask={task}
                                defaultStatus={defaultStatus}
                                onSubmit={onSubmit}
                            />
                        )}
                    </div>
                    <div className="modal-footer">
                        <button
                            type="button"
                            className="btn btn-outline-secondary"
                            data-bs-dismiss="modal"
                        >
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary" form="task-form">
                            <i
                                className={`bi ${isEditing ? "bi-check2" : "bi-plus-lg"} me-2`}
                                aria-hidden="true"
                            />
                            {isEditing ? "Save changes" : "Create task"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
