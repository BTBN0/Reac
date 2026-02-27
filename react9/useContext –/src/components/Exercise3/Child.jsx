import GrandChild from './GrandChild'

function Child() {
  return (
    <div className="p-4 bg-white rounded-lg">
      <h4 className="font-bold mb-2">📦 Child Component</h4>
      <p className="text-sm text-gray-600 mb-4">Props дамжуулахгүй байна</p>
      <GrandChild />
    </div>
  )
}

export default Child