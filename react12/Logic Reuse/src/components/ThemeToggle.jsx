import { useToggle } from '../hooks/useToggle';

export function ThemeToggle() {
    const [isDark, toggleTheme] = useToggle(false);

    return (
        <div className={isDark ? 'dark-theme' : 'light-theme'}>
            <button onClick={toggleTheme}>
                {isDark ? '☀️ Цайвар' : '🌙 Харанхуй'}
            </button>
            <p>Одоогийн theme: {isDark ? 'Dark' : 'Light'}</p>
        </div>
    );
}