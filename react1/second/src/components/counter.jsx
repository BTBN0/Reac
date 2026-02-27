import { useState } from 'react';
function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div className="bg-green-100 rounded-lg p-6 m-4 text-center">
            <h3 className="text-2xl font-bold text-green-800 mb-4">Тоолуур</h3>
            <p className="text-4xl font-bold text-green-600 mb-4">{count}</p>
            <button
                onClick={() => setCount(count + 1)}
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
            >
                +1 Нэмэх
            </button>
        </div>
    );
}
export default Counter;