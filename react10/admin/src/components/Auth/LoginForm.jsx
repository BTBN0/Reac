import { useState } from 'react';
import { Shield } from 'lucide-react';

function LoginForm({ users, onLogin }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const user = users.find(u => u.username === username && u.password === password);

        if (user) {
            onLogin(user);
            setUsername('');
            setPassword('');
        } else {
            alert('Буруу нэвтрэх нэр эсвэл нууц үг!');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-black-50 to-black-100 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
                <div className="flex items-center justify-center mb-6">
                    <Shield className="text-black-600 mr-2" size={40} />
                    <h1 className="text-3xl font-bold text-black-600">Нэвтрэх</h1>
                </div>
                <div>
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2">Нэвтрэх нэр</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSubmit(e)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black-500"
                            placeholder="Нэвтрэх нэр"
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 mb-2">Нууц үг</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSubmit(e)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black-500"
                            placeholder="Нууц үг"
                        />
                    </div>
                    <button
                        onClick={handleSubmit}
                        className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
                    >
                        Нэвтрэх
                    </button>
                </div>
                <div className="mt-6 p-4 bg-gray-50 rounded-lg text-sm">
                    <p className="font-semibold text-gray-700 mb-2">Demo бүртгэлүүд:</p>
                    <p className="text-gray-600"><strong>Admin:</strong> admin / admin123</p>
                    <p className="text-gray-600"><strong>User:</strong> bold / user123</p>
                </div>
            </div>
        </div>
    );
}
export default LoginForm;