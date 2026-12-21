import { useState } from "react";
import { taskCategories, taskPriorities } from "../../data/taskData.js";

function TaskForm({ task, onSubmit, onCancel }) {
    const [formData, setFormData] = useState(() => ({
        title: task?.title ?? "",
        description: task?.description ?? "",
        category: task?.category ?? taskCategories[0],
        priority: task?.priority ?? "Medium",
        dueDate: task?.dueDate ?? "",
    }));

    function updateField(event) {
        const { name, value } = event.target;
        setFormData((currentData) => ({ ...currentData, [name]: value }));
    }

    function handleSubmit(event) {
        event.preventDefault();
        onSubmit(formData);
    }

    return (
        <form id="task-editor-form" onSubmit={handleSubmit}>
            <div className="modal-body">
                <div className="mb-3">
                    <label className="form-label fw-semibold" htmlFor="task-title">
                        Task name{" "}
                        <span className="text-danger" aria-hidden="true">
                            *
                        </span>
                    </label>
                    <input
                        className="form-control form-control-lg"
                        id="task-title"
                        name="title"
                        type="text"
                        value={formData.title}
                        onChange={updateField}
                        maxLength="120"
                        placeholder="What needs to get done?"
                        autoFocus
                        required
                    />
                    <div className="form-text">Keep it clear and easy to act on.</div>
                </div>
                <div className="mb-3">
                    <label className="form-label fw-semibold" htmlFor="task-description">
                        Notes
                    </label>
                    <textarea
                        className="form-control"
                        id="task-description"
                        name="description"
                        rows="3"
                        value={formData.description}
                        onChange={updateField}
                        maxLength="500"
                        placeholder="Add a little context if helpful"
                    />
                </div>
                <div className="row g-3">
                    <div className="col-sm-6">
                        <label className="form-label fw-semibold" htmlFor="task-category">
                            Category
                        </label>
                        <select
                            className="form-select"
                            id="task-category"
                            name="category"
                            value={formData.category}
                            onChange={updateField}
                        >
                            {taskCategories.map((category) => (
                                <option value={category} key={category}>
                                    {category}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="col-sm-6">
                        <label className="form-label fw-semibold" htmlFor="task-priority">
                            Priority
                        </label>
                        <select
                            className="form-select"
                            id="task-priority"
                            name="priority"
                            value={formData.priority}
                            onChange={updateField}
                        >
                            {taskPriorities.map((priority) => (
                                <option value={priority} key={priority}>
                                    {priority}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="col-12">
                        <label className="form-label fw-semibold" htmlFor="task-due-date">
                            Due date{" "}
                            <span className="text-body-secondary fw-normal">(optional)</span>
                        </label>
                        <input
                            className="form-control"
                            id="task-due-date"
                            name="dueDate"
                            type="date"
                            value={formData.dueDate}
                            onChange={updateField}
                        />
                    </div>
                </div>
            </div>
            <div className="modal-footer">
                <button className="btn btn-outline-secondary" type="button" onClick={onCancel}>
                    Cancel
                </button>
                <button className="btn btn-primary" type="submit">
                    <i className="bi bi-check2 me-2" aria-hidden="true" />
                    {task ? "Save changes" : "Create task"}
                </button>
            </div>
        </form>
    );
}

export default TaskForm;
