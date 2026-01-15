import React, { useEffect, useState } from 'react'
import Icon from '../Icons/Icons'
import './AchievementNotification.css'

const AchievementNotification = ({ achievement }) => {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false)
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <div className="achievement-notification show">
      <div className="achievement-notification-content">
        <Icon name={achievement.icon} size={40} color="var(--success-green)" />
        <div>
          <div style={{ fontSize: '18px' }}>
            <Icon name="trophy" size={18} color="var(--success-green)" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '6px' }} />
            ¡Logro Desbloqueado!
          </div>
          <div style={{ fontSize: '16px' }}>{achievement.name}</div>
        </div>
      </div>
    </div>
  )
}

export default AchievementNotification

