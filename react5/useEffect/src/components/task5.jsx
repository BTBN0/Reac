import { useState } from 'react';
import ChildComponent from './ChildComponent';

function Task5() {
    const [showChild, setShowChild] = useState(false);
    const [mountCount, setMountCount] = useState(0);

    const handleToggle = () => {
        if (!showChild) {
            console.log('');
            console.log('🟢 PARENT: "Харуулах" button дарагдсан');
            console.log('🎬 PARENT: Child component mount болох гэж байна...');
            setMountCount(prev => prev + 1);
        } else {
            console.log('');
            console.log('🔴 PARENT: "Нуух" button дарагдсан');
            console.log('👋 PARENT: Child component unmount болох гэж байна...');
        }
        setShowChild(!showChild);
    };

    return (
        <div style={styles.container}>
            <h2>🟡 Task 5: Conditional Render + Unmount</h2>

            <div style={styles.parentCard}>
                <h3>👨 Parent Component</h3>

                <div style={styles.info}>
                    <div style={styles.infoItem}>
                        <span>📊 Child mount болсон тоо:</span>
                        <strong>{mountCount}</strong>
                    </div>
                    <div style={styles.infoItem}>
                        <span>🎭 Одоогийн төлөв:</span>
                        <strong>{showChild ? 'Харагдаж байна' : 'Нуугдсан'}</strong>
                    </div>
                </div>

                <button
                    onClick={handleToggle}
                    style={{
                        ...styles.button,
                        ...(showChild ? styles.buttonHide : styles.buttonShow)
                    }}
                >
                    {showChild ? '❌ Нуух' : '✅ Харуулах'}
                </button>
            </div>

            {/* Conditional Rendering */}
            {showChild && <ChildComponent />}
        </div>
    );
}

const styles = {
    container: {
        padding: '20px',
        fontFamily: 'Arial, sans-serif',
        maxWidth: '700px',
        margin: '0 auto'
    },
    parentCard: {
        background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
        padding: '30px',
        borderRadius: '12px',
        marginBottom: '20px',
        color: 'white',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    },
};

export default Task5;