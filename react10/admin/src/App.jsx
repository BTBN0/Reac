import { useState } from 'react';
import { User, CheckSquare } from 'lucide-react';
import { useLocalStorage } from './hooks/useLocalStorage';
import LoginForm from './components/Auth/LoginForm';
import Navbar from './components/Layout/Navbar';
import UserForm from './components/Users/UserForm';
import UserTable from './components/Users/UserTable';
import TodoForm from './components/Todos/TodoForm';
import TodoTable from './components/Todos/TodoTable';

const DEFAULT_USERS = [
  { id: 1, name: 'Админ', email: 'admin@email.com', role: 'admin', username: 'admin', password: 'admin123' },
  { id: 2, name: 'Болд', email: 'bold@email.com', role: 'user', username: 'bold', password: 'user123' },
  { id: 3, name: 'Сарна', email: 'sarna@email.com', role: 'user', username: 'sarna', password: 'user123' }
];

const DEFAULT_TODOS = [
  { id: 1, title: 'Гэрийн даалгавар хийх', completed: false, userId: 2 },
  { id: 2, title: 'Хурал дээр очих', completed: true, userId: 2 },
  { id: 3, title: 'Тайлан бичих', completed: false, userId: 3 }
];
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [currentTab, setCurrentTab] = useState('users');
  const [users, setUsers] = useLocalStorage('app-users', DEFAULT_USERS);
  const [todos, setTodos] = useLocalStorage('app-todos', DEFAULT_TODOS);

  const handleLogin = (user) => {
    setCurrentUser(user);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setCurrentTab('users');
  };

  // User CRUD
  const handleAddUser = (newUser) => {
    const user = { ...newUser, id: Date.now() };
    setUsers([...users, user]);
    alert('Хэрэглэгч амжилттай нэмэгдлээ!');
  };

  const handleUpdateUser = (updatedUser) => {
    setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
    alert('Хэрэглэгч амжилттай шинэчлэгдлээ!');
  };

  const handleDeleteUser = (id) => {
    setUsers(users.filter(u => u.id !== id));
    setTodos(todos.filter(t => t.userId !== id));
    alert('Хэрэглэгч амжилттай устгагдлаа!');
  };

  // Todo CRUD
  const handleAddTodo = (title) => {
    const todo = {
      id: Date.now(),
      title,
      completed: false,
      userId: currentUser.id
    };
    setTodos([...todos, todo]);
    alert('Todo амжилттай нэмэгдлээ!');
  };

  const handleUpdateTodo = (updatedTodo) => {
    setTodos(todos.map(t => t.id === updatedTodo.id ? updatedTodo : t));
    alert('Todo амжилттай шинэчлэгдлээ!');
  };

  const handleDeleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id));
    alert('Todo амжилттай устгагдлаа!');
  };

  const handleToggleTodo = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  if (!isLoggedIn) {
    return <LoginForm users={users} onLogin={handleLogin} />;
  }

  const isAdmin = currentUser.role === 'admin';

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar currentUser={currentUser} onLogout={handleLogout} />

      <div className="container mx-auto p-6">
        {!isAdmin && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <p className="text-yellow-800">
              <strong>Анхааруулга:</strong> Та хэрэглэгчийн эрхтэй байна. Зөвхөн харах болон нэмэх эрхтэй.
            </p>
          </div>
        )}

        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setCurrentTab('users')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition ${currentTab === 'users' ? 'bg-green-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
          >
            <User size={20} />
            Хэрэглэгчид
          </button>
          <button
            onClick={() => setCurrentTab('todos')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition ${currentTab === 'todos' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
          >
            <CheckSquare size={20} />
            Todos
          </button>
        </div>

        {currentTab === 'users' && (
          <div>
            <UserForm onAddUser={handleAddUser} />
            <UserTable
              users={users}
              currentUser={currentUser}
              onUpdateUser={handleUpdateUser}
              onDeleteUser={handleDeleteUser}
            />
          </div>
        )}

        {currentTab === 'todos' && (
          <div>
            <TodoForm onAddTodo={handleAddTodo} />
            <TodoTable
              todos={todos}
              users={users}
              currentUser={currentUser}
              onUpdateTodo={handleUpdateTodo}
              onDeleteTodo={handleDeleteTodo}
              onToggleTodo={handleToggleTodo}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;