import { useState } from 'react';
import { Edit2, Trash2 } from 'lucide-react';

function UserTable({ users, currentUser, onUpdateUser, onDeleteUser }) {
    const [editingUser, setEditingUser] = useState(null);
    const isAdmin = currentUser.role === 'admin';

    const handleUpdate = () => {
        if (!isAdmin) {
            alert('Танд засах эрх байхгүй!');
            return;
        }
        onUpdateUser(editingUser);
        setEditingUser(null);
    };

    const handleDelete = (id) => {
        if (!isAdmin) {
            alert('Танд устгах эрх байхгүй!');
            return;
        }
        if (id === currentUser.id) {
            alert('Өөрийгөө устгах боломжгүй!');
            return;
        }
        if (confirm('Энэ хэрэглэгчийг устгах уу?')) {
            onDeleteUser(id);
        }
    };

    return (
        <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="bg-gray-100 px-6 py-3">
                <h3 className="font-semibold text-gray-700">Хэрэглэгчдийн жагсаалт (SELECT)</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-gray-700 font-semibold">ID</th>
                            <th className="px-6 py-3 text-left text-gray-700 font-semibold">Нэр</th>
                            <th className="px-6 py-3 text-left text-gray-700 font-semibold">Имэйл</th>
                            <th className="px-6 py-3 text-left text-gray-700 font-semibold">Username</th>
                            <th className="px-6 py-3 text-left text-gray-700 font-semibold">Эрх</th>
                            {isAdmin && <th className="px-6 py-3 text-left text-gray-700 font-semibold">Үйлдэл</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id} className="border-t hover:bg-gray-50">
                                {editingUser && editingUser.id === user.id && isAdmin ? (
                                    <>
                                        <td className="px-6 py-3">{user.id}</td>
                                        <td className="px-6 py-3">
                                            <input
                                                type="text"
                                                value={editingUser.name}
                                                onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
                                                className="px-2 py-1 border rounded w-full"
                                            />
                                        </td>
                                        <td className="px-6 py-3">
                                            <input
                                                type="email"
                                                value={editingUser.email}
                                                onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                                                className="px-2 py-1 border rounded w-full"
                                            />
                                        </td>
                                        <td className="px-6 py-3">
                                            <input
                                                type="text"
                                                value={editingUser.username}
                                                onChange={(e) => setEditingUser({ ...editingUser, username: e.target.value })}
                                                className="px-2 py-1 border rounded w-full"
                                            />
                                        </td>
                                        <td className="px-6 py-3">
                                            <select
                                                value={editingUser.role}
                                                onChange={(e) => setEditingUser({ ...editingUser, role: e.target.value })}
                                                className="px-2 py-1 border rounded"
                                            >
                                                <option value="user">User</option>
                                                <option value="admin">Admin</option>
                                            </select>
                                        </td>
                                        <td className="px-6 py-3">
                                            <button
                                                onClick={handleUpdate}
                                                className="bg-black-600 text-white px-3 py-1 rounded mr-2 hover:bg-black-700 text-sm"
                                            >
                                                Хадгалах
                                            </button>
                                            <button
                                                onClick={() => setEditingUser(null)}
                                                className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600 text-sm"
                                            >
                                                Болих
                                            </button>
                                        </td>
                                    </>
                                ) : (
                                    <>
                                        <td className="px-6 py-3">{user.id}</td>
                                        <td className="px-6 py-3">{user.name}</td>
                                        <td className="px-6 py-3">{user.email}</td>
                                        <td className="px-6 py-3">{user.username}</td>
                                        <td className="px-6 py-3">
                                            <span className={`px-2 py-1 rounded text-sm font-medium ${user.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-black-100 text-black-800'
                                                }`}>
                                                {user.role === 'admin' ? 'Админ' : 'Хэрэглэгч'}
                                            </span>
                                        </td>
                                        {isAdmin && (
                                            <td className="px-6 py-3">
                                                <button
                                                    onClick={() => setEditingUser(user)}
                                                    className="text-black-600 hover:text-black-800 mr-3"
                                                    title="UPDATE"
                                                >
                                                    <Edit2 size={18} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(user.id)}
                                                    className="text-red-600 hover:text-red-800"
                                                    title="DELETE"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </td>
                                        )}
                                    </>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
export default UserTable;