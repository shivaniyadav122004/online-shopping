import React from 'react'
import'./Footer.css'
import logo from '../Assets/shopper.png'
import insta_logo from '../Assets/insta_logo.png'
import pinterest_logo from '../Assets/pinterest_logo.png'
import whatsapp_logo from '../Assets/whatsapp_logo.png'

const Footer = () => {
  return (
    <div className='footer'>
      <div className='footer-logo'>
        <img src={logo} alt="" height="100" width="100"/>
        <p>SHOPPER</p>
      </div>
      <ul className='footer-link'>
        <li>Company</li>
        <li>Products</li>
        <li>Offices</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
      <div className='footer-social-icon'>
        <div className='footer-icons-container'>
          <img src={insta_logo} alt="" height="80" width="80" />
        </div>
        <div className='footer-icons-container'>
          <img src={whatsapp_logo} alt=""height="80" width="80" />
        </div>
        <div className='footer-icons-container'>
          <img src={pinterest_logo} alt="" height="80" width="80"/>
        </div>
      </div>
      <div className="footer-copyright">
        <hr/>
        <p>Copyright @2024- all right reserved.</p>
      </div>
    </div>
  )
}

export default Footer