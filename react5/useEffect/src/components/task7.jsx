import { useEffect, useState } from 'react';

function Task7() {
    const [query, setQuery] = useState('');
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchCount, setSearchCount] = useState(0);

    console.log('🔄 Component render');
    console.log('🔍 Query:', query);
    console.log('📊 Posts:', posts.length);

    // Query өөрчлөгдөх бүрд энэ effect ажиллана
    useEffect(() => {
        console.log('');
        console.log('═══════════════════════════════════');
        console.log('✅ useEffect ажиллаа!');
        console.log('🔍 Query өөрчлөгдсөн:', query);

        // Query хоосон бол хайлт хийхгүй
        if (!query.trim()) {
            console.log('⏭️ Query хоосон байна, хайлт хийхгүй');
            setPosts([]);
            console.log('═══════════════════════════════════');
            return;
        }

        // API fetch хийх
        const searchPosts = async () => {
            try {
                console.log('🌐 API руу хайлт илгээж байна...');
                setLoading(true);
                setSearchCount(prev => prev + 1);

                // JSONPlaceholder API - query parameter-тэй
                const response = await fetch(
                    `https://jsonplaceholder.typicode.com/posts?q=${query}`
                );

                const data = await response.json();
                console.log('✅ Олдсон:', data.length, 'posts');

                // Бодит API биш учраас фильтр хийх
                const filtered = data.filter(post =>
                    post.title.toLowerCase().includes(query.toLowerCase()) ||
                    post.body.toLowerCase().includes(query.toLowerCase())
                );

                console.log('🎯 Фильтрийн дараа:', filtered.length, 'posts');

                setPosts(filtered);
                setLoading(false);

            } catch (err) {
                console.error('❌ Алдаа:', err.message);
                setLoading(false);
            }
        };

        searchPosts();
        console.log('═══════════════════════════════════');

    }, [query]); // 👈 query dependency-д байгаа!

    const handleInputChange = (e) => {
        const value = e.target.value;
        console.log('⌨️ Input өөрчлөгдөж байна:', value);
        setQuery(value);
    };

    const handleClear = () => {
        console.log('🧹 Clear button дарагдсан');
        setQuery('');
        setPosts([]);
    };

    return (
        <div style={styles.container}>
            <h2>🔵 Task 7: Search Input + useEffect</h2>

            <div style={styles.searchCard}>
                <div style={styles.searchHeader}>
                    <h3 style={styles.searchTitle}>🔍 Post хайлт</h3>
                    <div style={styles.badge}>
                        {searchCount} удаа хайлт хийгдсэн
                    </div>
                </div>

                <div style={styles.searchBox}>
                    <input
                        type="text"
                        value={query}
                        onChange={handleInputChange}
                        placeholder="Пост хайх... (жишээ: sunt, qui, aut)"
                        style={styles.input}
                    />
                    {query && (
                        <button onClick={handleClear} style={styles.clearButton}>
                            ❌
                        </button>
                    )}
                </div>

                <div style={styles.stats}>
                    <div style={styles.statItem}>
                        <span style={styles.statLabel}>Хайлтын үг:</span>
                        <span style={styles.statValue}>
                            {query || '(хоосон)'}
                        </span>
                    </div>
                    <div style={styles.statItem}>
                        <span style={styles.statLabel}>Олдсон үр дүн:</span>
                        <span style={styles.statValue}>
                            {loading ? '...' : posts.length}
                        </span>
                    </div>
                </div>
            </div>

            {loading && (
                <div style={styles.loadingBox}>
                    <div style={styles.spinner}></div>
                    <p>Хайж байна...</p>
                </div>
            )}

            {!loading && query && posts.length === 0 && (
                <div style={styles.emptyBox}>
                    <div style={styles.emptyIcon}>🔍</div>
                    <h3>Үр дүн олдсонгүй</h3>
                    <p>"{query}" гэсэн хайлтанд тохирох пост байхгүй байна</p>
                </div>
            )}

            {!loading && posts.length > 0 && (
                <div style={styles.resultsGrid}>
                    {posts.slice(0, 6).map(post => (
                        <div key={post.id} style={styles.postCard}>
                            <div style={styles.postId}>#{post.id}</div>
                            <h3 style={styles.postTitle}>{post.title}</h3>
                            <p style={styles.postBody}>
                                {post.body.substring(0, 100)}...
                            </p>
                            <div style={styles.postFooter}>
                                <span>👤 User {post.userId}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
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
    searchCard: {
        background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
        padding: '30px',
        borderRadius: '12px',
        marginBottom: '20px',
        color: 'white',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    },
    searchHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
        flexWrap: 'wrap',
        gap: '10px'
    },
    searchTitle: {
        margin: 0,
        fontSize: '24px'
    },
    badge: {
        background: 'rgba(255,255,255,0.3)',
        padding: '8px 16px',
        borderRadius: '20px',
        fontSize: '14px',
        fontWeight: 'bold'
    },
    searchBox: {
        position: 'relative',
        marginBottom: '20px'
    },
    input: {
        width: '100%',
        padding: '15px',
        paddingRight: '50px',
        fontSize: '16px',
        border: 'none',
        borderRadius: '8px',
        outline: 'none',
        boxSizing: 'border-box'
    },
    clearButton: {
        position: 'absolute',
        right: '10px',
        top: '50%',
        transform: 'translateY(-50%)',
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        fontSize: '20px',
        padding: '5px'
    },
    stats: {
        background: 'rgba(255,255,255,0.2)',
        padding: '15px',
        borderRadius: '8px',
        display: 'flex',
        justifyContent: 'space-around',
        gap: '20px',
        flexWrap: 'wrap'
    },
    statItem: {
        display: 'flex',
        flexDirection: 'column',
        gap: '5px'
    },
    statLabel: {
        fontSize: '14px',
        opacity: 0.9
    },
    statValue: {
        fontSize: '20px',
        fontWeight: 'bold'
    },
    loadingBox: {
        background: '#f3f4f6',
        padding: '40px',
        borderRadius: '12px',
        textAlign: 'center',
        marginBottom: '20px'
    },
    spinner: {
        width: '40px',
        height: '40px',
        border: '4px solid #e5e7eb',
        borderTop: '4px solid #8b5cf6',
        borderRadius: '50%',
        margin: '0 auto 15px',
        animation: 'spin 1s linear infinite'
    },
    emptyBox: {
        background: '#fef3c7',
        padding: '40px',
        borderRadius: '12px',
        textAlign: 'center',
        border: '2px solid #f59e0b',
        marginBottom: '20px'
    },
    emptyIcon: {
        fontSize: '64px',
        marginBottom: '10px'
    },
    resultsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '20px',
        marginBottom: '20px'
    },
    postCard: {
        background: 'white',
        padding: '20px',
        borderRadius: '12px',
        border: '2px solid #e5e7eb',
        transition: 'transform 0.2s, box-shadow 0.2s',
        cursor: 'pointer'
    },
    postId: {
        display: 'inline-block',
        background: '#8b5cf6',
        color: 'white',
        padding: '4px 12px',
        borderRadius: '12px',
        fontSize: '12px',
        fontWeight: 'bold',
        marginBottom: '10px'
    },
    postTitle: {
        margin: '0 0 10px 0',
        fontSize: '16px',
        fontWeight: 'bold',
        color: '#1f2937'
    },
    postBody: {
        margin: '0 0 15px 0',
        fontSize: '14px',
        color: '#6b7280',
        lineHeight: '1.5'
    },
    postFooter: {
        fontSize: '13px',
        color: '#9ca3af',
        borderTop: '1px solid #e5e7eb',
        paddingTop: '10px'
    }
};

// Animation
const styleSheet = document.styleSheets[0];
if (styleSheet) {
    try {
        styleSheet.insertRule(`
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `, styleSheet.cssRules.length);
    } catch (e) {
        // Ignore if already exists
    }
}

export default Task7;