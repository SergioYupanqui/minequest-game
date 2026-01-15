import React, { useState } from 'react'
import Icon from '../Icons/Icons'
import './Hint.css'

const Hint = ({ level, onUseHint }) => {
  const [showHint, setShowHint] = useState(false)
  const [hintUsed, setHintUsed] = useState(false)

  const hints = {
    1: "Recuerda que la minería legal representa una parte importante del PBI del Perú.",
    2: "El Canon Minero es un mecanismo de distribución de recursos económicos.",
    3: "La responsabilidad ambiental es clave en la minería moderna.",
    4: "Piensa en cómo la minería puede beneficiar directamente a las comunidades.",
    5: "La licencia social requiere comunicación y transparencia.",
    6: "El desarrollo sostenible busca equilibrio entre economía y ambiente.",
    7: "La tecnología mejora la seguridad y eficiencia en minería.",
    8: "El futuro requiere educación, tecnología y compromiso social."
  }

  const handleShowHint = () => {
    if (!hintUsed) {
      setShowHint(true)
      setHintUsed(true)
      if (onUseHint) {
        onUseHint()
      }
    }
  }

  if (!hints[level.id]) return null

  return (
    <div className="hint-container">
      {!showHint ? (
        <button 
          className="hint-button"
          onClick={handleShowHint}
          title="Ver pista"
        >
          <Icon name="lightbulb" size={20} color="var(--dark-gold)" />
          <span>Pista</span>
        </button>
      ) : (
        <div className="hint-content">
          <div className="hint-header">
            <Icon name="lightbulb" size={24} color="var(--dark-gold)" />
            <span>Pista</span>
          </div>
          <p className="hint-text">{hints[level.id]}</p>
        </div>
      )}
    </div>
  )
}

export default Hint

