import React from 'react';
function Card({ title }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 m-4">
      <h2 className="text-xl font-semibold">{title}</h2>
    </div>
  );
}
export default Card;