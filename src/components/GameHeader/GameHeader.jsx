import React, { useState } from 'react'
import { useGame } from '../../context/GameContext'
import logoImage from '../../assets/logo.png'
import Icon from '../Icons/Icons'
import RankingModal from '../RankingModal/RankingModal'
import LevelSelectorModal from '../LevelSelectorModal/LevelSelectorModal'
import ProjectInfoModal from '../ProjectInfoModal/ProjectInfoModal'
import NavigationMenu from '../NavigationMenu/NavigationMenu'
import './GameHeader.css'

const GameHeader = () => {
  const { gameState, setCurrentScreen, levels } = useGame()
  const [showRanking, setShowRanking] = useState(false)
  const [showLevelSelector, setShowLevelSelector] = useState(false)
  const [showProjectInfo, setShowProjectInfo] = useState(false)

  // Calcular puntaje rápido para mostrar en el header
  const calculateQuickScore = () => {
    const baseScore = gameState.totalDimes * 10
    const levelBonus = gameState.completedLevels.length * 100
    const accuracyBonus = gameState.totalAnswers > 0 
      ? (gameState.correctAnswers / gameState.totalAnswers) * 500 
      : 0
    const streakBonus = gameState.bestStreak * 50
    const perfectLevelsBonus = gameState.perfectLevels.length * 75
    const achievementsBonus = gameState.achievements.length * 30
    const hintsPenalty = gameState.hintsUsed * 5
    return Math.max(0, baseScore + levelBonus + accuracyBonus + streakBonus + perfectLevelsBonus + achievementsBonus - hintsPenalty)
  }

  const quickScore = calculateQuickScore()

  return (
    <>
      <header className="game-header">
        <div className="header-left">
          <NavigationMenu />
          <img src={logoImage} alt="MINEQUEST" className="logo-small" />
        </div>
        <div className="header-center">
          <div 
            className="level-indicator clickable"
            onClick={() => setShowLevelSelector(true)}
            title="Seleccionar nivel"
          >
            Nivel <span>{gameState.currentLevel}</span> / {levels.length}
            <Icon name="arrow-down" size={14} color="var(--primary-brown)" style={{ marginLeft: '6px', display: 'inline-block', verticalAlign: 'middle' }} />
          </div>
        </div>
        <div className="header-right">
          <div 
            className="ranking-counter" 
            onClick={() => setShowRanking(true)}
            title="Ver ranking"
          >
            <span className="ranking-icon">
              <Icon name="trophy" size={18} color="var(--dark-gold)" />
            </span>
            <span>{quickScore.toLocaleString()}</span>
          </div>
          <div 
            className="dimes-counter" 
            onClick={() => {
              setCurrentScreen('rewards')
            }}
            title="Ver recompensas"
          >
            <span className="dimes-icon">
              <Icon name="money" size={20} color="var(--dark-gold)" />
            </span>
            <span>{gameState.totalDimes}</span> DIMES
          </div>
        </div>
      </header>
      {showRanking && <RankingModal onClose={() => setShowRanking(false)} />}
      {showLevelSelector && (
        <LevelSelectorModal 
          onClose={() => setShowLevelSelector(false)}
          onSelectLevel={() => setShowLevelSelector(false)}
        />
      )}
      {showProjectInfo && (
        <ProjectInfoModal onClose={() => setShowProjectInfo(false)} />
      )}
    </>
  )
}

export default GameHeader

