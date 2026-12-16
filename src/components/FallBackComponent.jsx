import React from 'react'
import error from './images/OopsTryAgain.png'
import './FallBackComponent.css'

function FallBackComponent() {
  return (
    <>
    <div className='FallBackParent'>
      <img src={error} alt="" />
    </div>
    </>
  )
}

export default FallBackComponent
