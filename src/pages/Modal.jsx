import React from 'react'

const Modal = () => {
  return (
    <div className='container'>
      <div className="bg"></div>
      <div className="modal">
        <h3>Ro'yxatdan O'ting</h3>
        <label htmlFor="ism">Ismingizni kiriting</label>
        <input id='ism' placeholder='Ismingiz' type="text" />

        <label htmlFor="ism">Familyangizni kiriting</label>
        <input id='familya' placeholder='Familyangiz' type="text" />

        <label htmlFor="ism">Telefon raqamingizni kiriting</label>
        <input id='ism' placeholder='Telefoningizni kiriting' type="text" />

        <label htmlFor="ism">Uy manzilingizni kiriting</label>
        <input id='ism' placeholder='Uy manzilingiz' type="text" />
      </div>
    </div>
  )
}

export default Modal