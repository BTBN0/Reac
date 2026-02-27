import { useContext } from 'react'
import { ThemeContext } from '../../contexts/ThemeContext'

function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext)
  
  return (
    <header className={`p-6 ${theme === 'light' ? 'bg-white text-gray-900' : 'bg-gray-900 text-white'} transition-colors duration-300`}>
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">🎨 Theme Switcher</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm">Theme: <strong>{theme}</strong></span>
          <button
            onClick={toggleTheme}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              theme === 'light' 
                ? 'bg-gray-900 text-white hover:bg-gray-700' 
                : 'bg-white text-gray-900 hover:bg-gray-200'
            }`}
          >
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header