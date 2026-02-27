import { useState } from 'react';
import Task1 from './components/task1';
import Task2 from './components/task2';
import Task3 from './components/task3';
import Task4 from './components/task4';
import Task5 from './components/task5';
import Task6 from './components/task6';
import Task7 from './components/task7';
import Task8 from './components/task8';
import Task9 from './components/task9';

function App() {
  const [currentTask, setCurrentTask] = useState(9);

  return (
    <div className="App">
      <header style={styles.header}>
        <h1>⚛️ React useEffect Практик</h1>
      </header>

      <div style={styles.navigation}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
          <button
            key={num}
            onClick={() => setCurrentTask(num)}
            style={{
              ...styles.navButton,
              ...(currentTask === num ? styles.active : {})
            }}
          >
            Task {num}
          </button>
        ))}
      </div>

      <main>
        {currentTask === 1 && <Task1 />}
        {currentTask === 2 && <Task2 />}
        {currentTask === 3 && <Task3 />}
        {currentTask === 4 && <Task4 />}
        {currentTask === 5 && <Task5 />}
        {currentTask === 6 && <Task6 />}
        {currentTask === 7 && <Task7 />}
        {currentTask === 8 && <Task8 />}
        {currentTask === 9 && <Task9 />}
      </main>
    </div>
  );
}

const styles = {
  header: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '30px',
    textAlign: 'center'
  },
  navigation: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'center',
    margin: '20px 0',
    flexWrap: 'wrap'
  },
  navButton: {
    padding: '10px 20px',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    background: '#e5e7eb',
    fontSize: '16px',
    fontWeight: 'bold'
  },
  active: {
    background: '#ef4444',
    color: 'white'
  }
};

export default App;