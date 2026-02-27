import { useContext } from 'react'
import { ThemeContext3 } from '../../contexts/ThemeContext3'

function GrandChild() {
  const { theme, setTheme, colors } = useContext(ThemeContext3)
  
  return (
    <div className={`p-4 ${colors[theme]} text-white rounded-lg`}>
      <h5 className="font-bold mb-2">📦 GrandChild Component</h5>
      <p className="text-sm mb-4">useContext ашиглаж шууд theme авсан!</p>
      <div className="flex gap-2">
        {Object.keys(colors).map(color => (
          <button
            key={color}
            onClick={() => setTheme(color)}
            className={`px-3 py-1 rounded ${theme === color ? 'bg-white text-gray-900' : 'bg-black/20'} transition-colors`}
          >
            {color}
          </button>
        ))}
      </div>
    </div>
  )
}

export default GrandChild