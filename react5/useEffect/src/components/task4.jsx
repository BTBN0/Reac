import { useEffect, useState } from 'react';

function Task4() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  console.log('🔄 Component render, seconds:', seconds);

  useEffect(() => {
    console.log('✅ useEffect ажиллаа, isRunning:', isRunning);

    // isRunning false бол timer эхлүүлэхгүй
    if (!isRunning) {
      console.log('⏸️ Timer зогссон байгаа');
      return;
    }

    console.log('▶️ Timer эхэлж байна...');

    // 1 секунд тутам ажиллах interval
    const intervalId = setInterval(() => {
      console.log('⏱️ Tick! 1 секунд өнгөрлөө');
      
      // ЧУХАЛ: Functional update ашиглах!
      setSeconds(prev => prev + 1);
      
      // ❌ Энэ нь буруу: setSeconds(seconds + 1)
      // Учир нь seconds хуучин утга байх болно
    }, 1000);

    console.log('🎯 Interval үүсгэгдсэн, ID:', intervalId);

    // 🧹 CLEANUP - Маш чухал!
    return () => {
      console.log('🧹 Cleanup: Interval арилгаж байна, ID:', intervalId);
      clearInterval(intervalId);
      console.log('✅ clearInterval хийгдсэн');
    };
  }, [isRunning]); // isRunning өөрчлөгдөх бүрд дахин ажиллана

  const handleStart = () => {
    console.log('🟢 Start дарагдсан');
    setIsRunning(true);
  };

  const handleStop = () => {
    console.log('🔴 Stop дарагдсан');
    setIsRunning(false);
  };

  const handleReset = () => {
    console.log('🔄 Reset дарагдсан');
    setIsRunning(false);
    setSeconds(0);
  };

  // Цагийг форматлах (MM:SS)
  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <div style={styles.container}>
      <h2>🟡 Task 4: setInterval Timer</h2>

      <div style={styles.card}>
        <div style={styles.timerDisplay}>
          <div style={styles.timeText}>{formatTime(seconds)}</div>
          <div style={styles.status}>
            {isRunning ? '▶️ Ажиллаж байна' : '⏸️ Зогссон'}
          </div>
        </div>

        <div style={styles.controls}>
          {!isRunning ? (
            <button 
              onClick={handleStart} 
              style={{...styles.button, ...styles.startButton}}
            >
              ▶️ Start
            </button>
          ) : (
            <button 
              onClick={handleStop} 
              style={{...styles.button, ...styles.stopButton}}
            >
              ⏸️ Stop
            </button>
          )}
          
          <button 
            onClick={handleReset} 
            style={{...styles.button, ...styles.resetButton}}
          >
            🔄 Reset
          </button>
        </div>

        <div style={styles.stats}>
          <div style={styles.statItem}>
            <span>⏱️</span>
            <span>{seconds} секунд</span>
          </div>
          <div style={styles.statItem}>
            <span>📊</span>
            <span>{Math.floor(seconds / 60)} минут</span>
          </div>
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
    background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    padding: '30px',
    borderRadius: '12px',
    marginBottom: '20px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
  },
  timerDisplay: {
    background: 'white',
    padding: '40px',
    borderRadius: '12px',
    textAlign: 'center',
    marginBottom: '20px'
  },
  timeText: {
    fontSize: '72px',
    fontWeight: 'bold',
    color: '#f59e0b',
    fontFamily: 'monospace',
    letterSpacing: '5px'
  },
  status: {
    marginTop: '10px',
    fontSize: '18px',
    color: '#6b7280',
    fontWeight: 'bold'
  },
  controls: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'center',
    marginBottom: '20px'
  },
  button: {
    border: 'none',
    padding: '15px 30px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '18px',
    fontWeight: 'bold',
    color: 'white',
    minWidth: '120px',
    transition: 'transform 0.1s'
  },
  startButton: {
    background: '#10b981'
  },
  stopButton: {
    background: '#dc2626'
  },
  resetButton: {
    background: '#6b7280'
  },
  stats: {
    display: 'flex',
    gap: '20px',
    justifyContent: 'center',
    color: 'white'
  },
  statItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '16px',
    fontWeight: 'bold'
  },
};

export default Task4;