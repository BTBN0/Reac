import React from "react";
import { useDispatch, useSelector } from "react-redux"
import { deleteTodo, toggleTodo } from "../features/todo/todoSlice"

function TodoList() {
    const dispatch = useDispatch();
    const { items, loading, error } = useSelector((state) => state.todos);

    if (loading) return <p className="text-gray-500">loading...</p>
    if (error) return <p className="text-red-500">{error}</p>
    return (
        <div className="mt-4 space-y-2">
            {items.map((todo) => (
                <div
                    key={todo.id}
                    className="flex items-center justify-between rounded-xl border px-3 py-2"
                >
                    <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            checked={todo.done}
                            onChange={() => dispatch(toggleTodo(todo))}
                            className="h-4 w-4"
                        />
                        <p className={todo.done ? "line-through text-gray-400" : ""}>
                            {todo.text}
                        </p>
                    </div>

                    <button
                        onClick={() => dispatch(deleteTodo(todo.id))}
                        className="rounded-lg bg-red-500 px-3 py-1 text-white hover:opacity-80"
                    >
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
}
export default TodoList;