import { useState } from "react";

function ArMising() {
    let [input, setInput] = useState({ arr: '' });
    let [missing, setMissing] = useState(null);

    function handleChange(e) {
        let { name, value } = e.target;
        setInput((prev) => ({ ...prev, [name]: value }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        let arr = input.arr.split(',').map(Number);
        let n = arr.length;
        let total = Math.floor((n + 1) * (n + 2) / 2);
        let sum = arr.reduce((acc, num) => acc + num, 0);
        setMissing(total - sum);
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <label htmlFor="array">Enter the array (comma separated)</label><br />
                <input type="text" id="array" name="arr" value={input.arr} onChange={handleChange} required />
                <button type="submit">Find Missing</button>
            </form>
            <h1>Missing Number in Array</h1>
            {missing !== null && <h2>{missing}</h2>}
        </>
    )
}

export default ArMising;
