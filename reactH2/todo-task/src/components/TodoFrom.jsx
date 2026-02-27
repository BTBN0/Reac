import React from "react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";

export default function TodoForm() {
    const [text, setText] = useState("");
    const dispatch = useDispatch();

    const handleAdd = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        dispatch(addTodo(text));
        setText("");
    };

    return (
        <form onSubmit={handleAdd} className="flex gap-2">
            <input
                className="w-full rounded-xl border px-3 py-2 outline-none focus:ring"
                placeholder="Todo бич..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button className="rounded-xl bg-black px-4 py-2 text-white hover:opacity-80">
                Add
            </button>
        </form>
    );
}
