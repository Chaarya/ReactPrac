import { useState, useMemo } from "react";

function BMI() {
    let [input, setInput] = useState({ Height: '1', Weight: '1' })
    let [params, setParams] = useState({ Height: '', Weight: '' })
    let [count, setCount] = useState(0)

    function handleChange(e) {
        let { name, value } = e.target;
        setInput((prev) => ({ ...prev, [name]: value }))
    }

    function handleSubmit(e) {
        e.preventDefault()
        setParams({ Height: input.Height, Weight: input.Weight })
        setInput({ Height: '', Weight: '' })
    }

    let bmi = useMemo(() => {
        if (!params.Height || !params.Weight) return null;
        return (params.Weight / (params.Height / 100) ** 2).toFixed(2)
    }, [params])

    return (
        <>
            <form onSubmit={handleSubmit}>
                <label htmlFor="Height">Enter Height (cm)</label>
                <input type="text" id="Height" name="Height" value={input.Height} onChange={handleChange} required />
                <label htmlFor="Weight">Enter Weight (kg)</label>
                <input type="text" id="Weight" name="Weight" value={input.Weight} onChange={handleChange} required />
                <button onClick={() => setCount(count + 1)}>Increase count</button>
                <button type="submit">Calculate</button>
            </form>
            <h1>Height: {params.Height}</h1>
            <h1>Weight: {params.Weight}</h1>
            <h2>Count: {count}</h2>
            {bmi && <h1>BMI: {bmi}</h1>}
        </>
    )
}

export default BMI
