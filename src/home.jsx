import { useState } from "react";

function Home() {
    let [dark, setDark] = useState(false)
    let [form, setForm] = useState({ height: '', width: '' })
    let [submitted, setSubmitted] = useState(null)

    let handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    let handleSubmit = (e) => {
        e.preventDefault()
        console.log(form)
        setSubmitted(form)
        setForm({ height: '', width: '' })
    }

    let theme = {
        background: dark ? '#222' : '#fff',
        color: dark ? '#fff' : '#222',
        minHeight: '100vh',
        padding: '20px 20px',
        fontFamily: 'sans-serif'
    }

    return (
        <div style={theme}>
            <button onClick={() => setDark(!dark)} style={{ marginBottom: 24, padding: '8px 20px', cursor: 'pointer' }}>
                {dark ? 'Light Mode' : 'Dark Mode'}
            </button>

            <form onSubmit={handleSubmit}>
                <label htmlFor="height">Height<br />
                    <input id="height" name="height" value={form.height} onChange={handleChange} required />
                </label>
                <br />
                <label htmlFor="width">Width<br />
                    <input id="width" name="width" value={form.width} onChange={handleChange} required />
                </label>
                <br />
                <button type="submit">Calculate</button>
            </form>

            {submitted && (
                <div>
                    <p><strong>Height:</strong> {submitted.height}</p>
                    <p><strong>Width:</strong> {submitted.width}</p>
                    <p><strong>Area:</strong> {submitted.height * submitted.width}</p>
                </div>
            )}
        </div>
    )
}

export default Home
