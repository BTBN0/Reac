import React from "react";
import { useContext, useEffect, useRef, useState } from "react";
// useState = input value хадгална
// useRef = input focus хийх
// useEffect = component mount үед focus ажиллуулах
// useContext = addTask авах

import { useNavigate } from "react-router-dom";
// submit хийсний дараа Home руу redirect хийх

import { TaskContext } from "../context/TaskContext";

export default function AddTask() {
    // Title input state
    const [title, setTitle] = useState("");

    // Input DOM-г барих ref
    const inputRef = useRef(null);

    // redirect хийх hook
    const navigate = useNavigate();

    // Context-с addTask function авна
    const { addTask } = useContext(TaskContext);

    // Page нээгдэхэд input autofocus хийх
    useEffect(() => {
        inputRef.current.focus();
    }, []);

    // Form submit хийх үед
    const handleSubmit = (e) => {
        e.preventDefault(); // refresh болохоос сэргийлнэ

        // хоосон байвал нэмэхгүй
        if (!title.trim()) return;

        // Context-д task нэмнэ
        addTask(title);

        // Home page руу redirect хийнэ
        navigate("/");
    };

    return (
        <div className="mx-auto max-w-4xl px-4 py-8">
            <h2 className="mb-6 text-2xl font-bold">Add Task</h2>

            <div className="rounded-2xl border bg-white p-6 shadow-sm">
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                    {/* Input хэсэг */}
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-gray-700">
                            Task Title
                        </label>

                        <input
                            ref={inputRef} // autofocus хийх ref
                            value={title} // state холбоно
                            onChange={(e) => setTitle(e.target.value)} // бичихэд state update
                            placeholder="Write your task..."
                            className="rounded-xl border px-4 py-3 outline-none focus:border-black"
                        />
                    </div>

                    {/* Submit button */}
                    <button
                        type="submit"
                        className="rounded-xl bg-black px-4 py-3 text-sm font-semibold text-white hover:bg-gray-800"
                    >
                        Add
                    </button>
                </form>
            </div>
        </div>
    );
}
