import React, { useState } from 'react';
function ToggleText() {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div className="bg-yellow-100 rounded-lg p-6 m-4 text-center">
      <h3 className="text-2xl font-bold text-yellow-800 mb-4">Текст харуулах/нуух</h3>
      {isVisible && (
        <p className="text-lg text-gray-700 mb-4">
          Энэ текстийг харуулах эсвэл нуух боломжтой!
        </p>
      )}
      <button
        onClick={() => setIsVisible(!isVisible)}
        className="bg-yellow-600 text-white px-6 py-2 rounded-lg hover:bg-yellow-700 transition"
      >
        {isVisible ? 'Нуух' : 'Харуулах'}
      </button>
    </div>
  );
}
export default ToggleText;