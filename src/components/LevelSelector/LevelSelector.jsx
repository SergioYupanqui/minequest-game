import React from 'react'
import { useGame } from '../../context/GameContext'
import Icon from '../Icons/Icons'
import './LevelSelector.css'

const LevelSelector = ({ onClose, onSelectLevel }) => {
  const { gameState, levels, setCurrentLevel } = useGame()

  const handleLevelSelect = (levelId) => {
    setCurrentLevel(levelId)
    if (onSelectLevel) {
      onSelectLevel(levelId)
    }
    if (onClose) {
      onClose()
    }
  }

  const getLevelStatus = (level) => {
    const isCompleted = gameState.completedLevels.includes(level.id)
    const isCurrent = gameState.currentLevel === level.id
    const isLocked = level.id > 1 && !gameState.completedLevels.includes(level.id - 1)
    
    if (isCurrent) return { status: 'current', label: 'Actual', icon: 'target' }
    if (isCompleted) return { status: 'completed', label: 'Completado', icon: 'check' }
    if (isLocked) return { status: 'locked', label: 'Bloqueado', icon: 'lock' }
    return { status: 'available', label: 'Disponible', icon: 'game' }
  }

  return (
    <div className="level-selector-container">
      <div className="level-selector-header">
        <Icon name="game" size={28} color="var(--primary-brown)" />
        <h2>Seleccionar Nivel</h2>
        {onClose && (
          <button className="close-selector" onClick={onClose}>
            <Icon name="cross" size={24} color="var(--text-light)" />
          </button>
        )}
      </div>

      <div className="level-selector-info">
        <div className="info-item">
          <Icon name="target" size={18} color="var(--success-green)" />
          <span>Completados: {gameState.completedLevels.length}/{levels.length}</span>
        </div>
        <div className="info-item">
          <Icon name="game" size={18} color="var(--primary-brown)" />
          <span>Nivel Actual: {gameState.currentLevel}</span>
        </div>
      </div>

      <div className="levels-grid">
        {levels.map((level) => {
          const levelStatus = getLevelStatus(level)
          const canSelect = levelStatus.status !== 'locked'

          return (
            <div
              key={level.id}
              className={`level-card ${levelStatus.status} ${canSelect ? 'clickable' : ''}`}
              onClick={() => canSelect && handleLevelSelect(level.id)}
              title={levelStatus.status === 'locked' ? 'Completa el nivel anterior para desbloquear' : `Nivel ${level.id}: ${level.title}`}
            >
              <div className="level-card-header">
                <div className="level-number">Nivel {level.id}</div>
                <div className={`level-status-badge ${levelStatus.status}`}>
                  <Icon name={levelStatus.icon} size={16} color={
                    levelStatus.status === 'completed' ? 'var(--success-green)' :
                    levelStatus.status === 'current' ? 'var(--dark-gold)' :
                    levelStatus.status === 'locked' ? 'var(--text-light)' :
                    'var(--primary-brown)'
                  } />
                  <span>{levelStatus.label}</span>
                </div>
              </div>
              
              <div className="level-card-title">{level.title}</div>
              
              <div className="level-card-footer">
                <div className="level-reward">
                  <Icon name="money" size={14} color="var(--dark-gold)" />
                  <span>{level.dimesReward} DIMES</span>
                </div>
                {levelStatus.status === 'completed' && (
                  <div className="level-perfect">
                    {gameState.perfectLevels.includes(level.id) && (
                      <Icon name="star" size={14} color="var(--dark-gold)" />
                    )}
                  </div>
                )}
              </div>

              {levelStatus.status === 'locked' && (
                <div className="level-lock-overlay">
                  <Icon name="lock" size={32} color="var(--text-light)" />
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="level-selector-footer">
        <button onClick={onClose} className="btn btn-outline">
          Cerrar
        </button>
      </div>
    </div>
  )
}

export default LevelSelector

