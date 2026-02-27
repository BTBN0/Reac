import { useState, useRef, useEffect } from 'react';

function Task3() {
    const [value, setValue] = useState('');
    const prevValueRef = useRef('');

    useEffect(() => {
        // Render болсны дараа өмнөх утгыг шинэчлэх
        prevValueRef.current = value;
    }, [value]);

    return (
        <div style={{ textAlign: 'center', padding: '20px' }}>
            <h2>📝 Өмнөх утгыг санах</h2>
            <div style={{ marginTop: '20px' }}>
                <input
                    type="text"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder="Бичнэ үү..."
                    style={{ padding: '10px', fontSize: '16px', width: '300px' }}
                />
            </div>
            <div style={{ marginTop: '20px', fontSize: '18px' }}>
                <p><strong>Одоогийн утга:</strong> {value}</p>
                <p><strong>Өмнөх утга:</strong> {prevValueRef.current}</p>
            </div>
        </div>
    );
}

export default Task3;