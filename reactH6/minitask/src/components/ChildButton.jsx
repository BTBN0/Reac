import React from "react";
function ChildButton({ onHello }) {
    console.log("ChildButton render");

    return (
        <button className="rounded-xl border px-4 py-2">
            Say Hello
        </button>
    );
}
export default React.memo(ChildButton);
