import React, { useState } from 'react'
import { useGame } from '../../context/GameContext'
import Icon from '../Icons/Icons'
import RankingModal from '../RankingModal/RankingModal'
import LevelSelectorModal from '../LevelSelectorModal/LevelSelectorModal'
import ProjectInfoModal from '../ProjectInfoModal/ProjectInfoModal'
import StatsModal from '../StatsModal/StatsModal'
import './NavigationMenu.css'

const NavigationMenu = () => {
  const { gameState, setCurrentScreen, setShowStatsModal } = useGame()
  const [showMenu, setShowMenu] = useState(false)
  const [showRanking, setShowRanking] = useState(false)
  const [showLevelSelector, setShowLevelSelector] = useState(false)
  const [showProjectInfo, setShowProjectInfo] = useState(false)

  const menuItems = [
    {
      id: 'game',
      label: 'Juego',
      icon: 'game',
      action: () => {
        setCurrentScreen('game')
        setShowMenu(false)
      }
    },
    {
      id: 'levels',
      label: 'Niveles',
      icon: 'target',
      action: () => {
        setShowLevelSelector(true)
        setShowMenu(false)
      }
    },
    {
      id: 'ranking',
      label: 'Ranking',
      icon: 'trophy',
      action: () => {
        setShowRanking(true)
        setShowMenu(false)
      }
    },
    {
      id: 'rewards',
      label: 'Recompensas',
      icon: 'money',
      action: () => {
        setCurrentScreen('rewards')
        setShowMenu(false)
      }
    },
    {
      id: 'stats',
      label: 'Estadísticas',
      icon: 'stats',
      action: () => {
        setShowStatsModal(true)
        setShowMenu(false)
      }
    },
    {
      id: 'certificate',
      label: 'Certificado',
      icon: 'star',
      action: () => {
        setCurrentScreen('certificate')
        setShowMenu(false)
      },
      disabled: gameState.completedLevels.length < 8
    },
    {
      id: 'info',
      label: 'Acerca del Proyecto',
      icon: 'question',
      action: () => {
        setShowProjectInfo(true)
        setShowMenu(false)
      }
    },
    {
      id: 'start',
      label: 'Inicio',
      icon: 'home',
      action: () => {
        setCurrentScreen('start')
        setShowMenu(false)
      }
    }
  ]

  return (
    <>
      <button 
        className="nav-menu-button"
        onClick={() => setShowMenu(!showMenu)}
        title="Menú de navegación"
      >
        <Icon name="menu" size={24} color="var(--primary-brown)" />
      </button>

      {showMenu && (
        <>
          <div className="nav-menu-overlay" onClick={() => setShowMenu(false)}></div>
          <div className="nav-menu-dropdown">
            <div className="nav-menu-header">
              <h3>Menú</h3>
              <button 
                className="nav-menu-close"
                onClick={() => setShowMenu(false)}
              >
                <Icon name="cross" size={20} color="var(--text-light)" />
              </button>
            </div>
            <div className="nav-menu-items">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  className={`nav-menu-item ${item.disabled ? 'disabled' : ''}`}
                  onClick={item.action}
                  disabled={item.disabled}
                  title={item.disabled ? 'Completa todos los niveles para desbloquear' : item.label}
                >
                  <Icon 
                    name={item.icon} 
                    size={20} 
                    color={item.disabled ? 'var(--text-light)' : 'var(--primary-brown)'} 
                  />
                  <span>{item.label}</span>
                  {item.disabled && (
                    <Icon name="lock" size={14} color="var(--text-light)" style={{ marginLeft: 'auto' }} />
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}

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

export default NavigationMenu

