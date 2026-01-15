import React, { useState } from 'react'
import { useGame } from '../../context/GameContext'
import logoImage from '../../assets/logo.png'
import titleImage from '../../assets/titulo.png'
import Icon from '../Icons/Icons'
import ProjectInfoModal from '../ProjectInfoModal/ProjectInfoModal'
import './StartScreen.css'

const StartScreen = () => {
  const { setCurrentScreen } = useGame()
  const [showProjectInfo, setShowProjectInfo] = useState(false)

  const handleStart = () => {
    setCurrentScreen('game')
  }

  return (
    <>
      <div className="start-screen">
        <div className="start-container">
          <img src={titleImage} alt="Minequest" className="title-image" />
          <img src={logoImage} alt="MINEQUEST" className="logo" />
          <div className="character-intro">
            <div className="character-avatar">
              <div className="miner-helmet">
                <Icon name="helmet" size={64} color="var(--primary-brown)" />
              </div>
              <div className="character-name">Gema</div>
            </div>
            <p className="character-description">
              ¡Hola! Soy <strong>Gema</strong>, una exploradora peruana. 
              Te voy a llevar en una aventura súper divertida para aprender 
              sobre la minería legal y cómo ayuda a nuestras comunidades. 
              ¡Vamos a aprender jugando!
            </p>
          </div>
          <button onClick={handleStart} className="btn btn-primary">
            Comenzar Aventura
          </button>
          <button 
            onClick={() => setShowProjectInfo(true)} 
            className="btn btn-outline"
            style={{ marginTop: '15px' }}
          >
            <Icon name="question" size={18} color="var(--text-medium)" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '8px' }} />
            Acerca del Proyecto
          </button>
        </div>
      </div>
      {showProjectInfo && (
        <ProjectInfoModal onClose={() => setShowProjectInfo(false)} />
      )}
    </>
  )
}

export default StartScreen
