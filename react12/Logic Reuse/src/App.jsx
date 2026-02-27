import { ThemeToggle } from './components/ThemeToggle';
import { NotesApp } from './components/NotesApp';
import { SearchBox } from './components/SearchBox';
import './App.css';

function App() {
  return (
    <div className="app">
      <h1>🧪 Custom Hooks Дасгал</h1>

      <section>
        <ThemeToggle />
      </section>

      <section>
        <NotesApp />
      </section>

      <section>
        <SearchBox />
      </section>
    </div>
  );
}

export default App;