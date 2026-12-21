import { useEffect, useState } from "react";
import { starterTasks, storageKey, taskCategories, taskPriorities } from "../data/taskData.js";

const copyStarterTasks = () => starterTasks.map((task) => ({ ...task }));

function readTasks() {
    if (typeof window === "undefined") return copyStarterTasks();

    try {
        const storedValue = window.localStorage.getItem(storageKey);
        if (storedValue === null) return copyStarterTasks();

        const parsedTasks = JSON.parse(storedValue);
        if (!Array.isArray(parsedTasks)) return copyStarterTasks();

        return parsedTasks
            .filter((task) => task && typeof task.id === "string" && typeof task.title === "string")
            .map((task) => ({
                id: task.id,
                title: task.title,
                description: typeof task.description === "string" ? task.description : "",
                category: taskCategories.includes(task.category) ? task.category : "Personal",
                priority: taskPriorities.includes(task.priority) ? task.priority : "Medium",
                dueDate: typeof task.dueDate === "string" ? task.dueDate : "",
                completed: Boolean(task.completed),
                createdAt:
                    typeof task.createdAt === "string" ? task.createdAt : new Date().toISOString(),
            }));
    } catch {
        return copyStarterTasks();
    }
}

function createTaskId() {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
        return crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function useTasks() {
    const [tasks, setTasks] = useState(readTasks);

    useEffect(() => {
        try {
            window.localStorage.setItem(storageKey, JSON.stringify(tasks));
        } catch {
            // Keep in-memory task actions usable when browser storage is unavailable.
        }
    }, [tasks]);

    function addTask(taskDetails) {
        const task = {
            id: createTaskId(),
            title: taskDetails.title.trim(),
            description: taskDetails.description.trim(),
            category: taskDetails.category,
            priority: taskDetails.priority,
            dueDate: taskDetails.dueDate,
            completed: false,
            createdAt: new Date().toISOString(),
        };

        setTasks((currentTasks) => [task, ...currentTasks]);
    }

    function updateTask(taskId, taskDetails) {
        setTasks((currentTasks) =>
            currentTasks.map((task) =>
                task.id === taskId
                    ? {
                          ...task,
                          title: taskDetails.title.trim(),
                          description: taskDetails.description.trim(),
                          category: taskDetails.category,
                          priority: taskDetails.priority,
                          dueDate: taskDetails.dueDate,
                      }
                    : task,
            ),
        );
    }

    function toggleTask(taskId) {
        setTasks((currentTasks) =>
            currentTasks.map((task) =>
                task.id === taskId ? { ...task, completed: !task.completed } : task,
            ),
        );
    }

    function deleteTask(taskId) {
        setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));
    }

    return { tasks, addTask, updateTask, toggleTask, deleteTask };
}
