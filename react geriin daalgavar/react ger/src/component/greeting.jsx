import React from 'react';

const Greeting = ({ name }) => {
    return (
        <div className="greeting">
            <h3>Hello, {name}!</h3>
        </div>
    );
};


export default Greeting;