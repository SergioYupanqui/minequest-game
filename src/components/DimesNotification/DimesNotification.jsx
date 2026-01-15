import React, { useEffect } from 'react'
import Icon from '../Icons/Icons'
import './DimesNotification.css'

const DimesNotification = ({ amount, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose()
    }, 2500)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="dimes-notification show">
      <div className="dimes-notification-content">
        <Icon name="money" size={30} color="var(--dark-gold)" />
        <div>
          <div>+{amount} DIMES</div>
          <div style={{ fontSize: '14px', fontWeight: 'normal' }}>¡Excelente!</div>
        </div>
      </div>
    </div>
  )
}

export default DimesNotification

