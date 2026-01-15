import React, { useState, useEffect } from 'react'
import { GameProvider } from './context/GameContext'
import StartScreen from './components/StartScreen/StartScreen'
import GameScreen from './components/GameScreen/GameScreen'
import RewardsScreen from './components/RewardsScreen/RewardsScreen'
import LoadingScreen from './components/LoadingScreen/LoadingScreen'
import { useGame } from './context/GameContext'
import './App.css'

function AppContent() {
  const { currentScreen, setCurrentScreen } = useGame()
  const [isLoading, setIsLoading] = useState(true)
  const [showLoading, setShowLoading] = useState(false)
  const [prevScreen, setPrevScreen] = useState(currentScreen)

  // Mostrar loading inicial
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  // Mostrar loading en cambios de pantalla
  useEffect(() => {
    if (prevScreen !== currentScreen && !isLoading) {
      setShowLoading(true)
      const timer = setTimeout(() => {
        setShowLoading(false)
        setPrevScreen(currentScreen)
      }, 1000)
      return () => clearTimeout(timer)
    }
    setPrevScreen(currentScreen)
  }, [currentScreen, prevScreen, isLoading])

  if (isLoading || showLoading) {
    return <LoadingScreen />
  }

  return (
    <>
      {currentScreen === 'start' && <StartScreen />}
      {(currentScreen === 'game' || currentScreen === 'certificate') && <GameScreen />}
      {currentScreen === 'rewards' && <RewardsScreen />}
    </>
  )
}

function App() {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  )
}

export default App

