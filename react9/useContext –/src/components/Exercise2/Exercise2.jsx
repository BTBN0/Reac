import { useContext } from 'react'
import { UserProvider, UserContext } from '../../contexts/UserContext'
import Navbar from './Navbar'

function Exercise2() {
  return (
    <UserProvider>
      <div className="border-2 border-purple-500 rounded-lg overflow-hidden mb-8">
        <Navbar />
        <UserContext.Consumer>
          {({ user }) => (
            <div className="p-6 bg-gray-50">
              <p className="text-center text-gray-700">
                {user ? (
                  <>User logged in: <strong className="text-purple-600">{user.name}</strong></>
                ) : (
                  <span className="text-red-600">No user logged in</span>
                )}
              </p>
            </div>
          )}
        </UserContext.Consumer>
      </div>
    </UserProvider>
  )
}

export default Exercise2