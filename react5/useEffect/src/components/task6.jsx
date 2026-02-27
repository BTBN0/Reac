import { useEffect, useState } from 'react';

function Task6() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    console.log('🔄 Component render');
    console.log('📊 State: loading =', loading, 'users =', users.length);

    useEffect(() => {
        console.log('✅ useEffect ажиллаа - API fetch эхэлж байна...');

        // Async function useEffect дотор
        const fetchUsers = async () => {
            try {
                console.log('🌐 API руу request илгээж байна...');
                setLoading(true);
                setError(null);

                // JSONPlaceholder API ашиглах (үнэгүй тестийн API)
                const response = await fetch('https://jsonplaceholder.typicode.com/users');

                console.log('📡 Response ирлээ, status:', response.status);

                if (!response.ok) {
                    throw new Error('API алдаа: ' + response.status);
                }

                const data = await response.json();
                console.log('✅ Data амжилттай татагдлаа:', data.length, 'users');

                setUsers(data);
                setLoading(false);

            } catch (err) {
                console.error('❌ Алдаа гарлаа:', err.message);
                setError(err.message);
                setLoading(false);
            }
        };

        fetchUsers();

        // Cleanup (хэрэв хэрэгтэй бол)
        return () => {
            console.log('🧹 Cleanup - Component unmount');
        };
    }, []); // Empty array - зөвхөн mount үед 1 удаа

    // Loading state
    if (loading) {
        return (
            <div style={styles.container}>
                <h2>🔵 Task 6: API Fetch</h2>
                <div style={styles.loadingCard}>
                    <div style={styles.spinner}></div>
                    <p style={styles.loadingText}>Өгөгдөл татаж байна...</p>
                </div>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div style={styles.container}>
                <h2>🔵 Task 6: API Fetch</h2>
                <div style={styles.errorCard}>
                    <div style={styles.errorIcon}>❌</div>
                    <h3>Алдаа гарлаа!</h3>
                    <p>{error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        style={styles.retryButton}
                    >
                        🔄 Дахин оролдох
                    </button>
                </div>
            </div>
        );
    }

    // Success state
    return (
        <div style={styles.container}>
            <h2>🔵 Task 6: API Fetch (Mount үед)</h2>

            <div style={styles.statsCard}>
                <div style={styles.stat}>
                    <span style={styles.statIcon}>👥</span>
                    <div>
                        <div style={styles.statLabel}>Нийт хэрэглэгчид</div>
                        <div style={styles.statValue}>{users.length}</div>
                    </div>
                </div>
                <div style={styles.stat}>
                    <span style={styles.statIcon}>✅</span>
                    <div>
                        <div style={styles.statLabel}>Төлөв</div>
                        <div style={styles.statValue}>Амжилттай</div>
                    </div>
                </div>
            </div>

            <div style={styles.usersGrid}>
                {users.slice(0, 6).map(user => (
                    <div key={user.id} style={styles.userCard}>
                        <div style={styles.userAvatar}>
                            {user.name.charAt(0)}
                        </div>
                        <div style={styles.userInfo}>
                            <h3 style={styles.userName}>{user.name}</h3>
                            <p style={styles.userEmail}>📧 {user.email}</p>
                            <p style={styles.userCompany}>🏢 {user.company.name}</p>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
}

const styles = {
    container: {
        padding: '20px',
        fontFamily: 'Arial, sans-serif',
        maxWidth: '900px',
        margin: '0 auto'
    },
    loadingCard: {
        background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
        padding: '60px',
        borderRadius: '12px',
        textAlign: 'center',
        color: 'white'
    },
    spinner: {
        width: '50px',
        height: '50px',
        border: '5px solid rgba(255,255,255,0.3)',
        borderTop: '5px solid white',
        borderRadius: '50%',
        margin: '0 auto 20px',
        animation: 'spin 1s linear infinite'
    },
    loadingText: {
        fontSize: '18px',
        fontWeight: 'bold'
    },
    errorCard: {
        background: '#fee2e2',
        padding: '40px',
        borderRadius: '12px',
        textAlign: 'center',
        border: '2px solid #dc2626'
    },
    errorIcon: {
        fontSize: '64px',
        marginBottom: '20px'
    },
    retryButton: {
        marginTop: '20px',
        padding: '12px 24px',
        background: '#dc2626',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '16px',
        fontWeight: 'bold'
    },
    statsCard: {
        background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
        padding: '30px',
        borderRadius: '12px',
        display: 'flex',
        justifyContent: 'space-around',
        marginBottom: '20px',
        color: 'white'
    },
    stat: {
        display: 'flex',
        alignItems: 'center',
        gap: '15px'
    },
    statIcon: {
        fontSize: '48px'
    },
    statLabel: {
        fontSize: '14px',
        opacity: 0.9
    },
    statValue: {
        fontSize: '32px',
        fontWeight: 'bold'
    },
    usersGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '20px',
        marginBottom: '20px'
    },
    userCard: {
        background: '#f3f4f6',
        padding: '20px',
        borderRadius: '12px',
        display: 'flex',
        gap: '15px',
        alignItems: 'center',
        transition: 'transform 0.2s, box-shadow 0.2s',
        cursor: 'pointer',
        border: '2px solid transparent'
    },
    userAvatar: {
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '24px',
        fontWeight: 'bold',
        flexShrink: 0
    },
    userInfo: {
        flex: 1,
        minWidth: 0
    },
    userName: {
        margin: '0 0 8px 0',
        fontSize: '16px',
        fontWeight: 'bold',
        color: '#1f2937',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
    },
    userEmail: {
        margin: '0 0 5px 0',
        fontSize: '13px',
        color: '#6b7280',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
    },
    userCompany: {
        margin: 0,
        fontSize: '13px',
        color: '#6b7280',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
    }
};

// CSS animation
const styleSheet = document.styleSheets[0];
styleSheet.insertRule(`
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`, styleSheet.cssRules.length);

export default Task6;