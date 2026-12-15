import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import NavHome from './NavHome.jsx'
import App from './App.jsx'
import Form from './form.jsx'
import Home from './home.jsx'
import Chapter1 from './chapter1.jsx'
import Factorial from './fact1.jsx'
import Fibonaci1 from './fibonaci1.jsx'
import BMI from './memo.jsx'
import Rectangle from './rectangle.jsx'
import Armstrong from './armstrong.jsx'
import ArMising from './arrayMising.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<NavHome />} />
        <Route path="/App" element={<App />} />
        <Route path="/form" element={<Form />} />
        <Route path="/home" element={<Home />} />
        <Route path="/chapter1" element={<Chapter1 />} />
        <Route path="/fact1" element={<Factorial />} />
        <Route path="/fibonaci1" element={<Fibonaci1 />} />
        <Route path="/memo" element={<BMI />} />
        <Route path="/rectangle" element={<Rectangle />} />
        <Route path="/armstrong" element={<Armstrong />} />
        <Route path="/arrayMising" element={<ArMising />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
