import React from 'react'
import DarkBtn from './DarkBtn'
import { Link } from 'react-router-dom'
import LightBtn from './LightBtn'

const Task3 = () => {
    return (
        <div>
            <div className="question">
                <h1>Redux qanday import qilinadi?</h1>
                <div className="answers">
                    <p>A. import Redux from "react"</p>
                    <p>B. npm i Redux</p>
                    <p>C. *import ( configureStore ) from "@reduxjs/toolkit"*</p>
                    <p>D. npm redux from react</p>
                </div>
                <DarkBtn name='Javobni Tasdiqlash'/>
                <Link to='/task4'><LightBtn title="Keyingi sahifaga o'tish"/></Link>
            </div>
        </div>
    )
}

export default Task3