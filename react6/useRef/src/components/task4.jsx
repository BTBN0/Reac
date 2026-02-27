import { useRef, useState } from 'react';

function Task4() {
    const [message, setMessage] = useState('');
    const isSubmittingRef = useRef(false);

    const handleSubmit = async () => {
        // Хэрэв аль хэдийн submit хийгдэж байвал буцаах
        if (isSubmittingRef.current) {
            console.log('⚠️ Аль хэдийн submit хийгдэж байна!');
            return;
        }

        // Flag-г идэвхжүүлэх
        isSubmittingRef.current = true;
        setMessage('⏳ Илгээж байна...');

        try {
            // API дуудлагыг симуляци хийх (3 секунд)
            await new Promise(resolve => setTimeout(resolve, 3000));
            setMessage('✅ Амжилттай илгээгдлээ!');
        } catch (error) {
            setMessage('❌ Алдаа гарлаа!');
        } finally {
            // Flag-г унтраах
            isSubmittingRef.current = false;
        }
    };

    return (
        <div style={{ textAlign: 'center', padding: '20px' }}>
            <h2>🚫 Давхар Submit хаах</h2>
            <div style={{ marginTop: '20px' }}>
                <button
                    onClick={handleSubmit}
                    disabled={isSubmittingRef.current}
                    style={{
                        padding: '15px 30px',
                        fontSize: '18px',
                        cursor: isSubmittingRef.current ? 'not-allowed' : 'pointer',
                        backgroundColor: isSubmittingRef.current ? '#ccc' : '#3b82f6',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px'
                    }}
                >
                    Илгээх
                </button>
            </div>
            {message && (
                <div style={{ marginTop: '20px', fontSize: '18px', fontWeight: 'bold' }}>
                    {message}
                </div>
            )}
            <p style={{ marginTop: '20px', color: '#666' }}>
                💡 Товчийг олон удаа дараад үзээрэй - давхар submit хийхээс сэргийлнэ
            </p>
        </div>
    );
}

export default Task4;