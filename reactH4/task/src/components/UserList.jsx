import React, { memo, useRef } from "react";

function UserList({ users, addUser }) {
    console.log("🟩 UserList render");
    // UserList render болох бүрд console дээр гарна

    const renderCount = useRef(0);
    // render count хадгалах

    renderCount.current++;
    // render тоог нэмэгдүүлж байна

    return (
        <div className="p-4 rounded-xl border border-green-500">
            <h2 className="text-xl font-bold mb-2">User List</h2>

            <p className="text-sm text-zinc-500 mb-3">
                Render Count: {renderCount.current}
            </p>

            <button
                onClick={addUser}
                // user нэмэх функц ажиллана
                className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition mb-3"
            >
                + Add User
            </button>

            <ul className="list-disc pl-6 space-y-1">
                {users.map((u, index) => (
                    <li key={index}>{u}</li>
                    // users массивын бүх элементийг жагсааж харуулна
                ))}
            </ul>
        </div>
    );
}

export default memo(UserList);
// props (users, addUser) өөрчлөгдөөгүй үед
// UserList дахиж render хийхгүй
