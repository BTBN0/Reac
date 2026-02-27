// App.jsx
import React from "react";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux"
import { fetchTodos } from "./features/todo/todoSlice";
import TodoForm from "./components/TodoFrom";
import TodoList from "./components/TodoList";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);
  const mode = useSelector((state) => state.theme.mode);

  return (
    <div className={`min-h-screen flex flex- items-center justify-center gap-6
             ${mode === "dark" ? "bg-gray-900 text-white" : "bg-white text-black"}`}>
      <div className={`mx-auto max-w-lg rounded-2xl p-6 shadow ${mode === "dark" ? "bg-gray-800 text-white" : "bg-white text-black"
        }`}>
        <h1 className="text-2xl font-bold">Todo App (Axios + Redux)</h1>
        <p className="text-sm text-gray-500 mb-4">
          JSON Server ашиглаж байна
        </p>

        <TodoForm />
        <TodoList />
        <ThemeToggle />
      </div>
    </div>
  );
}

export default App