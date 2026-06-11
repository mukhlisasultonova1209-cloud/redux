import React from 'react'
import LightBtn from './LightBtn'
import DarkBtn from './DarkBtn'
import { Link } from 'react-router-dom'

const Task1 = () => {
    return (
            <div className="question">
                <h1>Redux nima?</h1>
                <div className="answers">
                    <p>A. Komponentlarni stillash kutubxonasi</p>
                    <p>B. Server yaratish uchun backend framework</p>
                    <p>C. *Ilovalarda State Managment*</p>
                    <p>D. HTML elementlarini yaratish uchun til</p>
                </div>
                <DarkBtn name='Javobni Tasdiqlash'/>
                <Link to='/task2'><LightBtn title="Keyingi sahifaga o'tish"/></Link>
            </div>
    )
}

export default Task1