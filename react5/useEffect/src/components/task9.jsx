import { useEffect, useState } from 'react';

function Task9() {
    const [isOnline, setIsOnline] = useState(navigator.onLine);
    const [history, setHistory] = useState([]);

    console.log('🔄 Component render');
    console.log('🌐 Network status:', isOnline ? 'Online' : 'Offline');

    useEffect(() => {
        console.log('');
        console.log('═══════════════════════════════════');
        console.log('✅ useEffect ажиллаа - Event listeners нэмж байна');
        console.log('🌐 Одоогийн төлөв:', navigator.onLine ? 'Online' : 'Offline');

        // Online болохыг сонсох
        const handleOnline = () => {
            console.log('🟢 ONLINE event fired!');
            console.log('✅ Internet холболт сэргэлээ');
            setIsOnline(true);

            const timestamp = new Date().toLocaleTimeString('mn-MN');
            setHistory(prev => [...prev, {
                status: 'online',
                time: timestamp,
                message: 'Internet холболт сэргэлээ'
            }]);
        };

        // Offline болохыг сонсох
        const handleOffline = () => {
            console.log('🔴 OFFLINE event fired!');
            console.log('❌ Internet холболт тасарлаа');
            setIsOnline(false);

            const timestamp = new Date().toLocaleTimeString('mn-MN');
            setHistory(prev => [...prev, {
                status: 'offline',
                time: timestamp,
                message: 'Internet холболт тасарлаа'
            }]);
        };

        // Event listeners нэмэх
        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);
        console.log('🎯 Event listeners нэмэгдсэн');
        console.log('═══════════════════════════════════');

        // 🧹 CLEANUP
        return () => {
            console.log('');
            console.log('🧹 Cleanup: Event listeners арилгаж байна');
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
            console.log('✅ Event listeners арилгагдсан');
        };
    }, []); // Empty dependency - зөвхөн mount/unmount үед

    const clearHistory = () => {
        console.log('🧹 History цэвэрлэж байна');
        setHistory([]);
    };

    const simulateOffline = () => {
        console.log('🧪 ТЕСТ: Offline simulation');
        console.log('💡 Бодит тестийн тулд DevTools → Network → Offline сонго');
    };

    return (
        <div style={styles.container}>
            <h2>🔴 Task 9: Online / Offline Detector</h2>

            <div style={{
                ...styles.statusCard,
                background: isOnline
                    ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                    : 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
            }}>
                <div style={styles.statusIcon}>
                    {isOnline ? '🟢' : '🔴'}
                </div>
                <div style={styles.statusInfo}>
                    <h3 style={styles.statusTitle}>
                        {isOnline ? 'Online' : 'Offline'}
                    </h3>
                    <p style={styles.statusMessage}>
                        {isOnline
                            ? '✅ Internet холболт байгаа'
                            : '❌ Internet холболт тасарсан'}
                    </p>
                </div>
                <div style={styles.statusIndicator}>
                    <div style={{
                        ...styles.pulse,
                        ...(isOnline ? styles.pulseOnline : styles.pulseOffline)
                    }}></div>
                </div>
            </div>

            <div style={styles.testCard}>
                <h3>🧪 Тест хийх заавар</h3>
                <ol style={styles.instructions}>
                    <li>
                        <strong>Chrome DevTools нээх:</strong> F12 эсвөл Ctrl+Shift+I (Mac: Cmd+Option+I)
                    </li>
                    <li>
                        <strong>Network tab-д орох</strong>
                    </li>
                    <li>
                        <strong>"No throttling" сонголтыг дарж "Offline" сонго</strong>
                    </li>
                    <li>
                        <strong>Status-ын өөрчлөлтийг харах</strong>
                    </li>
                    <li>
                        <strong>"Offline"-ийг буцааж "Online" болго</strong>
                    </li>
                </ol>
                <button onClick={simulateOffline} style={styles.testButton}>
                    💡 Тест хийх заавар
                </button>
            </div>

            <div style={styles.historyCard}>
                <div style={styles.historyHeader}>
                    <h3 style={styles.historyTitle}>📊 Түүх</h3>
                    {history.length > 0 && (
                        <button onClick={clearHistory} style={styles.clearButton}>
                            🗑️ Цэвэрлэх
                        </button>
                    )}
                </div>

                {history.length === 0 ? (
                    <div style={styles.emptyHistory}>
                        <div style={styles.emptyIcon}>📭</div>
                        <p>Өөрчлөлт хараахан байхгүй</p>
                        <p style={styles.emptyHint}>
                            DevTools-р network-ийн төлөвийг өөрчилж үзээрэй
                        </p>
                    </div>
                ) : (
                    <div style={styles.historyList}>
                        {[...history].reverse().map((item, index) => (
                            <div
                                key={index}
                                style={{
                                    ...styles.historyItem,
                                    borderLeft: item.status === 'online'
                                        ? '4px solid #10b981'
                                        : '4px solid #ef4444'
                                }}
                            >
                                <div style={styles.historyIcon}>
                                    {item.status === 'online' ? '🟢' : '🔴'}
                                </div>
                                <div style={styles.historyContent}>
                                    <div style={styles.historyMessage}>{item.message}</div>
                                    <div style={styles.historyTime}>🕐 {item.time}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div style={styles.info}>
                <p>💡 <strong>Browser Events:</strong></p>
                <ul>
                    <li><code>window.addEventListener('online', handler)</code> - Online болоход ажиллана</li>
                    <li><code>window.addEventListener('offline', handler)</code> - Offline болоход ажиллана</li>
                    <li><code>navigator.onLine</code> - Одоогийн network status (true/false)</li>
                </ul>

                <p style={{ marginTop: '15px' }}>🎯 <strong>Бодит ашиглалт:</strong></p>
                <ul>
                    <li>PWA apps - Offline mode notification</li>
                    <li>Chat apps - "No connection" warning</li>
                    <li>Forms - "Save locally when offline"</li>
                    <li>Games - "Connection lost" alert</li>
                </ul>

                <p style={{ marginTop: '15px' }}>🧪 <strong>Console шалгаарай:</strong></p>
                <ul>
                    <li>Event listeners нэмэгдсэн эсэх</li>
                    <li>Network өөрчлөгдөхөд event ажилласан эсэх</li>
                    <li>Cleanup хийгдсэн эсэх (Task солиход)</li>
                </ul>
            </div>
        </div>
    );
}

const styles = {
    container: {
        padding: '20px',
        fontFamily: 'Arial, sans-serif',
        maxWidth: '800px',
        margin: '0 auto'
    },
    statusCard: {
        padding: '40px',
        borderRadius: '12px',
        marginBottom: '20px',
        color: 'white',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        display: 'flex',
        alignItems: 'center',
        gap: '20px',
        position: 'relative',
        overflow: 'hidden'
    },
    statusIcon: {
        fontSize: '64px',
        lineHeight: 1
    },
    statusInfo: {
        flex: 1
    },
    statusTitle: {
        margin: '0 0 10px 0',
        fontSize: '32px',
        fontWeight: 'bold'
    },
    statusMessage: {
        margin: 0,
        fontSize: '18px',
        opacity: 0.95
    },
    statusIndicator: {
        position: 'relative',
        width: '20px',
        height: '20px'
    },
    pulse: {
        width: '100%',
        height: '100%',
        borderRadius: '50%',
        animation: 'pulse 2s ease-in-out infinite'
    },
    pulseOnline: {
        background: '#34d399'
    },
    pulseOffline: {
        background: '#f87171'
    },
    testCard: {
        background: '#000000',
        padding: '25px',
        borderRadius: '12px',
        marginBottom: '20px',
        border: '2px solid #e5e7eb'
    },
    instructions: {
        margin: '15px 0',
        paddingLeft: '20px',
        lineHeight: '1.8'
    },
    testButton: {
        background: '#000000',
        color: 'white',
        border: 'none',
        padding: '12px 24px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '16px',
        fontWeight: 'bold',
        marginTop: '10px'
    },
    historyCard: {
        background: 'white',
        padding: '25px',
        borderRadius: '12px',
        marginBottom: '20px',
        border: '2px solid #e5e7eb'
    },
    historyHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
        flexWrap: 'wrap',
        gap: '10px'
    },
    historyTitle: {
        margin: 0,
        fontSize: '20px',
        color: '#1f2937'
    },
    clearButton: {
        background: '#ef4444',
        color: 'white',
        border: 'none',
        padding: '8px 16px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: 'bold'
    },
    emptyHistory: {
        textAlign: 'center',
        padding: '40px 20px',
        color: '#000000'
    },
    emptyIcon: {
        fontSize: '64px',
        marginBottom: '10px'
    },
    emptyHint: {
        fontSize: '14px',
        marginTop: '5px'
    },
    historyList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
    },
    historyItem: {
        background: '#000000',
        padding: '15px',
        borderRadius: '8px',
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        transition: 'transform 0.2s'
    },
    historyIcon: {
        fontSize: '24px'
    },
    historyContent: {
        flex: 1
    },
    historyMessage: {
        fontSize: '16px',
        fontWeight: 'bold',
        color: '#1f2937',
        marginBottom: '5px'
    },
    historyTime: {
        fontSize: '14px',
        color: '#6b7280'
    },
    info: {
        background: '#000000',
        padding: '20px',
        borderRadius: '8px',
        borderLeft: '4px solid #ef4444'
    }
};

// Animation
const styleSheet = document.styleSheets[0];
if (styleSheet) {
    try {
        styleSheet.insertRule(`
      @keyframes pulse {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.5; transform: scale(1.1); }
      }
    `, styleSheet.cssRules.length);
    } catch (e) {
        // Ignore
    }
}

export default Task9;