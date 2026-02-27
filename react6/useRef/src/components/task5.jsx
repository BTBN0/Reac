import { useState, useRef, useEffect } from 'react';

function Task5() {
    const [count, setCount] = useState(0);
    const [text, setText] = useState('');
    const renderCountRef = useRef(0);

    // Render бүрт нэмэгдэнэ
    renderCountRef.current += 1;

    useEffect(() => {
        console.log(`🔄 Component ${renderCountRef.current} дахь удаа render боллоо`);
    });

    return (
        <div style={{ textAlign: 'center', padding: '20px' }}>
            <h2>🔢 Render тоолуур</h2>
            
            <div style={{ 
                backgroundColor: '#fef3c7', 
                padding: '20px', 
                borderRadius: '10px',
                margin: '20px auto',
                maxWidth: '400px'
            }}>
                <h3 style={{ fontSize: '32px', margin: '10px 0' }}>
                    Render тоо: {renderCountRef.current}
                </h3>
            </div>

            <div style={{ marginTop: '30px' }}>
                <div style={{ marginBottom: '20px' }}>
                    <h4>Count: {count}</h4>
                    <button
                        onClick={() => setCount(count + 1)}
                        style={{ padding: '10px 20px', fontSize: '16px', margin: '5px' }}
                    >
                        ➕ Нэмэх
                    </button>
                    <button
                        onClick={() => setCount(count - 1)}
                        style={{ padding: '10px 20px', fontSize: '16px', margin: '5px' }}
                    >
                        ➖ Хасах
                    </button>
                </div>

                <div>
                    <h4>Text: {text}</h4>
                    <input
                        type="text"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Бичээд үзээрэй..."
                        style={{ padding: '10px', fontSize: '16px', width: '300px' }}
                    />
                </div>
            </div>

            <p style={{ marginTop: '30px', color: '#666' }}>
                💡 Console-г нээгээд үзээрэй! State өөрчлөгдөх бүрт render тоо нэмэгдэнэ.
            </p>
        </div>
    );
}

export default Task5;