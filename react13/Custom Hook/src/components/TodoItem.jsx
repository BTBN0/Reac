import { useState } from 'react';

export function TodoItem({ todo, onToggle, onDelete, onEdit }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.text);

    const handleSave = () => {
        onEdit(todo.id, editText);
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditText(todo.text);
        setIsEditing(false);
    };

    return (
        <div className={`flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm border-2 transition-all ${todo.completed ? 'border-green-200 bg-green-50' : 'border-gray-200'
            }`}>

            <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}
                className="w-5 h-5 rounded border-gray-300 text-blue-500"
            />

            <div className="flex-1">
                {isEditing ? (
                    <input
                        type="text"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSave();
                            if (e.key === 'Escape') handleCancel();
                        }}
                        className="w-full px-2 py-1 border border-blue-300 rounded focus:ring-2 focus:ring-blue-500"
                        autoFocus
                    />
                ) : (
                    <span className={`text-gray-800 ${todo.completed ? 'line-through text-gray-400' : ''}`}>
                        {todo.text}
                    </span>
                )}
            </div>

            <div className="flex gap-2">
                {isEditing ? (
                    <>
                        <button
                            onClick={handleSave}
                            className="px-3 py-1 text-sm bg-green-500 text-white rounded hover:bg-green-600 transition"
                        >
                            ✓
                        </button>
                        <button
                            onClick={handleCancel}
                            className="px-3 py-1 text-sm bg-gray-500 text-white rounded hover:bg-gray-600 transition"
                        >
                            ✕
                        </button>
                    </>
                ) : (
                    <>
                        <button
                            onClick={() => setIsEditing(true)}
                            className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                        >
                            ✏️
                        </button>
                        <button
                            onClick={() => onDelete(todo.id)}
                            className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600 transition"
                        >
                            🗑️
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}
export default TodoItem;