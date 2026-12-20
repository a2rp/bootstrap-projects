import { useEffect, useRef } from "react";
import { Modal } from "bootstrap";
import TaskForm from "../taskForm/index.jsx";

function TaskModal({ isOpen, task, onSubmit, onClose }) {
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

    function handleSubmit(taskDetails) {
        onSubmit(taskDetails);
        modalInstanceRef.current?.hide();
    }

    return (
        <div
            className="modal fade"
            tabIndex="-1"
            aria-labelledby="task-modal-title"
            aria-hidden="true"
            ref={modalElementRef}
        >
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header">
                        <div>
                            <p className="small text-primary fw-semibold text-uppercase mb-1">
                                {task ? "Keep your list up to date" : "Capture a next step"}
                            </p>
                            <h2 className="modal-title fs-4" id="task-modal-title">
                                {task ? "Edit task" : "Add a task"}
                            </h2>
                        </div>
                        <button
                            className="btn-close"
                            type="button"
                            data-bs-dismiss="modal"
                            aria-label="Close task form"
                        />
                    </div>
                    <TaskForm
                        key={`${task?.id ?? "new-task"}-${isOpen}`}
                        task={task}
                        onSubmit={handleSubmit}
                        onCancel={() => modalInstanceRef.current?.hide()}
                    />
                </div>
            </div>
        </div>
    );
}

export default TaskModal;
