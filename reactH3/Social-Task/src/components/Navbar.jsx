import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";

export default function Navbar() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { isLoggedIn, user } = useSelector((state) => state.auth);

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };

    return (
        <div className="w-full bg-gray-900 text-white shadow">
            <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="font-bold text-lg">
                    SocialTask
                </Link>

                {/* Links */}
                <div className="flex items-center gap-3">
                    <Link
                        to="/"
                        className="px-3 py-2 rounded-xl hover:bg-gray-800 transition"
                    >
                        Home
                    </Link>

                    {isLoggedIn ? (
                        <>
                            <Link
                                to="/profile"
                                className="px-3 py-2 rounded-xl hover:bg-gray-800 transition"
                            >
                                Profile
                            </Link>

                            <span className="text-sm text-gray-300 hidden sm:block">
                                {user?.email}
                            </span>

                            <button
                                onClick={handleLogout}
                                className="px-3 py-2 rounded-xl bg-red-500 hover:bg-red-600 transition"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <Link
                            to="/login"
                            className="px-3 py-2 rounded-xl bg-white text-black hover:bg-gray-200 transition"
                        >
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}
