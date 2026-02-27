import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export function NotesApp() {
    const [notes, setNotes] = useLocalStorage('my-notes', []);
    const [input, setInput] = useState('');

    const addNote = () => {
        if (input.trim()) {
            setNotes([...notes, { id: Date.now(), text: input }]);
            setInput('');
        }
    };

    const deleteNote = (id) => {
        setNotes(notes.filter(n => n.id !== id));
    };

    return (
        <div>
            <h2>📝 Тэмдэглэл (localStorage)</h2>
            <input
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Тэмдэглэл бичих..."
            />
            <button onClick={addNote}>Нэмэх</button>

            <ul>
                {notes.map(note => (
                    <li key={note.id}>
                        {note.text}
                        <button onClick={() => deleteNote(note.id)}>🗑️</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}