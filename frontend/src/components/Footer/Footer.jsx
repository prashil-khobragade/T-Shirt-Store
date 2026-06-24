import React from 'react'
import './Footer.css'
import logo from "../Assets/logo2.jpg";
import whatsapp_logo from '..//Assets/whatsapp-logo.jpg'
import insta_logo from '..//Assets/insta-logo.jpg'
import facebook_logo from '..//Assets/Facebook-logo.jpg'


const Footer = () => {
  return (
    <div className='footer'>
      <div className='footer-logo'>
        <img src={logo}/>
        <p>T-SHIRT STORE</p>

      </div>
      <div>
        <ul className='footer-links'>
            <li>Company</li>
            <li>Products</li>
            <li>Offices</li>
            <li>About</li>
            <li>Contact</li>
        </ul>
        <div className='footer-social-icons'>
            <div className='footer-icons-container'>
                <img src={whatsapp_logo} alt=''/>
            </div>
            <div className='footer-icons-container'>
                <img src={insta_logo} alt=''/>
            </div>
            <div className='footer-icons-container'>
                <img src={facebook_logo} alt=''/>
            </div>
        </div>
        <div className='footer-copyright'>
            <hr/>
            <p> Copyright @ 2025 - All Right Reserved.</p>
        </div>
      </div>
    </div>
  )
}

export default Footer
