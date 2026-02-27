import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { ToggleTheme } from "../features/todo/themeSlice";

function ThemeToggle() {
    const dispatch = useDispatch();
    const mode = useSelector((state) => state.theme.mode);
    return (
        <button
            onClick={() => dispatch(ToggleTheme())}
            className="px-4 py-2 rounded bg-[#44abe5] text white mt-6 ml-20"
        >
            {mode === "light" ? "Dark Mode" : "Light Mode"}
        </button>
    )
}
export default ThemeToggle;