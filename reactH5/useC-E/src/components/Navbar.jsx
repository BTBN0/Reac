import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import ThemeButton from "./ThemeButton";

export default function Navbar() {
  const { userName, isLoggedIn, login, logout } = useContext(UserContext);

  const handleLogin = () => {
    const name = prompt("Enter your name:");
    if (name) login(name);
  };

  return (
    <nav className="w-full px-6 py-4 flex justify-between items-center border-b border-gray-300 dark:border-gray-700">
      <h1 className="text-xl font-bold">User Theme App</h1>

      <div className="flex items-center gap-4">
        <p className="font-medium">
          {isLoggedIn ? `👤 ${userName}` : "Not logged in"}
        </p>

        {isLoggedIn ? (
          <button
            onClick={logout}
            className="px-4 py-2 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 transition"
          >
            Logout
          </button>
        ) : (
          <button
            onClick={handleLogin}
            className="px-4 py-2 rounded-xl bg-green-500 text-white font-semibold hover:bg-green-600 transition"
          >
            Login
          </button>
        )}

        <ThemeButton />
      </div>
    </nav>
  );
}
