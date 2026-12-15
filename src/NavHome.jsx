import { Link } from 'react-router-dom'

function NavHome() {
    return (
        <div style={{ fontFamily: 'sans-serif', padding: 40 }}>
            <h1>All Pages</h1>
            <ul style={{ lineHeight: 2 }}>
                <li><Link to="/App">App (User Form)</Link></li>
                <li><Link to="/form">Form</Link></li>
                <li><Link to="/home">Home (Rectangle Area)</Link></li>
                <li><Link to="/chapter1">Chapter 1 (Journal)</Link></li>
                <li><Link to="/fact1">Factorial</Link></li>
                <li><Link to="/fibonaci1">Fibonacci</Link></li>
                <li><Link to="/memo">BMI</Link></li>
                <li><Link to="/rectangle">Rectangle</Link></li>
                <li><Link to="/armstrong">Armstrong</Link></li>
                <li><Link to="/arrayMising">Missing no. in array</Link></li>
            </ul>
        </div>
    )
}

export default NavHome
