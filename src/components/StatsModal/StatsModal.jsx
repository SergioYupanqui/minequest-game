import React from 'react'
import { useGame } from '../../context/GameContext'
import Icon from '../Icons/Icons'
import './StatsModal.css'

const formatTime = (seconds) => {
  if (!seconds) return '0s'
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  if (mins > 0) {
    return `${mins}m ${secs}s`
  }
  return `${secs}s`
}

const StatsModal = () => {
  const { showStatsModal, setShowStatsModal, gameState, achievements, getAdvancedStats } = useGame()
  const advancedStats = getAdvancedStats()

  if (!showStatsModal) return null

  const unlockedAchievements = achievements.filter(a => 
    gameState.achievements.includes(a.id)
  )

  return (
    <div className="modal active" onClick={() => setShowStatsModal(false)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <span className="close-modal" onClick={() => setShowStatsModal(false)}>
          &times;
        </span>
        <h2>
          <Icon name="target" size={20} color="var(--primary-brown)" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '8px' }} />
          Estadísticas del Juego
        </h2>
                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-icon">
                      <Icon name="target" size={36} color="var(--primary-brown)" />
                    </div>
                    <div className="stat-value">{gameState.completedLevels.length}</div>
                    <div className="stat-label">Niveles Completados</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon">
                      <Icon name="money" size={36} color="var(--primary-brown)" />
                    </div>
                    <div className="stat-value">{gameState.totalDimes}</div>
                    <div className="stat-label">Total DIMES</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon">
                      <Icon name="trophy" size={36} color="var(--primary-brown)" />
                    </div>
                    <div className="stat-value">{gameState.unlockedRewards.length}</div>
                    <div className="stat-label">Recompensas Desbloqueadas</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon">
                      <Icon name="star" size={36} color="var(--primary-brown)" />
                    </div>
                    <div className="stat-value">{gameState.achievements.length}</div>
                    <div className="stat-label">Logros Obtenidos</div>
                  </div>
                </div>

                <div className="advanced-stats-section">
                  <h3>
                    <Icon name="target" size={20} color="var(--primary-brown)" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '8px' }} />
                    Estadísticas Avanzadas
                  </h3>
                  <div className="advanced-stats-grid">
                    <div className="advanced-stat-card">
                      <div className="advanced-stat-label">Precisión</div>
                      <div className="advanced-stat-value">{advancedStats.accuracy}%</div>
                      <div className="advanced-stat-bar">
                        <div 
                          className="advanced-stat-bar-fill" 
                          style={{ width: `${advancedStats.accuracy}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="advanced-stat-card">
                      <div className="advanced-stat-label">Racha Actual</div>
                      <div className="advanced-stat-value">{gameState.streak}</div>
                    </div>
                    <div className="advanced-stat-card">
                      <div className="advanced-stat-label">Mejor Racha</div>
                      <div className="advanced-stat-value">{gameState.bestStreak}</div>
                    </div>
                    <div className="advanced-stat-card">
                      <div className="advanced-stat-label">Niveles Perfectos</div>
                      <div className="advanced-stat-value">{advancedStats.perfectLevelsCount}</div>
                    </div>
                    <div className="advanced-stat-card">
                      <div className="advanced-stat-label">Pistas Usadas</div>
                      <div className="advanced-stat-value">{gameState.hintsUsed}</div>
                    </div>
                    <div className="advanced-stat-card">
                      <div className="advanced-stat-label">Tiempo Total</div>
                      <div className="advanced-stat-value">{formatTime(advancedStats.totalPlayTime)}</div>
                    </div>
                  </div>
                </div>

                <div className="achievements-section">
                  <h3>
                    <Icon name="trophy" size={20} color="var(--primary-brown)" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '8px' }} />
                    Logros
                  </h3>
          <div className="achievements-list">
            {achievements.map((achievement) => {
              const isUnlocked = gameState.achievements.includes(achievement.id)
              return (
                <div 
                  key={achievement.id}
                  className={`achievement-item ${isUnlocked ? 'unlocked' : 'achievement-locked'}`}
                >
                  <div className="achievement-icon">
                    <Icon name={achievement.icon} size={36} color={isUnlocked ? "var(--success-green)" : "var(--text-light)"} />
                  </div>
                  <div className="achievement-info">
                    <div className="achievement-name">{achievement.name}</div>
                    <div className="achievement-description">{achievement.description}</div>
                  </div>
                  {isUnlocked ? (
                    <Icon name="check" size={24} color="var(--success-green)" />
                  ) : (
                    <Icon name="lock" size={24} color="var(--text-light)" style={{ opacity: 0.3 }} />
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default StatsModal

