import React from 'react'
import DarkBtn from './DarkBtn'
import LightBtn from './LightBtn'
import { Link } from 'react-router-dom'

const Task4 = () => {
    return (
        <div className='container'>
            <div className="question">
                <h1>Redux state management nima degani?</h1>
                <div className="answers">
                    <p>A. HTML sahifani chiroyli qilish usuli</p>
                    <p>B. *Ilovadagi ma’lumotlarni (state) saqlash va boshqarish tizimi*</p>
                    <p>C. Server yaratish texnologiyasi</p>
                    <p>D. CSS yozish qoidalari</p>
                </div>
                <DarkBtn name='Javobni Tasdiqlash'/>
                <Link to='/finish'><LightBtn title="TESTNI TUGATISH"/></Link>
            </div>
        </div>
    )
}

export default Task4