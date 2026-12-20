import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const Navbar = () => {

    const navigate = useNavigate();
    const location = useLocation();
    console.log(location)
    const handleLogin = () => {
        navigate("/welcome")

    }
    return (
        <div>
            <Link to="/" >Home</Link>
            <Link to="/contact" >Contact</Link>
            <Link to="/about" >About</Link>
            <Link to="/dashboard" >Dashboard</Link>
            <button onClick={handleLogin}>Login</button>
            <h4>Current Location {location.pathname}</h4>
        </div>
    )
}

export default Navbar