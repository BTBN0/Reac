import React from "react";
import { useEffect } from "react";

function FetchWrongDemo() {
    useEffect(() => {
        const getData = async () => {
            const res = await fetch("https://jsonplaceholder.typicode.com/users")
            const data = await res.json();
            console.log(data)

        };
        getData();
    }, []);
    return <h3>data</h3>
}

export default FetchWrongDemo;