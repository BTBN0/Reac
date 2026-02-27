import { useRef } from "react";

function Task1() {
    const inputRef = useRef(null);

    const handleFocus = () => {
        inputRef.current.focus();
        inputRef.current.style.backgroundColor = '#323232';
    };

    return ( // ЭНЭ RETURN ДУТУУ БАЙСАН!
        <>
            <input
                ref={inputRef}
                type="text"
                placeholder="Бичнэ үү..."
            />
            <button onClick={handleFocus}>
                Focus хийх
            </button>
        </>
    );
}

export default Task1;