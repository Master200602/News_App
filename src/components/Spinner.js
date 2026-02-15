import React from 'react'
import Ghost from './Ghost.gif'

const Spinner = () => {
  return (
    <div className="spinner-container">
      <img src={Ghost} alt="Loading..." style={{ width: '50px' }} />
    </div>
  )
}

export default Spinner
