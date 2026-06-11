import React from 'react'
import { Link } from 'react-router-dom'
import DarkBtn from '../pages/DarkBtn'

const Banner = () => {
  return (
    <div className='container'>
      <div className="banner">
        <h1>Reduxda Testlar Yechish.</h1>
        <p>O'zingizni sinab ko'ring!</p>
        <Link to='task1'><DarkBtn name='Testni Boshlash'/></Link>
      </div>
    </div>
  )
}

export default Banner