import { useState } from 'react';
import { useDebounce } from '../hooks/useDebounce';

export function SearchBox() {
    const [search, setSearch] = useState('');
    const debouncedSearch = useDebounce(search, 500);

    return (
        <div>
            <h2>🔍 Хайлт (Debounced)</h2>
            <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Хайх..."
            />

            <div>
                <p>⌨️ Бичиж байгаа: {search}</p>
                <p>🔍 Хайлт: {debouncedSearch}</p>
                {search !== debouncedSearch && <small>⏳ Хүлээж байна...</small>}
            </div>
        </div>
    );
}