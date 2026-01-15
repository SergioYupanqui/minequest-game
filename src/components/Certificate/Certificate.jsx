import React from 'react'
import { useGame } from '../../context/GameContext'
import Icon from '../Icons/Icons'
import './Certificate.css'

const Certificate = () => {
  const { gameState, getAdvancedStats } = useGame()
  const stats = getAdvancedStats()
  const completionDate = new Date().toLocaleDateString('es-PE', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  const isComplete = gameState.completedLevels.length >= 8

  if (!isComplete) {
    return null
  }

  return (
    <div className="certificate-container">
      <div className="certificate">
        <div className="certificate-header">
          <div className="certificate-logo">
            <Icon name="crown" size={60} color="var(--dark-gold)" />
          </div>
          <h1>Certificado de Finalización</h1>
          <div className="certificate-subtitle">Minequest - Minería Legal en Perú</div>
        </div>
        
        <div className="certificate-body">
          <p className="certificate-text">
            Se certifica que el participante ha completado exitosamente todos los niveles
            del programa educativo <strong>Minequest</strong>, demostrando conocimiento
            sobre minería legal, desarrollo sostenible y responsabilidad social en el Perú.
          </p>

          <div className="certificate-stats">
            <div className="stat-item">
              <Icon name="target" size={24} color="var(--primary-brown)" />
              <div>
                <div className="stat-value">{gameState.completedLevels.length}</div>
                <div className="stat-label">Niveles Completados</div>
              </div>
            </div>
            <div className="stat-item">
              <Icon name="star" size={24} color="var(--primary-brown)" />
              <div>
                <div className="stat-value">{stats.accuracy}%</div>
                <div className="stat-label">Precisión</div>
              </div>
            </div>
            <div className="stat-item">
              <Icon name="money" size={24} color="var(--primary-brown)" />
              <div>
                <div className="stat-value">{gameState.totalDimes}</div>
                <div className="stat-label">DIMES Totales</div>
              </div>
            </div>
            <div className="stat-item">
              <Icon name="trophy" size={24} color="var(--primary-brown)" />
              <div>
                <div className="stat-value">{gameState.achievements.length}</div>
                <div className="stat-label">Logros</div>
              </div>
            </div>
          </div>

          <div className="certificate-footer">
            <div className="certificate-date">
              <div>Fecha de Finalización:</div>
              <div className="date-value">{completionDate}</div>
            </div>
            <div className="certificate-signature">
              <div className="signature-line"></div>
              <div>Certificado Digital</div>
            </div>
          </div>
        </div>

        <div className="certificate-actions">
          <button 
            onClick={() => window.print()} 
            className="btn btn-primary"
          >
            Imprimir Certificado
          </button>
        </div>
      </div>
    </div>
  )
}

export default Certificate

