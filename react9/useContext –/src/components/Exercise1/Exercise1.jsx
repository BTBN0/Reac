import { useContext } from 'react'
import { ThemeProvider, ThemeContext } from '../../contexts/ThemeContext'
import Header from './Header'

function Exercise1() {
  return (
    <ThemeProvider>
      <div className="border-2 border-blue-500 rounded-lg overflow-hidden mb-8">
        <Header />
        <ThemeContext.Consumer>
          {({ theme }) => (
            <div className={`p-6 ${theme === 'light' ? 'bg-gray-50' : 'bg-gray-800 text-white'}`}>
              <p className="text-center">
                Одоогийн theme: <strong className="text-blue-500">{theme}</strong>
              </p>
            </div>
          )}
        </ThemeContext.Consumer>
      </div>
    </ThemeProvider>
  )
}

export default Exercise1 