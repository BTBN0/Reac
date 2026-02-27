import { useEffect, useState } from 'react';

function Task8() {
    const [query, setQuery] = useState('');
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchCount, setSearchCount] = useState(0);
    const [debouncedQuery, setDebouncedQuery] = useState('');

    console.log('🔄 Component render');
    console.log('⌨️ Query:', query);
    console.log('⏱️ Debounced Query:', debouncedQuery);

    // 1️⃣ DEBOUNCE EFFECT - Query өөрчлөгдөхөд 500ms хүлээнэ
    useEffect(() => {
        console.log('');
        console.log('═══════════════════════════════════');
        console.log('🟡 Debounce Effect ажиллаа');
        console.log('⌨️ User бичсэн:', query);
        console.log('⏱️ 500ms хүлээж байна...');

        // 500ms-ын дараа debouncedQuery өөрчлөх
        const timerId = setTimeout(() => {
            console.log('✅ 500ms зогссон! Query шинэчлэгдэж байна');
            setDebouncedQuery(query);
        }, 500);

        console.log('🎯 Timer үүсгэгдсэн, ID:', timerId);

        // 🧹 CLEANUP - Дараагийн бичихээс өмнө хуучин timer-ыг арилгах
        return () => {
            console.log('🧹 Cleanup: Хуучин timer арилгаж байна, ID:', timerId);
            clearTimeout(timerId);
            console.log('⏹️ Timer цуцлагдсан - user дахин бичиж эхэлсэн');
            console.log('═══════════════════════════════════');
        };
    }, [query]); // query өөрчлөгдөх бүрд

    // 2️⃣ SEARCH EFFECT - debouncedQuery өөрчлөгдөхөд API дуудах
    useEffect(() => {
        if (!debouncedQuery.trim()) {
            console.log('⏭️ Debounced query хоосон, хайлт хийхгүй');
            setPosts([]);
            return;
        }

        console.log('');
        console.log('🔍═══════ SEARCH API CALL ═══════🔍');
        console.log('✅ Debounced query бэлэн:', debouncedQuery);
        console.log('🌐 Одоо API дуудаж байна...');

        const searchPosts = async () => {
            try {
                setLoading(true);
                setSearchCount(prev => prev + 1);

                const response = await fetch(
                    `https://jsonplaceholder.typicode.com/posts?q=${debouncedQuery}`
                );

                const data = await response.json();

                const filtered = data.filter(post =>
                    post.title.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
                    post.body.toLowerCase().includes(debouncedQuery.toLowerCase())
                );

                console.log('✅ API амжилттай:', filtered.length, 'posts олдлоо');
                console.log('═══════════════════════════════════');

                setPosts(filtered);
                setLoading(false);

            } catch (err) {
                console.error('❌ Алдаа:', err.message);
                setLoading(false);
            }
        };

        searchPosts();

    }, [debouncedQuery]); // debouncedQuery өөрчлөгдөх бүрд

    const handleInputChange = (e) => {
        const value = e.target.value;
        console.log('⌨️ Input өөрчлөгдөж байна:', value);
        setQuery(value);
        // debouncedQuery-г ОДОО өөрчлөхгүй - 500ms хүлээнэ
    };

    const handleClear = () => {
        console.log('🧹 Clear button дарагдсан');
        setQuery('');
        setDebouncedQuery('');
        setPosts([]);
    };

    return (
        <div style={styles.container}>
            <h2>🟠 Task 8: Debounce Effect (Advanced)</h2>

            <div style={styles.infoCard}>
                <h3>💡 Debouncing гэж юу вэ?</h3>
                <p>
                    User бичих бүрт API дуудахын оронд, бичиж дууссаны дараа <strong>500ms</strong> хүлээж,
                    тэгээд л хайлт хийдэг техник. Энэ нь API request-үүдийг эрс багасгана.
                </p>
                <div style={styles.comparison}>
                    <div style={styles.comparisonItem}>
                        <div style={styles.comparisonLabel}>❌ Task 7 (Without Debounce)</div>
                        <div style={styles.comparisonValue}>Үсэг бүрд API дуудах</div>
                        <div style={styles.comparisonNote}>"hello" = 5 API calls</div>
                    </div>
                    <div style={styles.comparisonItem}>
                        <div style={styles.comparisonLabel}>✅ Task 8 (With Debounce)</div>
                        <div style={styles.comparisonValue}>500ms зогссоны дараа</div>
                        <div style={styles.comparisonNote}>"hello" = 1 API call</div>
                    </div>
                </div>
            </div>

            <div style={styles.searchCard}>
                <div style={styles.searchHeader}>
                    <h3 style={styles.searchTitle}>🔍 Debounced Search</h3>
                    <div style={styles.badge}>
                        {searchCount} API calls
                    </div>
                </div>

                <div style={styles.searchBox}>
                    <input
                        type="text"
                        value={query}
                        onChange={handleInputChange}
                        placeholder="Бичиж үзээрэй... (500ms хүлээгдэнэ)"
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
                        <span style={styles.statIcon}>⌨️</span>
                        <div>
                            <div style={styles.statLabel}>Бичсэн query</div>
                            <div style={styles.statValue}>{query || '(хоосон)'}</div>
                        </div>
                    </div>
                    <div style={styles.statItem}>
                        <span style={styles.statIcon}>⏱️</span>
                        <div>
                            <div style={styles.statLabel}>Debounced query</div>
                            <div style={styles.statValue}>{debouncedQuery || '(хүлээж байна...)'}</div>
                        </div>
                    </div>
                    <div style={styles.statItem}>
                        <span style={styles.statIcon}>📊</span>
                        <div>
                            <div style={styles.statLabel}>Олдсон үр дүн</div>
                            <div style={styles.statValue}>{loading ? '...' : posts.length}</div>
                        </div>
                    </div>
                </div>

                {loading && (
                    <div style={styles.loadingBar}>
                        <div style={styles.loadingBarInner}></div>
                    </div>
                )}
            </div>

            {!loading && query && posts.length === 0 && debouncedQuery && (
                <div style={styles.emptyBox}>
                    <div style={styles.emptyIcon}>🔍</div>
                    <h3>Үр дүн олдсонгүй</h3>
                    <p>"{debouncedQuery}" гэсэн хайлтанд тохирох пост байхгүй байна</p>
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

            <div style={styles.explanation}>
                <p>🎯 <strong>Cleanup яаж ажиллаж байгаа вэ?</strong></p>
                <ol>
                    <li>User "h" гэж бичнэ → Timer эхэлнэ (500ms)</li>
                    <li>User "e" гэж нэмнэ → <strong>Cleanup ажиллаж хуучин timer-ыг цуцална</strong></li>
                    <li>Шинэ timer эхэлнэ (500ms)</li>
                    <li>User "l" гэж нэмнэ → Дахиад cleanup, шинэ timer</li>
                    <li>500ms зогсвол → API дуудагдана</li>
                </ol>

                <p style={{ marginTop: '15px' }}>🧪 <strong>Туршилт:</strong></p>
                <ul>
                    <li>Input дээр "hello" гэж хурдан бичээрэй</li>
                    <li>Console дээр timer хэдэн удаа үүсч, цуцлагдаж байгааг харна уу</li>
                    <li>API зөвхөн эцэст нь 1 удаа дуудагдаж байгааг анхаараарай</li>
                    <li>Task 7-тай харьцуулж үзээрэй!</li>
                </ul>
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
    infoCard: {
        background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
        padding: '30px',
        borderRadius: '12px',
        marginBottom: '20px',
        color: 'white',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    },
    comparison: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '15px',
        marginTop: '20px'
    },
    comparisonItem: {
        background: 'rgba(255,255,255,0.2)',
        padding: '20px',
        borderRadius: '8px'
    },
    comparisonLabel: {
        fontSize: '14px',
        fontWeight: 'bold',
        marginBottom: '8px'
    },
    comparisonValue: {
        fontSize: '18px',
        fontWeight: 'bold',
        marginBottom: '5px'
    },
    comparisonNote: {
        fontSize: '14px',
        opacity: 0.9
    },
    searchCard: {
        background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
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
        padding: '20px',
        borderRadius: '8px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '20px'
    },
    statItem: {
        display: 'flex',
        gap: '12px',
        alignItems: 'center'
    },
    statIcon: {
        fontSize: '32px'
    },
    statLabel: {
        fontSize: '13px',
        opacity: 0.9,
        marginBottom: '3px'
    },
    statValue: {
        fontSize: '16px',
        fontWeight: 'bold',
        wordBreak: 'break-word'
    },
    loadingBar: {
        marginTop: '15px',
        height: '4px',
        background: 'rgba(255,255,255,0.3)',
        borderRadius: '2px',
        overflow: 'hidden'
    },
    loadingBarInner: {
        height: '100%',
        background: 'white',
        animation: 'loading 1s ease-in-out infinite'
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
        transition: 'transform 0.2s, box-shadow 0.2s'
    },
    postId: {
        display: 'inline-block',
        background: '#f59e0b',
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
    },
    explanation: {
        background: '#000000',
        padding: '20px',
        borderRadius: '8px',
        borderLeft: '4px solid #f59e0b'
    }
};

// Animations
const styleSheet = document.styleSheets[0];
if (styleSheet) {
    try {
        styleSheet.insertRule(`
      @keyframes loading {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
      }
    `, styleSheet.cssRules.length);
    } catch (e) {
        // Ignore
    }
}

export default Task8;