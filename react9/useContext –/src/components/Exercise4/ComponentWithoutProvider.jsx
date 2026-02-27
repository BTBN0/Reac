import { useContext } from 'react'
import { DefaultThemeContext } from '../../contexts/DefaultThemeContext'

function ComponentWithoutProvider() {
  const theme = useContext(DefaultThemeContext)
  
  return (
    <div className={`p-6 rounded-lg ${theme === 'light' ? 'bg-yellow-100' : 'bg-gray-800 text-white'}`}>
      <h3 className="font-bold mb-2">⚠️ Provider байхгүй</h3>
      <p>Default theme value ашиглаж байна: <strong className="text-blue-600">{theme}</strong></p>
      <p className="text-sm mt-2 text-gray-600">createContext("light") дээрх default value-г ашигласан</p>
    </div>
  )
}

export default ComponentWithoutProvider