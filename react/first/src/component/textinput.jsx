import React, { useState } from "react";

const TextInput = ({ text }) => {
    return (
        <input type="text" onChange={(e) => { text(e.target.value) }} />
    )
}
export default TextInput;