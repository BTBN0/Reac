import React, { useState } from 'react';
function CounterWithDecrease() {
  const [count, setCount] = useState(0);

  return (
    <div className="bg-blue-100 rounded-lg p-6 m-4 text-center">
      <h3 className="text-2xl font-bold text-blue-800 mb-4">Нэмэх ба Хасах</h3>
      <p className="text-4xl font-bold text-blue-600 mb-4">{count}</p>
      <div className="flex gap-4 justify-center">
        <button
          onClick={() => setCount(count + 1)}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          +1
        </button>
        <button
          onClick={() => setCount(count - 1)}
          className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition"
        >
          -1
        </button>
      </div>
    </div>
  );
}
export default CounterWithDecrease;