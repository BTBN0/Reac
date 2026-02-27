import { useState } from 'react';
import { Edit2, Trash2 } from 'lucide-react';

export default function TodoTable({ todos, users, currentUser, onUpdateTodo, onDeleteTodo, onToggleTodo }) {
  const [editingTodo, setEditingTodo] = useState(null);
  const isAdmin = currentUser.role === 'admin';

  const handleUpdate = () => {
    if (!isAdmin) {
      alert('Танд засах эрх байхгүй!');
      return;
    }
    onUpdateTodo(editingTodo);
    setEditingTodo(null);
  };

  const handleDelete = (id) => {
    if (!isAdmin) {
      alert('Танд устгах эрх байхгүй!');
      return;
    }
    if (confirm('Энэ todo-г устгах уу?')) {
      onDeleteTodo(id);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="bg-gray-100 px-6 py-3">
        <h3 className="font-semibold text-gray-700">Todos жагсаалт (SELECT)</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-gray-700 font-semibold">ID</th>
              <th className="px-6 py-3 text-left text-gray-700 font-semibold">Гарчиг</th>
              <th className="px-6 py-3 text-left text-gray-700 font-semibold">Хэрэглэгч</th>
              <th className="px-6 py-3 text-left text-gray-700 font-semibold">Төлөв</th>
              {isAdmin && <th className="px-6 py-3 text-left text-gray-700 font-semibold">Үйлдэл</th>}
            </tr>
          </thead>
          <tbody>
            {todos.map(todo => {
              const user = users.find(u => u.id === todo.userId);
              return (
                <tr key={todo.id} className="border-t hover:bg-gray-50">
                  {editingTodo && editingTodo.id === todo.id && isAdmin ? (
                    <>
                      <td className="px-6 py-3">{todo.id}</td>
                      <td className="px-6 py-3">
                        <input
                          type="text"
                          value={editingTodo.title}
                          onChange={(e) => setEditingTodo({ ...editingTodo, title: e.target.value })}
                          className="px-2 py-1 border rounded w-full"
                        />
                      </td>
                      <td className="px-6 py-3">
                        <select
                          value={editingTodo.userId}
                          onChange={(e) => setEditingTodo({ ...editingTodo, userId: Number(e.target.value) })}
                          className="px-2 py-1 border rounded"
                        >
                          {users.map(u => (
                            <option key={u.id} value={u.id}>{u.name}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-6 py-3">
                        <input
                          type="checkbox"
                          checked={editingTodo.completed}
                          onChange={(e) => setEditingTodo({ ...editingTodo, completed: e.target.checked })}
                          className="w-5 h-5"
                        />
                      </td>
                      <td className="px-6 py-3">
                        <button
                          onClick={handleUpdate}
                          className="bg-black-600 text-white px-3 py-1 rounded mr-2 hover:bg-black-700 text-sm"
                        >
                          Хадгалах
                        </button>
                        <button
                          onClick={() => setEditingTodo(null)}
                          className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600 text-sm"
                        >
                          Болих
                        </button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="px-6 py-3">{todo.id}</td>
                      <td className="px-6 py-3">
                        <span className={todo.completed ? 'line-through text-gray-500' : ''}>
                          {todo.title}
                        </span>
                      </td>
                      <td className="px-6 py-3">{user?.name || 'Unknown'}</td>
                      <td className="px-6 py-3">
                        <input
                          type="checkbox"
                          checked={todo.completed}
                          onChange={() => onToggleTodo(todo.id)}
                          className="w-5 h-5 cursor-pointer"
                        />
                      </td>
                      {isAdmin && (
                        <td className="px-6 py-3">
                          <button
                            onClick={() => setEditingTodo(todo)}
                            className="text-black-600 hover:text-black-800 mr-3"
                            title="UPDATE"
                          >
                            <Edit2 size={18} />
                          </button>
                          <button
                            onClick={() => handleDelete(todo.id)}
                            className="text-red-600 hover:text-red-800"
                            title="DELETE"
                          >
                            <Trash2 size={18} />
                          </button>
                        </td>
                      )}
                    </>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}