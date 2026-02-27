import { useState } from 'react';
import { useTodo } from './hooks/useTodo';
import { TodoItem } from './components/TodoItem';

function App() {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    deleteTodo,
    toggleTodo,
    editTodo,
    clearCompleted,
    toggleAll,
    stats
  } = useTodo();

  const [inputValue, setInputValue] = useState('');

  const handleAddTodo = () => {
    addTodo(inputValue);
    setInputValue('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddTodo();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-100 to-pink-100 p-8">
      <div className="max-w-3xl mx-auto">

        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-2">📝 Todo App</h1>
          <p className="text-gray-600">Tailwind CSS v4 + Custom Hooks</p>
        </div>

        {/* Input */}
        <div className="mb-6">
          <div className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Шинэ даалгавар нэмэх..."
              className="flex-1 px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
            <button
              onClick={handleAddTodo}
              className="px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors"
            >
              Нэмэх
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg shadow text-center">
            <div className="text-3xl font-bold text-gray-800">{stats.total}</div>
            <div className="text-sm text-gray-600">Нийт</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow text-center">
            <div className="text-3xl font-bold text-orange-500">{stats.active}</div>
            <div className="text-sm text-gray-600">Идэвхтэй</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow text-center">
            <div className="text-3xl font-bold text-green-500">{stats.completed}</div>
            <div className="text-sm text-gray-600">Дууссан</div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setFilter('all')}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${filter === 'all' ? 'bg-blue-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
          >
            Бүгд
          </button>
          <button
            onClick={() => setFilter('active')}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${filter === 'active' ? 'bg-orange-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
          >
            Идэвхтэй
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${filter === 'completed' ? 'bg-green-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
          >
            Дууссан
          </button>
        </div>

        {/* Actions */}
        {stats.total > 0 && (
          <div className="flex gap-2 mb-6">
            <button
              onClick={toggleAll}
              className="flex-1 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors"
            >
              Бүгдийг сэлгэх
            </button>
            {stats.completed > 0 && (
              <button
                onClick={clearCompleted}
                className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                Дууссаныг устгах
              </button>
            )}
          </div>
        )}

        {/* Todo List */}
        <div className="space-y-3">
          {todos.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-lg shadow">
              <div className="text-6xl mb-4">📭</div>
              <p className="text-gray-500 text-lg">
                {filter === 'all' && 'Одоогоор даалгавар алга байна'}
                {filter === 'active' && 'Идэвхтэй даалгавар алга байна'}
                {filter === 'completed' && 'Дууссан даалгавар алга байна'}
              </p>
            </div>
          ) : (
            todos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))
          )}
        </div>

        {/* Footer */}
        <div className="mt-8 p-4 bg-white rounded-lg shadow text-sm text-gray-600 text-center">
          💾 localStorage-д автоматаар хадгалагдана | 🎨 Tailwind CSS v4
        </div>

      </div>
    </div>
  );
}
export default App;