import React from 'react'
import '../Index.scss'
import DarkBtn from '../pages/DarkBtn'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div className='container'>
      <nav>
        <div className="logo">Logo</div>
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Services</li>
          <li>Contact</li>
        </ul>
        <Link to='modal'><DarkBtn name='Kirish'/></Link>
      </nav>
    </div>
  )
}

export default Header