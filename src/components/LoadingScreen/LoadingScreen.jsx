import React from 'react'
import logoImage from '../../assets/logo.png'
import './LoadingScreen.css'

const LoadingScreen = () => {
  return (
    <div className="loading-screen">
      <div className="loading-content">
        <div className="loading-logo-container">
          <img src={logoImage} alt="MINEQUEST" className="loading-logo" />
        </div>
        <div className="loading-spinner">
          <div className="spinner-ring"></div>
        </div>
      </div>
    </div>
  )
}

export default LoadingScreen

