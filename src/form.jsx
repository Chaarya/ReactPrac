
import { useState } from 'react'

function Form() {
  let [form, setForm] = useState({ pname:'', Describ: '', price: '' })
  let [submitted, setSubmitted] = useState(null)

  let handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  function handleSubmit (e){
    e.preventDefault()
    console.log(form)
    setSubmitted(form)
    setForm({ pname: '', Describ: '', price: '' })
    
  }

  return (
    <>
      <h2>User Form</h2>
      <form onSubmit={handleSubmit}>
        
          <label htmlFor="pname">Product Name<br />
            <input id="pname" name="pname" value={form.pname} onChange={handleChange} required />
          </label>
          <br></br>
          <label htmlFor="Describ">Description<br />
            <input id="Describ" name="Describ" value={form.Describ} onChange={handleChange} required  />
          </label>
          <br></br>
          <label htmlFor="price">Price<br />
            <input id="price" name="price" value={form.price} onChange={handleChange} required  />
          </label>
        <button type="submit">Submit</button>
      </form>

      {submitted && (
        <div>
          <h3>Submitted Info</h3>
          <p><strong>pname:</strong> {submitted.pname}</p>
          <p><strong>Describ:</strong> {submitted.Describ}</p>
          <p><strong>price:</strong> {submitted.price}</p>
        </div>
      )}
    </>
  )
}

export default Form