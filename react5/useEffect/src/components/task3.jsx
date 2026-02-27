import { useEffect, useState } from 'react';

function Task3() {
    const [windowSize, setWindowSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight
    });

    console.log('🔄 Component render болж байна');

    useEffect(() => {
        console.log('✅ useEffect ажиллаа - Event listener нэмж байна');

        // Window resize үед ажиллах function
        const handleResize = () => {
            console.log('📏 Window resize болж байна!');
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight
            });
        };

        // Event listener нэмэх
        window.addEventListener('resize', handleResize);
        console.log('🎯 addEventListener хийгдсэн');

        // 🧹 CLEANUP FUNCTION - Энэ нь маш чухал!
        return () => {
            console.log('🧹 Cleanup: Event listener арилгаж байна');
            window.removeEventListener('resize', handleResize);
            console.log('✅ removeEventListener хийгдсэн');
        };
    }, []); // Empty array - зөвхөн mount/unmount үед ажиллана

    return (
        <div style={styles.container}>
            <h2>🟢 Task 3: Window Resize Listener</h2>

            <div style={styles.card}>
                <div style={styles.sizeDisplay}>
                    <div style={styles.sizeItem}>
                        <span style={styles.icon}>↔️</span>
                        <div>
                            <div style={styles.label}>Өргөн</div>
                            <div style={styles.value}>{windowSize.width}px</div>
                        </div>
                    </div>

                    <div style={styles.divider}></div>

                    <div style={styles.sizeItem}>
                        <span style={styles.icon}>↕️</span>
                        <div>
                            <div style={styles.label}>Өндөр</div>
                            <div style={styles.value}>{windowSize.height}px</div>
                        </div>
                    </div>
                </div>

                <div style={styles.instruction}>
                    🎯 Browser цонхоо томруулж/жижигрүүлж үзээрэй!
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
        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        padding: '30px',
        borderRadius: '12px',
        marginBottom: '20px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    },
    sizeDisplay: {
        background: 'white',
        padding: '30px',
        borderRadius: '8px',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        marginBottom: '20px'
    },
    sizeItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '15px'
    },
    icon: {
        fontSize: '36px'
    },
    label: {
        fontSize: '14px',
        color: '#6b7280',
        marginBottom: '5px'
    },
    value: {
        fontSize: '32px',
        fontWeight: 'bold',
        color: '#10b981'
    },
    divider: {
        width: '2px',
        height: '60px',
        background: '#e5e7eb'
    },
    instruction: {
        color: 'white',
        textAlign: 'center',
        fontSize: '16px',
        fontWeight: 'bold'
    },
};

export default Task3;