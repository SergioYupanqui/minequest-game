import React, { useState, useEffect } from 'react'
import { useGame } from '../../context/GameContext'
import Icon from '../Icons/Icons'
import Hint from '../Hint/Hint'
import MatchChallenge from '../ChallengeTypes/MatchChallenge'
import OrderChallenge from '../ChallengeTypes/OrderChallenge'
import TrueFalseChallenge from '../ChallengeTypes/TrueFalseChallenge'
import './LevelContent.css'

const LevelContent = ({ level, onAnswer }) => {
  const { gameState, answerQuestion, setCurrentLevel, levels, resetGame, setShowStatsModal, startLevelTime, setCurrentScreen } = useGame()
  const [selectedOption, setSelectedOption] = useState(null)
  const [showExplanation, setShowExplanation] = useState(false)
  const [answered, setAnswered] = useState(false)
  const [usedHint, setUsedHint] = useState(false)
  const [levelStartTime] = useState(Date.now())
  const isCompleted = gameState.completedLevels.includes(level.id)

  useEffect(() => {
    startLevelTime(level.id)
  }, [level.id, startLevelTime])

  const handleOptionClick = (option) => {
    if (answered) return

    setSelectedOption(option)
    setAnswered(true)

    const timeSpent = Math.round((Date.now() - levelStartTime) / 1000)
    const result = answerQuestion(option.correct, level.dimesReward, level.id, timeSpent, usedHint)
    
    // Mostrar explicación después de la animación
    setTimeout(() => {
      setShowExplanation(true)
      if (result.success && result.newAchievements) {
        onAnswer({ 
          success: true, 
          dimesEarned: level.dimesReward,
          newAchievements: result.newAchievements 
        })
      } else {
        onAnswer({ success: false })
      }
    }, 800)
  }

  const handleNextLevel = () => {
    if (gameState.currentLevel < levels.length) {
      setCurrentLevel(gameState.currentLevel + 1)
      setSelectedOption(null)
      setShowExplanation(false)
      setAnswered(false)
      setUsedHint(false)
      // Resetear el estado del nivel para el nuevo nivel
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      // Si completó todos los niveles, ir a recompensas
      setCurrentScreen('rewards')
    }
  }

  const handleRestart = () => {
    if (window.confirm('¿Estás seguro de que deseas reiniciar el juego? Perderás todo tu progreso.')) {
      resetGame()
      setSelectedOption(null)
      setShowExplanation(false)
      setAnswered(false)
    }
  }

  const progressPercent = isCompleted ? 100 : 0

  return (
    <div className="level-content">
      <div className="level-info">
        <h2>
          <Icon name="game" size={20} color="var(--primary-brown)" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '8px' }} />
          Nivel {level.id}: {level.title}
        </h2>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
      </div>

      <div className="character-dialogue">
        <div className="dialogue-avatar">
          <Icon name="helmet" size={44} color="var(--primary-brown)" />
        </div>
        <div className="dialogue-text">
          {level.dialogue}
        </div>
      </div>

      <div className="game-scenario">
        <div className="mine-entrance">
          <div className="mine-frame">
            <Icon name="pickaxe" size={80} color="var(--primary-brown)" />
          </div>
          <div className="mine-tunnel"></div>
        </div>
        <div className="scenario-elements">
          {level.scenario.elements.map((element, idx) => (
            <div key={idx} className="scenario-element">
              <div className="scenario-element-icon">
                <Icon name={element.icon} size={36} color="var(--primary-brown)" />
              </div>
              <div className="scenario-element-name">{element.name}</div>
              <div className="scenario-element-desc">{element.description}</div>
            </div>
          ))}
        </div>
      </div>

              <div className="challenge-section">
                {level.challenge.type === 'match' ? (
                  <MatchChallenge
                    challenge={level.challenge}
                    onComplete={(isCorrect, reward) => {
                      const timeSpent = Math.round((Date.now() - levelStartTime) / 1000)
                      const result = answerQuestion(isCorrect, reward || level.dimesReward, level.id, timeSpent, usedHint)
                      setAnswered(true)
                      setTimeout(() => {
                        setShowExplanation(true)
                        if (result.success && result.newAchievements) {
                          onAnswer({ 
                            success: true, 
                            dimesEarned: reward || level.dimesReward,
                            newAchievements: result.newAchievements 
                          })
                        } else {
                          onAnswer({ success: false })
                        }
                      }, 800)
                    }}
                    disabled={answered}
                  />
                ) : level.challenge.type === 'order' ? (
                  <OrderChallenge
                    challenge={level.challenge}
                    onComplete={(isCorrect, reward) => {
                      const timeSpent = Math.round((Date.now() - levelStartTime) / 1000)
                      const result = answerQuestion(isCorrect, reward || level.dimesReward, level.id, timeSpent, usedHint)
                      setAnswered(true)
                      setTimeout(() => {
                        setShowExplanation(true)
                        if (result.success && result.newAchievements) {
                          onAnswer({ 
                            success: true, 
                            dimesEarned: reward || level.dimesReward,
                            newAchievements: result.newAchievements 
                          })
                        } else {
                          onAnswer({ success: false })
                        }
                      }, 800)
                    }}
                    disabled={answered}
                  />
                ) : level.challenge.type === 'truefalse' ? (
                  <TrueFalseChallenge
                    challenge={level.challenge}
                    onComplete={(isCorrect, reward) => {
                      const timeSpent = Math.round((Date.now() - levelStartTime) / 1000)
                      const result = answerQuestion(isCorrect, reward || level.dimesReward, level.id, timeSpent, usedHint)
                      setAnswered(true)
                      setTimeout(() => {
                        setShowExplanation(true)
                        if (result.success && result.newAchievements) {
                          onAnswer({ 
                            success: true, 
                            dimesEarned: reward || level.dimesReward,
                            newAchievements: result.newAchievements 
                          })
                        } else {
                          onAnswer({ success: false })
                        }
                      }, 800)
                    }}
                    disabled={answered}
                  />
                ) : (
                  <>
                    <h3>{level.challenge.question}</h3>
                    {!answered && (
                      <Hint level={level} onUseHint={() => setUsedHint(true)} />
                    )}
                    <div className="options-container">
                      {level.challenge.options.map((option, idx) => {
                        const isSelected = selectedOption === option
                        const isCorrect = option.correct
                        const showCorrect = answered && isCorrect
                        
                        return (
                          <button
                            key={idx}
                            className={`option-btn ${
                              isSelected 
                                ? (isCorrect ? 'correct' : 'incorrect')
                                : showCorrect 
                                  ? 'correct' 
                                  : ''
                            }`}
                            onClick={() => handleOptionClick(option)}
                            disabled={answered}
                          >
                            {option.text}
                          </button>
                        )
                      })}
                    </div>
                  </>
                )}
      </div>

      {showExplanation && (
        <div className="educational-info active">
          <h4>
            <Icon name="learn" size={18} color="var(--success-green)" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '6px' }} />
            ¡Aprendiste algo nuevo!
          </h4>
          <p>{level.challenge.explanation}</p>
        </div>
      )}

      {showExplanation && (
        <div className="game-actions">
          {isCompleted && (
            <>
              {gameState.currentLevel < levels.length ? (
                <button onClick={handleNextLevel} className="btn btn-primary">
                  <Icon name="arrow-right" size={18} color="var(--bg-card)" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '8px' }} />
                  Siguiente Nivel
                </button>
              ) : (
                <button
                  onClick={() => setCurrentScreen('rewards')}
                  className="btn btn-primary"
                >
                  <Icon name="trophy" size={18} color="var(--bg-card)" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '8px' }} />
                  Ver Recompensas
                </button>
              )}
            </>
          )}
          {!isCompleted && answered && (
            <button 
              onClick={() => {
                setSelectedOption(null)
                setShowExplanation(false)
                setAnswered(false)
                setUsedHint(false)
              }} 
              className="btn btn-secondary"
            >
              <Icon name="restart" size={18} color="var(--primary-brown)" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '8px' }} />
              Intentar de Nuevo
            </button>
          )}
          <button onClick={() => setShowStatsModal(true)} className="btn btn-outline">
            <Icon name="stats" size={18} color="var(--text-medium)" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '6px' }} />
            Estadísticas
          </button>
          <button onClick={handleRestart} className="btn btn-outline">
            <Icon name="restart" size={18} color="var(--text-medium)" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '6px' }} />
            Reiniciar
          </button>
        </div>
      )}
    </div>
  )
}

export default LevelContent

