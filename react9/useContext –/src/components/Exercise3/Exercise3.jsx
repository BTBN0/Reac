import { ThemeProvider3 } from '../../contexts/ThemeContext3'
import Parent from './Parent'

function Exercise3() {
  return (
    <ThemeProvider3>
      <div className="border-2 border-green-500 rounded-lg p-6 mb-8">
        <h2 className="text-xl font-bold mb-4">🔗 Props Drilling → useContext</h2>
        <Parent />
      </div>
    </ThemeProvider3>
  )
}

export default Exercise3