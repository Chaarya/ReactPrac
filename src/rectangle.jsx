import { useState, useMemo } from "react";

function Rectangle() {
    let [input, setInput] = useState({ Height: 0, Width: 0 })
    let [params, setParams] = useState({
        Height: 0,
        Width: 0
    })
    let [count, setCount] = useState(0)

    function handleChange(e) {
        let { name, value } = e.target;
        setInput((prev) => ({ ...prev, [name]: value }))
    }
    const calculate = () => {
        return params.Height * params.Width

    }

    function handleSubmit(e) {
        e.preventDefault()
        setParams(() => {
            return { Height: input.Height, Width: input.Width }
        })
        setInput({ Height: 0, Width: 0 })
    }
    let area = useMemo(() => {
        return calculate();
    }, [params]);

    return (
        <>
            <form onSubmit={handleSubmit}>
                <label htmlFor="Height">Enter a Height</label>
                <input type="number" id="Height" name="Height" value={input.Height} onChange={handleChange} required />
                <label htmlFor="Width">Enter a Width</label>
                <input type="number" id="Width" name="Width" value={input.Width} onChange={handleChange} required />
                <button onClick={() => {setCount(count + 1)}}>Increase count</button>
                <button type="submit">calculate</button>
            </form>
            <h1>Height: {params.Height}</h1>
            <h1>Width: {params.Width}</h1>
            <h2>Count: {count}</h2>
            <h1>Area: {area}</h1>


        </>
    )
}
export default Rectangle
