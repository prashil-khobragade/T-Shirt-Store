import React from 'react'
import './Navbar.css'
import navlogo from "../../assets/logo2.jpg"
import navProfile from "../../assets/nav-profile.png"

const Navbar = () => {
  return (
    <div className="navbar">
    <div className="nav-logo">
            <img src={navlogo} alt="" className='nav-logo' />
            <p>T-SHIRTS STORE <br/>ADMIN PANEL</p>
          </div>
            <img src={navProfile} className='nav-profile'/>
    </div>
  )
}

export default Navbar
