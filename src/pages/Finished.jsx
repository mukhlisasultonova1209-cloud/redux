import React from 'react'
import { Link } from 'react-router-dom'

const Finished = () => {
  
  return (
    <div className='container'>
      <div className="finish">
        <h1>Test Yakunlandi :)</h1>
        <p>Sizning natijangiz:</p>
        <div className="result">
          <div>
            <p>3.12s</p>
          </div>
          <div>
            <p className='result'>3 ta to'g'ri javob</p>
          </div>
        </div>
        <Link to='/'><button className='dark'>Bosh sahifaga qaytish</button></Link>
      </div>
    </div>
  )
}

export default Finished