import { useSelector } from "react-redux";

export default function Profile() {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center p-6">
      <div className="bg-gray-900 p-6 rounded-2xl shadow w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold">Profile</h1>
        <p className="text-gray-300">User name: {user?.name}</p>
        <p className="text-gray-400">Email: {user?.email}</p>
      </div>
    </div>
  );
}
