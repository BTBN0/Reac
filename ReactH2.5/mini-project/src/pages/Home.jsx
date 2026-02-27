import React from "react";
import { useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { TaskContext } from "../context/TaskContext";

export default function Home() {
    const { tasks, deleteTask } = useContext(TaskContext)
    const navigate = useNavigate()
    useEffect(() => {
        console.log("task done")
    }, []);
    return (
        <div className="mx-auto max-w-4xl px-4 py-8">

            {/* Page title + total */}
            <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold">All Tasks</h2>
                <p className="text-sm text-gray-500">Total: {tasks.length}</p>
            </div>

            {/* tasks байхгүй үед */}
            {tasks.length === 0 ? (
                <div className="rounded-2xl border bg-white p-6 text-center">
                    <p className="text-gray-600">No tasks yet...</p>
                </div>
            ) : (
                // tasks байвал map хийгээд харуулна
                <ul className="flex flex-col gap-3">
                    {tasks.map((task) => (
                        <li
                            key={task.id} // list дээр заавал key хэрэгтэй
                            className="flex items-center justify-between rounded-2xl border bg-white p-4 shadow-sm"
                        >
                            {/* Task info */}
                            <div className="flex flex-col">
                                <span className="text-base font-semibold">{task.title}</span>
                                <span className="text-xs text-gray-500">ID: {task.id}</span>
                            </div>

                            {/* Buttons */}
                            <div className="flex gap-2">

                                {/* View button -> TaskDetail руу шилжинэ */}
                                <button
                                    onClick={() => navigate(`/task/${task.id}`)}
                                    className="rounded-xl bg-gray-100 px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-200"
                                >
                                    View
                                </button>

                                {/* Delete button -> context дээрээс устгана */}
                                <button
                                    onClick={() => deleteTask(task.id)}
                                    className="rounded-xl bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600"
                                >
                                    Delete
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}