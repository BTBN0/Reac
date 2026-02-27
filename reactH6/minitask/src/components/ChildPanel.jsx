import React from "react";

function ChildPanel({ theme, onToggleTheme, text }) {
  console.log(" ChildPanel render");

  return (
    <div className="rounded-2xl border p-4 space-y-3">
      <p>Theme: <b>{theme}</b></p>
      <p>{text}</p>

      <button className="rounded-xl border px-4 py-2" onClick={onToggleTheme}>
        Toggle Theme
      </button>
    </div>
  );
}

export default React.memo(ChildPanel);
