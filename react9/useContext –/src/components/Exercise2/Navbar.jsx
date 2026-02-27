import { useContext } from 'react'
import { UserContext } from '../../contexts/UserContext'

function Navbar() {
  const { user, logout, login } = useContext(UserContext)
  
  return (
    <nav className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6">
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold">👤 User Dashboard</h2>
          {user ? (
            <p className="text-sm mt-1">Hello, <strong>{user.name}</strong> ({user.email})</p>
          ) : (
            <p className="text-sm mt-1 text-gray-200">Not logged in</p>
          )}
        </div>
        <div className="flex gap-2">
          {user ? (
            <button
              onClick={logout}
              className="px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg font-medium transition-colors"
            >
              Logout
            </button>
          ) : (
            <button
              onClick={login}
              className="px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg font-medium transition-colors"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar