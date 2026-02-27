function LoginForm({ onClose }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg max-w-md w-full p-8">
      
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white text-center">
        Нэвтрэх
      </h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            И-мэйл
          </label>
          <input
            type="email"
            placeholder="example@email.com"
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg 
                     bg-white dark:bg-gray-700 text-gray-900 dark:text-white
                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                     transition-all duration-200"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Нууц үг
          </label>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg 
                     bg-white dark:bg-gray-700 text-gray-900 dark:text-white
                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                     transition-all duration-200"
          />
        </div>
        
        <button
          onClick={onClose}
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 active:scale-95 
                   text-white font-semibold rounded-lg 
                   transition-all duration-200 transform"
        >
          Нэвтрэх
        </button>
        
        <button
          onClick={onClose}
          className="w-full py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 
                   text-gray-800 dark:text-gray-200 font-semibold rounded-lg 
                   transition-colors duration-200"
        >
          Буцах
        </button>
      </div>
      
      <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
        Бүртгэл байхгүй юу?{' '}
        <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline">
          Бүртгүүлэх
        </a>
      </p>
    </div>
  )
}

export default LoginForm