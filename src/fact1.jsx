import { useState } from "react";

function Factorial() {
    let [num, setNum] = useState(0)
    let [fact, setFact] = useState(1)

    function findFact() {
        let factorial = 1
        for (let i = 1; i <= num; i++) {
            factorial *= i
        }
        setFact(factorial)
    }

    return (
        <>
            <label htmlFor="number">Factorial Calculater</label>
            <input type="number" id="number" value={num} onChange={(e) => setNum(Number(e.target.value))} />
            <button onClick={findFact}>Find Factorial</button>
            <p>Factorial of {num} is {fact}</p>
        </>
    )
}

export default Factorial
