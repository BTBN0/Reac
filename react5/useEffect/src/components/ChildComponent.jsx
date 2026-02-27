import { useEffect, useState } from 'react';

function ChildComponent() {
  const [seconds, setSeconds] = useState(0);

  console.log('👶 CHILD: Render болж байна, seconds:', seconds);

  // Mount үед ажиллах
  useEffect(() => {
    console.log('🎉 CHILD: Component MOUNT болсон!');
    console.log('🎯 CHILD: Timer эхэлж байна...');

    // Timer эхлүүлэх
    const intervalId = setInterval(() => {
      setSeconds(prev => {
        console.log(`⏱️ CHILD: Tick! ${prev} → ${prev + 1}`);
        return prev + 1;
      });
    }, 1000);

    // 🧹 CLEANUP - Component unmount болохоос өмнө
    return () => {
      console.log('');
      console.log('═══════════════════════════════════');
      console.log('🧹 CHILD: CLEANUP ажиллаж байна!');
      console.log('👋 CHILD: Component UNMOUNT болж байна!');
      console.log('⏹️ CHILD: Timer зогсож байна...');
      clearInterval(intervalId);
      console.log('✅ CHILD: Interval арилгагдсан');
      console.log('═══════════════════════════════════');
      console.log('');
    };
  }, []); 

  return (
    <div style={styles.childCard}>
      <h3>👶 Child Component</h3>
      <div style={styles.display}>
        <div style={styles.emoji}>⏱️</div>
        <div style={styles.timeInfo}>
          <div style={styles.label}>Child амьдарсан хугацаа:</div>
          <div style={styles.value}>{seconds} секунд</div>
        </div>
      </div>
      <div style={styles.status}>
        ✅ Би одоо DOM-д байгаа!
      </div>
    </div>
  );
}

const styles = {
  childCard: {
    background: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
    padding: '30px',
    borderRadius: '12px',
    color: 'white',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    animation: 'slideIn 0.3s ease-out'
  },
  display: {
    background: 'rgba(255,255,255,0.2)',
    padding: '20px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    marginBottom: '15px'
  },
  emoji: {
    fontSize: '48px'
  },
  timeInfo: {
    flex: 1
  },
  label: {
    fontSize: '14px',
    opacity: 0.9,
    marginBottom: '5px'
  },
  value: {
    fontSize: '32px',
    fontWeight: 'bold'
  },
  status: {
    textAlign: 'center',
    fontSize: '16px',
    fontWeight: 'bold',
    padding: '10px',
    background: 'rgba(255,255,255,0.2)',
    borderRadius: '6px'
  }
};

export default ChildComponent;