import { Routes, Route, Navigate } from "react-router-dom";
import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AddTask from "./pages/AddTask";
import TaskDetail from "./pages/TaskDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";

export default function App() {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // JSON Server-с хэрэглэгчдийг татах
  useEffect(() => {
    axios.get("http://localhost:3000/users")
      .then(res => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Хэрэглэгчдийг татахад алдаа:", err);
        setLoading(false);
      });
  }, []);

  // Шинэ хэрэглэгч нэмэх
  const handleAddUser = async (newUser) => {
    const response = await axios.post("http://localhost:3000/users", {
      ...newUser,
      id: Math.random().toString(36).substr(2, 9)
    });
    setUsers([...users, response.data]);
    return response.data;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Нэвтрээгүй бол Login эсвэл Register харуулах
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center p-4">
        <div className="flex flex-col items-center gap-6">
          <Routes>
            <Route
              path="/register"
              element={
                <Register
                  users={users}
                  onAddUser={handleAddUser}
                  setUser={setUser}
                />
              }
            />
            <Route
              path="*"
              element={<Login users={users} setUser={setUser} />}
            />
          </Routes>

          <div className="text-center">
            <Routes>
              <Route
                path="/register"
                element={
                  <p className="text-gray-600">
                    Бүртгэлтэй юу?{" "}
                    <a href="/" className="text-blue-600 font-semibold hover:underline">
                      Нэвтрэх
                    </a>
                  </p>
                }
              />
              <Route
                path="*"
                element={
                  <p className="text-gray-600">
                    Бүртгэл үүсгээгүй юу?{" "}
                    <a href="/register" className="text-green-600 font-semibold hover:underline">
                      Бүртгүүлэх
                    </a>
                  </p>
                }
              />
            </Routes>
          </div>
        </div>
      </div>
    );
  }

  // Нэвтэрсэн бол Task Manager харуулах
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} setUser={setUser} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddTask />} />
        <Route path="/task/:id" element={<TaskDetail />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}