import { createContext, useState } from 'react'

export const UserContext = createContext(null)

export function UserProvider({ children }) {
  const [user, setUser] = useState({ name: 'Байсаа', email: 'baysaa@gmail.com' })
  
  const logout = () => setUser(null)
  const login = () => setUser({ name: 'Байсаа', email: 'baysaa@gmail.com' })
  
  return (
    <UserContext.Provider value={{ user, logout, login }}>
      {children}
    </UserContext.Provider>
  )
}