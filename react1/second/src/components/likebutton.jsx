import React, { useState } from 'react';
function LikeButton({ initialLikes }) {
  const [likes, setLikes] = useState(initialLikes);

  return (
    <div className="bg-pink-100 rounded-lg p-6 m-4 text-center">
      <h3 className="text-2xl font-bold text-pink-800 mb-4">Лайк товч</h3>
      <p className="text-3xl font-bold text-pink-600 mb-4">❤️ {likes}</p>
      <button
        onClick={() => setLikes(likes + 1)}
        className="bg-pink-600 text-white px-6 py-2 rounded-lg hover:bg-pink-700 transition"
      >
        Лайк
      </button>
    </div>
  );
}
export default LikeButton;  