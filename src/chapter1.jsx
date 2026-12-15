import { useState } from "react";

function Chapter1() {
    let [input, setInput] = useState({ title: '', content: '' })
    let [entries, setEntries] = useState([])

    function handleChange(e) {
        let { name, value } = e.target;
        setInput((prev) => ({ ...prev, [name]: value }))
    }

    function handleSubmit(e) {
        e.preventDefault()
        setEntries((prev) => [...prev, input])
        setInput({ title: '', content: '' })
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <label htmlFor="title">Enter a title</label>
                <input type="text" id="title" name="title" value={input.title} onChange={handleChange} required />
                <label htmlFor="content">Enter a content</label>
                <input type="text" id="content" name="content" value={input.content} onChange={handleChange} required />
                <button type="submit">Save Entry</button>
            </form>

            {entries.map((entry, i) => (
                <div key={i}>
                    <h3>{entry.title}</h3>
                    <p>{entry.content}</p>
                </div>
            ))}
        </>
    )
}

export default Chapter1
