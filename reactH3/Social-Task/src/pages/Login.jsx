import { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const emailRef = useRef(null);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email.trim()) return setError("Email хоосон байж болохгүй!");

    const userData = { id: Date.now(), name: email.split("@")[0], email };
    dispatch(login(userData));
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 p-6">
      <form
        onSubmit={handleLogin}
        className="bg-gray-900 p-6 rounded-2xl shadow w-full max-w-md space-y-4"
      >
        <h1 className="text-2xl font-bold">Login</h1>
        <input
          ref={emailRef} autoFocus type="email" placeholder="Email"
          value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }}
          className="w-full p-3 rounded-xl bg-gray-800 border border-gray-700 outline-none focus:border-white"
        />
        {error && <p className="text-red-400">{error}</p>}
        <button className="w-full py-3 bg-white text-black rounded-xl hover:bg-gray-200 transition">Login</button>
      </form>
    </div>
  );
}
