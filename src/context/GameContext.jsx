import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { levels } from '../data/levels'
import { achievements } from '../data/achievements'
import { rewards } from '../data/rewards'

const GameContext = createContext()

export const useGame = () => {
  const context = useContext(GameContext)
  if (!context) {
    throw new Error('useGame must be used within a GameProvider')
  }
  return context
}

export const GameProvider = ({ children }) => {
  const [gameState, setGameState] = useState({
    currentLevel: 1,
    totalDimes: 0,
    completedLevels: [],
    unlockedRewards: [],
    achievements: [],
    totalAnswers: 0,
    correctAnswers: 0,
    startTime: Date.now(),
    levelTimes: {},
    answerHistory: [],
    hintsUsed: 0,
    perfectLevels: [],
    streak: 0,
    bestStreak: 0
  })
  
  const [currentScreen, setCurrentScreen] = useState('start')
  const [showStatsModal, setShowStatsModal] = useState(false)

  // Cargar estado guardado
  useEffect(() => {
    const saved = localStorage.getItem('minequest_gameState')
    if (saved) {
      try {
        const savedState = JSON.parse(saved)
        // Asegurar que todas las propiedades existan con valores por defecto
        setGameState(prev => ({
          ...prev,
          ...savedState,
          startTime: savedState.startTime || Date.now(),
          levelTimes: savedState.levelTimes || {},
          answerHistory: savedState.answerHistory || [],
          hintsUsed: savedState.hintsUsed || 0,
          perfectLevels: savedState.perfectLevels || [],
          streak: savedState.streak || 0,
          bestStreak: savedState.bestStreak || 0
        }))
      } catch (error) {
        console.error('Error loading game state:', error)
      }
    }
  }, [])

  // Guardar estado
  const saveGameState = useCallback(() => {
    localStorage.setItem('minequest_gameState', JSON.stringify(gameState))
  }, [gameState])

  useEffect(() => {
    saveGameState()
  }, [gameState, saveGameState])

  // Verificar logros
  const checkAchievements = useCallback(() => {
    const newAchievements = achievements.filter(
      achievement => 
        !gameState.achievements.includes(achievement.id) && 
        achievement.condition(gameState)
    )
    
    if (newAchievements.length > 0) {
      setGameState(prev => ({
        ...prev,
        achievements: [...prev.achievements, ...newAchievements.map(a => a.id)]
      }))
      return newAchievements
    }
    return []
  }, [gameState.achievements, gameState.completedLevels, gameState.totalDimes, gameState.correctAnswers, gameState.unlockedRewards])

  // Agregar DIMES
  const addDimes = useCallback((amount) => {
    setGameState(prev => ({
      ...prev,
      totalDimes: prev.totalDimes + amount
    }))
  }, [])

  // Completar nivel
  const completeLevel = useCallback((levelId) => {
    setGameState(prev => {
      if (prev.completedLevels.includes(levelId)) {
        return prev
      }
      return {
        ...prev,
        completedLevels: [...prev.completedLevels, levelId]
      }
    })
  }, [])

  // Iniciar tiempo de nivel
  const startLevelTime = useCallback((levelId) => {
    setGameState(prev => ({
      ...prev,
      levelTimes: {
        ...prev.levelTimes,
        [levelId]: Date.now()
      }
    }))
  }, [])

  // Responder pregunta
  const answerQuestion = useCallback((isCorrect, dimesReward, levelId, timeSpent = 0, usedHint = false) => {
    setGameState(prev => {
      const newStreak = isCorrect ? prev.streak + 1 : 0
      const newBestStreak = newStreak > prev.bestStreak ? newStreak : prev.bestStreak
      
      return {
        ...prev,
        totalAnswers: prev.totalAnswers + 1,
        correctAnswers: isCorrect ? prev.correctAnswers + 1 : prev.correctAnswers,
        answerHistory: [
          ...prev.answerHistory,
          {
            levelId,
            isCorrect,
            timestamp: Date.now(),
            timeSpent,
            usedHint
          }
        ],
        streak: newStreak,
        bestStreak: newBestStreak,
        hintsUsed: usedHint ? prev.hintsUsed + 1 : prev.hintsUsed
      }
    })

    if (isCorrect) {
      addDimes(dimesReward)
      completeLevel(levelId)
      const newAchievements = checkAchievements()
      
      // Marcar nivel como perfecto si no usó hints
      if (!usedHint) {
        setGameState(prev => ({
          ...prev,
          perfectLevels: prev.perfectLevels.includes(levelId) 
            ? prev.perfectLevels 
            : [...prev.perfectLevels, levelId]
        }))
      }
      
      return { success: true, newAchievements }
    }
    return { success: false, newAchievements: [] }
  }, [addDimes, completeLevel, checkAchievements])

  // Canjear recompensa
  const redeemReward = useCallback((rewardId) => {
    const reward = rewards.find(r => r.id === rewardId)
    if (!reward) return false

    if (gameState.totalDimes >= reward.cost && !gameState.unlockedRewards.includes(rewardId)) {
      setGameState(prev => ({
        ...prev,
        totalDimes: prev.totalDimes - reward.cost,
        unlockedRewards: [...prev.unlockedRewards, rewardId]
      }))
      checkAchievements()
      return true
    }
    return false
  }, [gameState.totalDimes, gameState.unlockedRewards, checkAchievements])

  // Cambiar nivel
  const setCurrentLevel = useCallback((level) => {
    setGameState(prev => ({ ...prev, currentLevel: level }))
  }, [])

  // Reiniciar juego
  const resetGame = useCallback(() => {
    const newState = {
      currentLevel: 1,
      totalDimes: 0,
      completedLevels: [],
      unlockedRewards: [],
      achievements: [],
      totalAnswers: 0,
      correctAnswers: 0,
      startTime: Date.now(),
      levelTimes: {},
      answerHistory: [],
      hintsUsed: 0,
      perfectLevels: [],
      streak: 0,
      bestStreak: 0
    }
    setGameState(newState)
    localStorage.setItem('minequest_gameState', JSON.stringify(newState))
  }, [])

  // Calcular estadísticas avanzadas
  const getAdvancedStats = useCallback(() => {
    const accuracy = gameState.totalAnswers > 0 
      ? ((gameState.correctAnswers / gameState.totalAnswers) * 100).toFixed(1)
      : 0
    
    const averageTime = gameState.answerHistory.length > 0
      ? gameState.answerHistory.reduce((sum, ans) => sum + (ans.timeSpent || 0), 0) / gameState.answerHistory.length
      : 0

    const perfectLevelsCount = gameState.perfectLevels.length
    const hintsUsageRate = gameState.totalAnswers > 0
      ? ((gameState.hintsUsed / gameState.totalAnswers) * 100).toFixed(1)
      : 0

    return {
      accuracy: parseFloat(accuracy),
      averageTime: Math.round(averageTime),
      perfectLevelsCount,
      hintsUsageRate: parseFloat(hintsUsageRate),
      totalPlayTime: gameState.startTime 
        ? Math.round((Date.now() - gameState.startTime) / 1000)
        : 0
    }
  }, [gameState])

  const value = {
    gameState,
    currentScreen,
    setCurrentScreen,
    showStatsModal,
    setShowStatsModal,
    levels,
    achievements,
    rewards,
    answerQuestion,
    redeemReward,
    setCurrentLevel,
    resetGame,
    checkAchievements,
    addDimes,
    completeLevel,
    startLevelTime,
    getAdvancedStats
  }

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

