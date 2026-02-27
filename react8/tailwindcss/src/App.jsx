import { useState } from 'react'
import Navbar from './components/Navbar'
import ProductGrid from './components/ProductGrid'
import Modal from './components/Modal'
import LoginForm from './components/LoginForm'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [showLoginForm, setShowLoginForm] = useState(false)

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        
        <Navbar 
          darkMode={darkMode} 
          toggleDarkMode={toggleDarkMode}
          onLoginClick={() => setShowLoginForm(true)}
        />

        <div className="max-w-7xl mx-auto px-4 py-8">
          
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Онцлох Бараанууд
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Манай хамгийн сайн борлуулалттай бараанууд
            </p>
          </div>

          <ProductGrid onProductClick={() => setShowModal(true)} />

          <div className="mt-8 flex justify-center gap-4">
            <button
              onClick={() => setShowModal(true)}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200"
            >
              Modal харах
            </button>
            <button
              onClick={() => setShowLoginForm(true)}
              className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors duration-200"
            >
              Нэвтрэх форм
            </button>
          </div>
        </div>

        {showModal && (
          <Modal onClose={() => setShowModal(false)} />
        )}

        {showLoginForm && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <LoginForm onClose={() => setShowLoginForm(false)} />
          </div>
        )}
      </div>
    </div>
  )
}

export default App