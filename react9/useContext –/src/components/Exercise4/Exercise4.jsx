import ComponentWithoutProvider from './ComponentWithoutProvider'

function Exercise4() {
  return (
    <div className="border-2 border-yellow-500 rounded-lg p-6 mb-8">
      <h2 className="text-xl font-bold mb-4">⚙️ Default Value</h2>
      <ComponentWithoutProvider />
    </div>
  )
}

export default Exercise4