import React from 'react'
import './FloatingAnimation.css'

const FloatingAnimation = ({ children, delay = 0, duration = 3 }) => {
  return (
    <div 
      className="floating-element"
      style={{
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`
      }}
    >
      {children}
    </div>
  )
}

export default FloatingAnimation

