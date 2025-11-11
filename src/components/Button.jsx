import React from 'react'

function Button({children}) {
  return (
   <button className='btn btn-dark btn-sm me-3'>{children}</button>
  )
}

export default Button
