import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar({ user, setUser }) {
    const handleLogout = () => {
        setUser(null);
    };

    return (
        <header className="border-b bg-white">
            <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
                <div className="flex items-center gap-3">
                    <Link to="/" className="text-lg font-bold">
                        student task manager
                    </Link>
                    {user && (
                        <span className="text-sm text-gray-600">
                            👋 {user.name}
                        </span>
                    )}
                </div>

                <nav className="flex gap-3">
                    <NavLink to="/" className={({ isActive }) =>
                        `rounded-lg px-3 py-2 text-sm font-medium transition
                        ${isActive
                            ? "bg-black text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`
                    }>
                        Home
                    </NavLink>
                    <NavLink to="/add" className={({ isActive }) =>
                        `rounded-lg px-3 py-2 text-sm font-medium transition
                        ${isActive
                            ? "bg-black text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`
                    }>
                        Add Task
                    </NavLink>
                    <button
                        onClick={handleLogout}
                        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition font-medium text-sm"
                    >
                        Гарах
                    </button>
                </nav>
            </div>
        </header>
    );
}