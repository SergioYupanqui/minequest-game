import React, { useState, useEffect } from 'react'
import { useGame } from '../../context/GameContext'
import GameHeader from '../GameHeader/GameHeader'
import LevelContent from '../LevelContent/LevelContent'
import StatsModal from '../StatsModal/StatsModal'
import Particles from '../Particles/Particles'
import DimesNotification from '../DimesNotification/DimesNotification'
import AchievementNotification from '../AchievementNotification/AchievementNotification'
import Certificate from '../Certificate/Certificate'
import Icon from '../Icons/Icons'
import './GameScreen.css'

const GameScreen = () => {
  const { gameState, levels, setCurrentScreen, setShowStatsModal, currentScreen } = useGame()
  const [showNotification, setShowNotification] = useState(null)
  const [newAchievements, setNewAchievements] = useState([])
  const [showParticles, setShowParticles] = useState(false)

  const currentLevelData = levels.find(l => l.id === gameState.currentLevel)

  useEffect(() => {
    if (newAchievements.length > 0) {
      const timer = setTimeout(() => {
        setNewAchievements([])
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [newAchievements])

  const handleAnswer = (result) => {
    if (result.dimesEarned) {
      setShowNotification(result.dimesEarned)
      setShowParticles(true)
      setTimeout(() => setShowParticles(false), 2000)
    }
    if (result.newAchievements?.length > 0) {
      setNewAchievements(result.newAchievements)
    }
  }

  if (!currentLevelData) {
    const allLevelsCompleted = gameState.completedLevels.length >= levels.length
    
    if (allLevelsCompleted && currentScreen === 'certificate') {
      return (
        <div className="game-screen">
          <Certificate />
          <div className="completion-actions">
            <button 
              onClick={() => setCurrentScreen('rewards')} 
              className="btn btn-primary"
            >
              Ver Recompensas
            </button>
            <button 
              onClick={() => setShowStatsModal(true)} 
              className="btn btn-outline"
            >
              Ver Estadísticas
            </button>
            <button 
              onClick={() => setCurrentScreen('game')} 
              className="btn btn-outline"
            >
              Volver al Juego
            </button>
          </div>
        </div>
      )
    }
    
    if (allLevelsCompleted) {
      return (
        <div className="game-screen">
          <div className="completion-message">
            <div className="celebration-icon">
              <Icon name="celebration" size={72} color="var(--dark-gold)" />
            </div>
            <h2>¡Felicitaciones!</h2>
            <p>¡Increíble! Has completado todos los niveles de Minequest. 
              Has aprendido muchísimo sobre la importancia de la minería legal en Perú. 
              ¡Eres un verdadero experto!</p>
            <div className="dimes-summary">
              Total DIMES acumulados: {gameState.totalDimes}
            </div>
            <div className="completion-actions">
              <button 
                onClick={() => setCurrentScreen('rewards')} 
                className="btn btn-primary"
              >
                Ver Recompensas
              </button>
              <button 
                onClick={() => setCurrentScreen('certificate')} 
                className="btn btn-outline"
              >
                Ver Certificado
              </button>
            </div>
          </div>
        </div>
      )
    }
    
    return null
  }

  return (
    <div className="game-screen">
      <GameHeader />
      <main className="game-main">
        <LevelContent 
          level={currentLevelData}
          onAnswer={handleAnswer}
        />
      </main>
      <StatsModal />
      {showParticles && <Particles trigger={showParticles} />}
      {showNotification && (
        <DimesNotification 
          amount={showNotification} 
          onClose={() => setShowNotification(null)} 
        />
      )}
      {newAchievements.map((achievement, idx) => (
        <AchievementNotification 
          key={achievement.id || idx}
          achievement={achievement}
        />
      ))}
    </div>
  )
}

export default GameScreen

