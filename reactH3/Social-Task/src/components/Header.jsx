import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";

export default function Header() {
  const { isLoggedIn } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <header className="bg-gray-900 text-white p-4 flex justify-between items-center shadow">
      <div className="flex gap-4">
        <Link to="/" className="hover:text-gray-300 transition">Home</Link>
        {isLoggedIn && <Link to="/profile" className="hover:text-gray-300 transition">Profile</Link>}
      </div>

      {isLoggedIn && (
        <button
          onClick={handleLogout}
          className="bg-red-500 px-4 py-2 rounded-xl hover:bg-red-600 transition"
        >
          Logout
        </button>
      )}
    </header>
  );
}
