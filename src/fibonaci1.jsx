import { useState } from "react";

function Fibonaci1() {
    let [num, setNum] = useState(0)
    let [series, setSeries] = useState([])

    function fibonacci(n) {
        if (n <= 1) return n;
        return fibonacci(n - 1) + fibonacci(n - 2);
    }

    function generate() {
        let fibSeries = []
        for (let i = 0; i < num; i++) {
            fibSeries.push(fibonacci(i))
        }
        setSeries(fibSeries)
    }

    return (
        <>
            <label htmlFor="num">Enter number of terms: </label>
            <input type="number" id="num" value={num} onChange={(e) => setNum(Number(e.target.value))} />
            <button onClick={generate}>Generate</button>
            <p>{series.join(', ')}</p>
        </>
    )
}

export default Fibonaci1;
