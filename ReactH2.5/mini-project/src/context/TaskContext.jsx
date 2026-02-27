import React from "react";
import { createContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

export const TaskContext = createContext();

const defaultTasks = [
    { id: 1, title: "React" },
    { id: 2, title: "Build" },
];

export function TaskProvider({ children }) {
    const [tasks, setTasks] = useLocalStorage("tasks", defaultTasks);

    const addTask = (title) => {
        const newTask = {
            id: Date.now(),
            title: title,
        };
        setTasks([...tasks, newTask]);
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter((t) => t.id !== id));
    };

    return (
        <TaskContext.Provider value={{ tasks, addTask, deleteTask }}>
            {children}
        </TaskContext.Provider>
    );
}



