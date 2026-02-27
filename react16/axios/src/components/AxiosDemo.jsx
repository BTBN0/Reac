import React, { useEffect, useState } from "react";
import axios from "axios";

function AxiosDemo() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [selectedUserId, setSelectedUserId] = useState(null);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        setLoading(true);
        setError(null);

        try {
            const res = await axios.get("https://jsonplaceholder.typicode.com/users");
            setUsers(res.data);
        } catch (err) {
            setError("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    const handleUserClick = (userId) => {
        setSelectedUserId(selectedUserId === userId ? null : userId);
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div style={{ padding: "20px" }}>
            <h2>User List</h2>
            <ul style={{ listStyle: "none", padding: 0 }}>
                {users.map(user => (
                    <li
                        key={user.id}
                        onClick={() => handleUserClick(user.id)}
                        style={{
                            padding: "10px",
                            margin: "5px 0",
                            border: "1px solid #000000",
                            borderRadius: "5px",
                            cursor: "pointer",
                            backgroundColor: selectedUserId === user.id ? "#000000" : "black"
                        }}
                    >
                        <strong>{user.name}</strong>
                        {selectedUserId === user.id && (
                            <div style={{ marginTop: "5px", color: "#ffffff" }}>
                                {user.email}
                            </div>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default AxiosDemo;