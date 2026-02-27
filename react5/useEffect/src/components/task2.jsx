import { useEffect, useState } from 'react';

function Task2() {
    const [count, setCount] = useState(0);

    console.log('🔄 Render: count =', count);

    // count өөрчлөгдөх бүрд энэ effect ажиллана
    useEffect(() => {
        console.log('✅ useEffect ажиллаа! Count өөрчлөгдсөн:', count);

        // Browser tab-ийн title өөрчлөх
        document.title = `Count: ${count}`;

        // Cleanup (сайн практик)
        return () => {
            console.log('🧹 Cleanup хийгдэж байна');
            document.title = 'React App'; // Буцааж тохируулах
        };
    }, [count]); // 👈 count dependency-д байгаа!

    return (
        <div style={styles.container}>
            <h2>🟢 Task 2: Document Title өөрчлөх</h2>

            <div style={styles.card}>
                <div style={styles.display}>
                    <span style={styles.label}>Одоогийн тоо:</span>
                    <span style={styles.count}>{count}</span>
                </div>

                <div style={styles.buttons}>
                    <button
                        onClick={() => setCount(count + 1)}
                        style={{ ...styles.button, ...styles.buttonBlue }}
                    >
                        ➕ Нэмэх
                    </button>

                    <button
                        onClick={() => setCount(count - 1)}
                        style={{ ...styles.button, ...styles.buttonRed }}
                    >
                        ➖ Хасах
                    </button>

                    <button
                        onClick={() => setCount(0)}
                        style={{ ...styles.button, ...styles.buttonGray }}
                    >
                        🔄 Reset
                    </button>
                </div>
            </div>
        </div>
    );
}

const styles = {
    container: {
        padding: '20px',
        fontFamily: 'Arial, sans-serif',
        maxWidth: '600px',
        margin: '0 auto'
    },
    card: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '30px',
        borderRadius: '12px',
        marginBottom: '20px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    },
    display: {
        background: 'white',
        padding: '20px',
        borderRadius: '8px',
        marginBottom: '20px',
        textAlign: 'center'
    },
    label: {
        fontSize: '18px',
        color: '#666',
        marginRight: '10px'
    },
    count: {
        fontSize: '48px',
        fontWeight: 'bold',
        color: '#667eea'
    },
    buttons: {
        display: 'flex',
        gap: '10px',
        justifyContent: 'center',
        flexWrap: 'wrap'
    },
    button: {
        border: 'none',
        padding: '12px 24px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '16px',
        fontWeight: 'bold',
        color: 'white',
        transition: 'transform 0.1s',
        minWidth: '100px'
    },
    buttonBlue: {
        background: '#2563eb'
    },
    buttonRed: {
        background: '#dc2626'
    },
    buttonGray: {
        background: '#6b7280'
    }
};

export default Task2;