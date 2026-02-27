import { useState } from 'react';
import Task1 from './components/task1';
import Task2 from './components/task2';
import Task3 from './components/task3';
import Task4 from './components/task4';
import Task5 from './components/task5';

function App() {
  const [currentTask, setCurrentTask] = useState(2); // 1-ээс эхэлье

  return (
    <div className="App">
      <header style={styles.header}>
        <h1>⚛️ React useEffect Практик</h1>
      </header>

      <div style={styles.navigation}>
        {[1, 2, 3, 4, 5].map(num => (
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
      </main>
    </div>
  );
}

const styles = {
  header: {
    textAlign: 'center',
    padding: '20px',
    backgroundColor: '#000000',
    borderBottom: '2px solid #454545'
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
    border: '2px solid #0062ff',
    backgroundColor: 'white',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px'
  },
  active: {
    backgroundColor: '#0062ff',
    color: 'white'
  }
};

export default App;