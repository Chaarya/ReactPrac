import { useState } from 'react'

function App() {
  let [form, setForm] = useState({ username: '', contact: '' })
  let [submitted, setSubmitted] = useState(null)

  let handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  let handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(form)
    setForm({ username: '', contact: '' })
  }

  return (
    <div style={{ padding: 40, fontFamily: 'sans-serif' }}>
      <h2>User Form</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="username">Username<br />
          <input id="username" name="username" value={form.username} onChange={handleChange} required />
        </label>
        <br /><br />
        <label htmlFor="contact">Contact<br />
          <input id="contact" name="contact" value={form.contact} onChange={handleChange} required />
        </label>
        <br /><br />
        <button type="submit">Submit</button>
      </form>

      {submitted && (
        <div style={{ marginTop: 24 }}>
          <h3>Submitted Info</h3>
          <p><strong>Username:</strong> {submitted.username}</p>
          <p><strong>Contact:</strong> {submitted.contact}</p>
        </div>
      )}
    </div>
  )
}

export default App
