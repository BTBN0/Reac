import { createContext, useState } from 'react'

export const ThemeContext3 = createContext()

export function ThemeProvider3({ children }) {
  const [theme, setTheme] = useState('blue')
  
  const colors = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    red: 'bg-red-500',
    purple: 'bg-purple-500'
  }
  
  return (
    <ThemeContext3.Provider value={{ theme, setTheme, colors }}>
      {children}
    </ThemeContext3.Provider>
  )
}