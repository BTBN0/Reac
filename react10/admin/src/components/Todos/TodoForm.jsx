import { useState } from 'react';
import { Plus } from 'lucide-react';

export default function TodoForm({ onAddTodo }) {
  const [title, setTitle] = useState('');

  const handleSubmit = () => {
    if (title.trim()) {
      onAddTodo(title);
      setTitle('');
    } else {
      alert('Todo гарчиг оруулна уу!');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Шинэ Todo нэмэх</h2>
      <div className="flex gap-4 mb-4">
        <input
          type="text"
          placeholder="Todo гарчиг"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>
      <button
        onClick={handleSubmit}
        className="flex items-center gap-2 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
      >
        <Plus size={18} />
        Todo нэмэх (INSERT)
      </button>
    </div>
  );
}