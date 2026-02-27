import { useContext } from "react"; // useContext hook
import { Link, useParams } from "react-router-dom"; // URL params болон Link
import { TaskContext } from "../context/TaskContext"; // global tasks
import React from "react";
export default function TaskDetail() {
    const { id } = useParams();
    const { tasks } = useContext(TaskContext);

    const task = tasks.find((t) => t.id === Number(id));

    if (!task) {
        return (
            <div className="mx-auto max-w-4xl px-4 py-8">
                <div className="rounded-2xl border bg-white p-6 text-center shadow-sm">
                    <h2 className="text-xl font-bold">Task not found</h2>

                    <Link
                        to="/"
                        className="mt-4 inline-block rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-gray-800"
                    >
                        Back Home
                    </Link>
                </div>
            </div>
        );
    }
    return (

        <div className="mx-auto max-w-4xl px-4 py-8">
            <h2 className="mb-6 text-2xl font-bold">Task Detail</h2>

            <div className="rounded-2xl border bg-white p-6 shadow-sm">
                <p className="text-sm text-gray-500">ID</p>
                <p className="mb-4 text-lg font-semibold">{task.id}</p>

                <p className="text-sm text-gray-500">Title</p>
                <p className="text-lg font-semibold">{task.title}</p>

                <Link
                    to="/"
                    className="mt-6 inline-block rounded-xl bg-gray-100 px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-200"
                >
                    ← Back
                </Link>
            </div>
        </div>
    );
}
