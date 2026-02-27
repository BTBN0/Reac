import Exercise1 from './components/Exercise1/Exercise1'
import Exercise2 from './components/Exercise2/Exercise2'
import Exercise3 from './components/Exercise3/Exercise3'
import Exercise4 from './components/Exercise4/Exercise4'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          ⚛️ useContext - Дасгал Ажил
        </h1>
        
        <div className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
          <h3 className="font-bold text-blue-900 mb-2">📚 Дасгалууд:</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>✅ Дасгал 1: Theme Switcher (light/dark toggle)</li>
            <li>✅ Дасгал 2: User Login мэдээлэл (login/logout)</li>
            <li>✅ Дасгал 3: Props Drilling солих (3 түвшин component)</li>
            <li>✅ Дасгал 4: Default Value ашиглах</li>
          </ul>
        </div>
        
        <Exercise1 />
        <Exercise2 />
        <Exercise3 />
        <Exercise4 />
        
        <div className="mt-8 p-6 bg-green-50 border-l-4 border-green-500 rounded">
          <h3 className="font-bold text-green-900 mb-2">🎯 Үр дүн:</h3>
          <ul className="text-sm text-green-800 space-y-2">
            <li>✅ <strong>Provider ба useContext</strong> ойлгосон</li>
            <li>✅ <strong>Props drilling</strong> асуудлыг шийдсэн</li>
            <li>✅ <strong>Default value</strong> хэрхэн ажилладгийг үзсэн</li>
            <li>✅ <strong>Multi-level component</strong>-т context хэрхэн дамжуулдгийг практикаар үзсэн</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default App