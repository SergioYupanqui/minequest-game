import React from 'react'
import { useGame } from '../../context/GameContext'
import Icon from '../Icons/Icons'
import './Ranking.css'

const Ranking = () => {
  const { gameState, levels } = useGame()

  // Calcular puntaje total basado en múltiples factores
  const calculateScore = () => {
    const baseScore = gameState.totalDimes * 10 // DIMES como base
    const levelBonus = gameState.completedLevels.length * 100 // Bonus por nivel completado
    const accuracyBonus = gameState.totalAnswers > 0 
      ? (gameState.correctAnswers / gameState.totalAnswers) * 500 
      : 0 // Bonus por precisión
    const streakBonus = gameState.bestStreak * 50 // Bonus por racha
    const perfectLevelsBonus = gameState.perfectLevels.length * 75 // Bonus por niveles perfectos
    const achievementsBonus = gameState.achievements.length * 30 // Bonus por logros
    
    // Penalización por usar pistas
    const hintsPenalty = gameState.hintsUsed * 5
    
    return Math.max(0, baseScore + levelBonus + accuracyBonus + streakBonus + perfectLevelsBonus + achievementsBonus - hintsPenalty)
  }

  const totalScore = calculateScore()
  
  // Determinar rango basado en el puntaje
  const getRank = () => {
    const maxPossibleScore = (levels.length * 100) + (levels.length * 100) + 500 + (levels.length * 50) + (levels.length * 75) + (12 * 30)
    const percentage = (totalScore / maxPossibleScore) * 100
    
    if (percentage >= 90) return { name: 'Maestro Minero', icon: 'trophy', color: 'var(--dark-gold)' }
    if (percentage >= 75) return { name: 'Experto Minero', icon: 'star', color: 'var(--gold-color)' }
    if (percentage >= 60) return { name: 'Explorador Avanzado', icon: 'target', color: 'var(--accent-orange)' }
    if (percentage >= 45) return { name: 'Explorador Intermedio', icon: 'game', color: 'var(--success-green)' }
    if (percentage >= 30) return { name: 'Explorador Novato', icon: 'helmet', color: 'var(--text-medium)' }
    return { name: 'Aprendiz', icon: 'learn', color: 'var(--text-light)' }
  }

  const rank = getRank()

  // Calcular posición estimada (simulado, en producción vendría de un servidor)
  const estimatedPosition = () => {
    // Simulación: basado en el puntaje, estimamos una posición
    // En producción, esto vendría de comparar con otros jugadores
    const basePosition = Math.floor(totalScore / 100)
    return Math.max(1, 1000 - basePosition)
  }

  const position = estimatedPosition()

  return (
    <div className="ranking-container">
      <div className="ranking-header">
        <Icon name="trophy" size={32} color="var(--dark-gold)" />
        <h2>Ranking</h2>
      </div>
      
      <div className="ranking-main">
        <div className="rank-badge">
          <div className="rank-icon-large">
            <Icon name={rank.icon} size={64} color={rank.color} />
          </div>
          <div className="rank-name">{rank.name}</div>
          <div className="rank-score">{totalScore.toLocaleString()} pts</div>
        </div>

        <div className="ranking-stats">
          <div className="ranking-stat-item">
            <div className="stat-label">
              <Icon name="target" size={20} color="var(--primary-brown)" />
              Posición Estimada
            </div>
            <div className="stat-value">#{position}</div>
          </div>
          
          <div className="ranking-stat-item">
            <div className="stat-label">
              <Icon name="money" size={20} color="var(--dark-gold)" />
              DIMES Totales
            </div>
            <div className="stat-value">{gameState.totalDimes}</div>
          </div>
          
          <div className="ranking-stat-item">
            <div className="stat-label">
              <Icon name="target" size={20} color="var(--success-green)" />
              Niveles Completados
            </div>
            <div className="stat-value">{gameState.completedLevels.length}/{levels.length}</div>
          </div>
          
          <div className="ranking-stat-item">
            <div className="stat-label">
              <Icon name="accuracy" size={20} color="var(--primary-brown)" />
              Precisión
            </div>
            <div className="stat-value">
              {gameState.totalAnswers > 0 
                ? ((gameState.correctAnswers / gameState.totalAnswers) * 100).toFixed(1) 
                : 0}%
            </div>
          </div>
          
          <div className="ranking-stat-item">
            <div className="stat-label">
              <Icon name="streak" size={20} color="var(--accent-orange)" />
              Mejor Racha
            </div>
            <div className="stat-value">{gameState.bestStreak}</div>
          </div>
          
          <div className="ranking-stat-item">
            <div className="stat-label">
              <Icon name="star" size={20} color="var(--dark-gold)" />
              Niveles Perfectos
            </div>
            <div className="stat-value">{gameState.perfectLevels.length}</div>
          </div>
        </div>

        <div className="ranking-breakdown">
          <h3>Desglose de Puntaje</h3>
          <div className="breakdown-item">
            <span>DIMES obtenidos:</span>
            <span>+{(gameState.totalDimes * 10).toLocaleString()} pts</span>
          </div>
          <div className="breakdown-item">
            <span>Niveles completados:</span>
            <span>+{(gameState.completedLevels.length * 100).toLocaleString()} pts</span>
          </div>
          <div className="breakdown-item">
            <span>Bonus por precisión:</span>
            <span>+{gameState.totalAnswers > 0 ? Math.round((gameState.correctAnswers / gameState.totalAnswers) * 500) : 0} pts</span>
          </div>
          <div className="breakdown-item">
            <span>Bonus por racha:</span>
            <span>+{(gameState.bestStreak * 50).toLocaleString()} pts</span>
          </div>
          <div className="breakdown-item">
            <span>Niveles perfectos:</span>
            <span>+{(gameState.perfectLevels.length * 75).toLocaleString()} pts</span>
          </div>
          <div className="breakdown-item">
            <span>Logros desbloqueados:</span>
            <span>+{(gameState.achievements.length * 30).toLocaleString()} pts</span>
          </div>
          {gameState.hintsUsed > 0 && (
            <div className="breakdown-item penalty">
              <span>Penalización por pistas:</span>
              <span>-{(gameState.hintsUsed * 5).toLocaleString()} pts</span>
            </div>
          )}
          <div className="breakdown-total">
            <span>Puntaje Total:</span>
            <span>{totalScore.toLocaleString()} pts</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Ranking

