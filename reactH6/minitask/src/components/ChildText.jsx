import React from "react";

function ChildText({ text }) {
    console.log("ChildText render")
    return (
        <div className="rounded-xl border p-4">
            <p className="text-lg">{text}</p>
        </div>
    );
}
export default React.memo(ChildText);