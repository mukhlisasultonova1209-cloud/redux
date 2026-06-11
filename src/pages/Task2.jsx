import React from 'react'
import { Link } from 'react-router-dom'
import DarkBtn from './DarkBtn'
import LightBtn from './LightBtn'

const Task2 = () => {
    return (
        <div>
            <div className="question">
                <h1>Redux nima vazifani bajaradi?</h1>
                <div className="answers">
                    <p>A. *JavaScript ilovalarda state (holat)ni boshqarish uchun kutubxona*</p>
                    <p>B. HTML kod yozish</p>
                    <p>C. Web sahifaga dizayn berish</p>
                    <p>D. Server yaratish</p>
                </div>
                <DarkBtn name='Javobni Tasdiqlash'/>
                <Link to='/task3'><LightBtn title="Keyingi sahifaga o'tish"/></Link>
            </div>
        </div>
    )
}

export default Task2