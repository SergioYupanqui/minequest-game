import React from 'react'
import './ShineEffect.css'

const ShineEffect = ({ children, className = '' }) => {
  return (
    <div className={`shine-container ${className}`}>
      {children}
      <div className="shine-overlay"></div>
    </div>
  )
}

export default ShineEffect

