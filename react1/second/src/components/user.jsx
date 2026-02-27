import React from 'react';
function User({ name, age }) {
    return (
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg p-6 m-4">
            <h3 className="text-2xl font-bold">Нэр: {name}</h3>
            <p className="text-lg mt-2">Нас: {age}</p>
        </div>
    );
}
export default User;