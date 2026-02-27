import React from "react";
const UserCard = ({ name, age, hobby }) => {
  return (
    <div className="user-card" >
      <h3 style={{ color: '#1976D2', marginTop: 0 }}>👤 {name}</h3>
      <p><strong>Нас:</strong> {age}</p>
      <p><strong>Хобби:</strong> {hobby}</p>
    </div>
  );
};
export default UserCard;