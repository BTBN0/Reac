import { LogOut, Shield } from 'lucide-react';

function Navbar({ currentUser, onLogout }) {
    const isAdmin = currentUser.role === 'admin';

    return (
        <nav className="bg-blue-600 text-white p-4 shadow-lg">
            <div className="container mx-auto flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <Shield size={28} />
                    <div>
                        <h1 className="text-2xl font-bold">Удирдлагын Систем</h1>
                        <p className="text-sm text-black-200">
                            {currentUser.name} ({isAdmin ? 'Админ' : 'Хэрэглэгч'})
                        </p>
                    </div>
                </div>
                <button
                    onClick={onLogout}
                    className="flex items-center gap-2 bg-red-700 px-4 py-2 rounded-lg hover:bg-red-800 transition"
                >
                    <LogOut size={18} />
                    Гарах
                </button>
            </div>
        </nav>
    );
}
export default Navbar;