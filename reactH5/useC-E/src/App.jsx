import { useContext } from "react";
import Navbar from "./components/Navbar";
import Profile from "./components/Profile";
import { UserContext } from "./context/UserContext";
import { ThemeContext } from "./context/ThemeContext";

export default function App() {
  const { isLoggedIn } = useContext(UserContext);
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen transition ${theme === "dark" ? "bg-gray-950 text-white" : "bg-gray-100 text-black"
        }`}
    >
      <Navbar />

      {/* ✅ Conditional Rendering */}
      {isLoggedIn ? (
        <Profile />
      ) : (
        <p className="text-center mt-10 text-lg font-medium">
          Please login to see your Profile 🔒
        </p>
      )}
    </div>
  );
}
