import Child from './Child'

function Parent() {
  return (
    <div className="p-4 bg-gray-100 rounded-lg">
      <h3 className="font-bold mb-2">📦 Parent Component</h3>
      <p className="text-sm text-gray-600 mb-4">Props дамжуулахгүй байна</p>
      <Child />
    </div>
  )
}

export default Parent