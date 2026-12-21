import { useState } from "react";
import { assignees, boardColumns, labelOptions, priorities } from "../../data/boardData.js";

function emptyTask(defaultStatus) {
    return {
        title: "",
        description: "",
        status: defaultStatus || "backlog",
        priority: "medium",
        assigneeId: "",
        dueDate: "",
        labels: [],
    };
}

export default function TaskForm({ initialTask, defaultStatus, onSubmit }) {
    const [formData, setFormData] = useState(() => initialTask || emptyTask(defaultStatus));

    const updateField = (event) => {
        const { name, value } = event.target;
        setFormData((current) => ({ ...current, [name]: value }));
    };

    const toggleLabel = (label) => {
        setFormData((current) => ({
            ...current,
            labels: current.labels.includes(label)
                ? current.labels.filter((item) => item !== label)
                : [...current.labels, label],
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        onSubmit({
            ...formData,
            title: formData.title.trim(),
            description: formData.description.trim(),
        });
    };

    return (
        <form id="task-form" onSubmit={handleSubmit}>
            <div className="mb-3">
                <label className="form-label fw-semibold" htmlFor="taskTitle">
                    Task title <span className="text-danger">*</span>
                </label>
                <input
                    className="form-control"
                    id="taskTitle"
                    name="title"
                    value={formData.title}
                    onChange={updateField}
                    maxLength={100}
                    required
                    autoFocus
                />
            </div>
            <div className="mb-3">
                <label className="form-label fw-semibold" htmlFor="taskDescription">
                    Description
                </label>
                <textarea
                    className="form-control"
                    id="taskDescription"
                    name="description"
                    rows="3"
                    value={formData.description}
                    onChange={updateField}
                    maxLength={500}
                    placeholder="Add context or a clear next step..."
                />
            </div>
            <div className="row g-3 mb-3">
                <div className="col-sm-6">
                    <label className="form-label fw-semibold" htmlFor="taskStatus">
                        Status
                    </label>
                    <select
                        className="form-select"
                        id="taskStatus"
                        name="status"
                        value={formData.status}
                        onChange={updateField}
                    >
                        {boardColumns.map((column) => (
                            <option key={column.id} value={column.id}>
                                {column.title}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="col-sm-6">
                    <label className="form-label fw-semibold" htmlFor="taskPriority">
                        Priority
                    </label>
                    <select
                        className="form-select"
                        id="taskPriority"
                        name="priority"
                        value={formData.priority}
                        onChange={updateField}
                    >
                        {priorities.map((priority) => (
                            <option key={priority.value} value={priority.value}>
                                {priority.label}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="col-sm-6">
                    <label className="form-label fw-semibold" htmlFor="taskAssignee">
                        Assignee
                    </label>
                    <select
                        className="form-select"
                        id="taskAssignee"
                        name="assigneeId"
                        value={formData.assigneeId}
                        onChange={updateField}
                    >
                        <option value="">Unassigned</option>
                        {assignees.map((person) => (
                            <option key={person.id} value={person.id}>
                                {person.name}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="col-sm-6">
                    <label className="form-label fw-semibold" htmlFor="taskDueDate">
                        Due date
                    </label>
                    <input
                        className="form-control"
                        id="taskDueDate"
                        name="dueDate"
                        type="date"
                        value={formData.dueDate}
                        onChange={updateField}
                    />
                </div>
            </div>
            <fieldset>
                <legend className="form-label fw-semibold fs-6">Labels</legend>
                <div className="d-flex flex-wrap gap-2">
                    {labelOptions.map((label) => (
                        <div className="form-check form-check-inline" key={label}>
                            <input
                                className="btn-check"
                                id={`label-${label.toLowerCase()}`}
                                type="checkbox"
                                checked={formData.labels.includes(label)}
                                onChange={() => toggleLabel(label)}
                            />
                            <label
                                className="btn btn-sm btn-outline-secondary rounded-pill"
                                htmlFor={`label-${label.toLowerCase()}`}
                            >
                                {label}
                            </label>
                        </div>
                    ))}
                </div>
            </fieldset>
        </form>
    );
}
