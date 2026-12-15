import { useState, useMemo } from "react";

function Armstrong() {
    let [input, setInput] = useState({ Number: 0 });
    let [count, setCount] = useState(0);
    let [evaluate, setEvaluate] = useState(false);

    function handleSubmit(e) {
        let { name, value } = e.target;
        setInput((prev) => ({ ...prev, [name]: value }));
        setEvaluate(false);
    }

    let result = useMemo(() => {
        if (!evaluate) return null;
        if (input.Number === '' || isNaN(input.Number)) return 'invalid';
        const n = Number(input.Number);
        if (n < 0) return false;
        const digits = n.toString().split('');
        const power = digits.length;
        const sum = digits.reduce((acc, digit) => acc + Math.pow(Number(digit), power), 0);
        return sum === n;
    }, [evaluate, input.Number]);

    return (
        <>
            <form onSubmit={(e) => { e.preventDefault(); setEvaluate(true); }}>
            <label htmlFor="number">Enter the number</label><br />
            <input type="text" id="number" name="Number" value={input.Number} onChange={handleSubmit} required />
            <button type="submit">Evaluate</button>
            <button type="button" onClick={() => setCount((prev) => prev + 1)}>Count: {count}</button>
            </form>

            {result === 'invalid' && <h3>This is not a number. Enter Number only</h3>}
            {result !== null && result !== 'invalid' && (
                <h3>The Number {input.Number} is: {result ? "Armstrong" : "Not Armstrong"}</h3>
            )}
        </>
    );
}
export default Armstrong;
