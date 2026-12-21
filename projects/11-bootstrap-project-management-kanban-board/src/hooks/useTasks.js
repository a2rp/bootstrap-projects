import { useState } from "react";
import { boardColumns, demoTasks } from "../data/boardData.js";

const STORAGE_KEY = "northstar-kanban-tasks-v1";
const validStatuses = new Set(boardColumns.map((column) => column.id));

function readStoredTasks() {
    try {
        const storedValue = window.localStorage.getItem(STORAGE_KEY);
        if (!storedValue) return demoTasks;

        const parsedTasks = JSON.parse(storedValue);
        if (!Array.isArray(parsedTasks)) return demoTasks;

        const validTasks = parsedTasks.filter(
            (task) =>
                task &&
                typeof task.id === "string" &&
                typeof task.title === "string" &&
                validStatuses.has(task.status),
        );

        return validTasks.length === parsedTasks.length ? validTasks : demoTasks;
    } catch {
        return demoTasks;
    }
}

function getStorageStatus() {
    try {
        window.localStorage.getItem(STORAGE_KEY);
        return "saved";
    } catch {
        return "unavailable";
    }
}

export function useTasks() {
    const [tasks, setTasks] = useState(readStoredTasks);
    const [storageStatus, setStorageStatus] = useState(getStorageStatus);

    const commitTasks = (nextTasks) => {
        setTasks(nextTasks);
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextTasks));
            setStorageStatus("saved");
        } catch {
            setStorageStatus("unavailable");
        }
    };

    const addTask = (taskDetails) => {
        const newTask = {
            ...taskDetails,
            id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            completed: taskDetails.status === "done",
        };
        commitTasks([...tasks, newTask]);
        return newTask.id;
    };

    const updateTask = (taskId, taskDetails) => {
        commitTasks(
            tasks.map((task) =>
                task.id === taskId
                    ? {
                          ...task,
                          ...taskDetails,
                          id: task.id,
                          completed: taskDetails.status === "done",
                      }
                    : task,
            ),
        );
    };

    const deleteTask = (taskId) => {
        commitTasks(tasks.filter((task) => task.id !== taskId));
    };

    const setTaskStatus = (taskId, status) => {
        if (!validStatuses.has(status)) return;

        commitTasks(
            tasks.map((task) =>
                task.id === taskId ? { ...task, status, completed: status === "done" } : task,
            ),
        );
    };

    const moveTask = (taskId, targetStatus, targetIndex) => {
        if (!validStatuses.has(targetStatus)) return;

        const sourceIndex = tasks.findIndex((task) => task.id === taskId);
        if (sourceIndex < 0) return;

        const sourceTask = tasks[sourceIndex];
        const nextTasks = tasks.filter((task) => task.id !== taskId);
        const movedTask = {
            ...sourceTask,
            status: targetStatus,
            completed: targetStatus === "done",
        };

        const targetTaskIndexes = nextTasks.reduce((indexes, task, index) => {
            if (task.status === targetStatus) indexes.push(index);
            return indexes;
        }, []);

        const safeIndex = Math.max(
            0,
            Math.min(targetIndex ?? targetTaskIndexes.length, targetTaskIndexes.length),
        );
        const insertAt =
            targetTaskIndexes[safeIndex] ?? (targetTaskIndexes.at(-1) ?? nextTasks.length - 1) + 1;
        nextTasks.splice(Math.max(0, insertAt), 0, movedTask);
        commitTasks(nextTasks);
    };

    return { tasks, storageStatus, addTask, updateTask, deleteTask, setTaskStatus, moveTask };
}
