import { useEffect, useState } from 'react';

function Task1() {
    const [count, setCount] = useState(0);


    console.log('🔄 Component render хийгдэж байна, count:', count);

    useEffect(() => {
        console.log('✅ useEffect ажиллаа - Component mount болсон!');
        console.log('🎯 Энэ нь зөвхөн 1 удаа ажиллана');

        return () => {
            console.log('🧹 Cleanup - Component unmount болж байна');
        };
    }, []);

    return (
        <div style={styles.container}>
            <h2>🟢 Task 1: Mount үед Effect</h2>
            <div style={styles.card}>
                <p>Count: <strong style={styles.count}>{count}</strong></p>
                <button onClick={() => setCount(count + 1)} style={styles.button}>
                    ➕ Нэмэх
                </button>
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
        background: '#f0f0f0',
        padding: '20px',
        borderRadius: '8px',
        marginBottom: '20px'
    },
    count: {
        fontSize: '24px',
        color: '#000000'
    },
    button: {
        background: '#000000',
        color: 'white',
        border: 'none',
        padding: '10px 20px',
        borderRadius: '5px',
        cursor: 'pointer',
        fontSize: '16px'
    }
};

export default Task1;