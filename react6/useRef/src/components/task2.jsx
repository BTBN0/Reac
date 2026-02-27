import { useRef, useState } from 'react'; // useState import дутуу байсан

function Task2() {
    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const intervalRef = useRef(null);

    const startTimer = () => {
        if (!isRunning) {
            setIsRunning(true);
            // Interval ID-г ref-д хадгална
            intervalRef.current = setInterval(() => {
                setSeconds(s => s + 1);
            }, 1000);
        }
    };

    const stopTimer = () => {
        setIsRunning(false);
        // Ref-с interval ID авч clearInterval дуудна
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    };

    const resetTimer = () => {
        stopTimer();
        setSeconds(0);
    };

    // RETURN энд байх ёстой, function { } дотор
    return (
        <div style={{ textAlign: 'center', padding: '20px' }}>
            <h2>⏱️ Timer: {seconds} секунд</h2>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '20px' }}>
                <button
                    onClick={startTimer}
                    disabled={isRunning}
                    style={{ padding: '10px 20px', fontSize: '16px' }}
                >
                    Эхлүүлэх
                </button>
                <button
                    onClick={stopTimer}
                    disabled={!isRunning}
                    style={{ padding: '10px 20px', fontSize: '16px' }}
                >
                    Зогсоох
                </button>
                <button
                    onClick={resetTimer}
                    style={{ padding: '10px 20px', fontSize: '16px' }}
                >
                    Дахин эхлүүлэх
                </button>
            </div>
        </div>
    );
}

export default Task2;