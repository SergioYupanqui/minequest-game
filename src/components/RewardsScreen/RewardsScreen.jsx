import React from 'react'
import { useGame } from '../../context/GameContext'
import Icon from '../Icons/Icons'
import './RewardsScreen.css'

const RewardsScreen = () => {
  const { gameState, rewards, redeemReward, setCurrentScreen } = useGame()

  const handleRedeem = (rewardId) => {
    const reward = rewards.find(r => r.id === rewardId)
    if (!reward) return

    if (gameState.totalDimes >= reward.cost && !gameState.unlockedRewards.includes(rewardId)) {
      if (window.confirm(`¿Deseas canjear ${reward.cost} DIMES por ${reward.name}?`)) {
        const success = redeemReward(rewardId)
        if (success) {
          alert(`¡Felicidades! Has canjeado ${reward.name}. Los productos Huawei estarán disponibles próximamente.`)
        }
      }
    }
  }

  return (
    <div className="rewards-screen">
      <div className="rewards-container">
        <h2>
          <Icon name="trophy" size={24} color="var(--primary-brown)" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '8px' }} />
          Tienda de Recompensas
        </h2>
        <div className="dimes-display">
          <span className="dimes-icon-large">
            <Icon name="money" size={50} color="var(--dark-gold)" />
          </span>
          <span className="dimes-amount">{gameState.totalDimes}</span> DIMES disponibles
        </div>
        <div className="rewards-shop">
          {rewards.map((reward) => {
            const canAfford = gameState.totalDimes >= reward.cost
            const isUnlocked = gameState.unlockedRewards.includes(reward.id)
            
            return (
              <div 
                key={reward.id}
                className={`reward-card ${canAfford ? 'affordable' : 'unaffordable'} ${isUnlocked ? 'unlocked' : ''}`}
              >
                <div className="reward-icon">
                  <Icon name={reward.icon} size={52} color="var(--primary-brown)" />
                </div>
                <div className="reward-name">{reward.name}</div>
                <div className="reward-cost">{reward.cost} DIMES</div>
                <div className="reward-description">{reward.description}</div>
                {isUnlocked ? (
                  <div style={{ color: 'var(--success-green)', fontWeight: 'bold', marginTop: '10px' }}>
                    ✓ Canjeado
                  </div>
                ) : (
                  <button 
                    className="redeem-btn" 
                    disabled={!canAfford}
                    onClick={() => handleRedeem(reward.id)}
                  >
                    Canjear
                  </button>
                )}
              </div>
            )
          })}
        </div>
        <div className="rewards-actions">
          <button 
            onClick={() => {
              // El loading se maneja en App.jsx
              setCurrentScreen('game')
            }} 
            className="btn btn-primary"
          >
            Volver al Juego
          </button>
          {gameState.completedLevels.length >= 8 && (
            <button 
              onClick={() => {
                // El loading se maneja en App.jsx
                setCurrentScreen('certificate')
              }} 
              className="btn btn-outline"
            >
              Ver Certificado
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default RewardsScreen

