import React, { useState } from 'react'
import Icon from '../Icons/Icons'
import './ChallengeTypes.css'

const MatchChallenge = ({ challenge, onComplete, disabled }) => {
  const [selectedLeft, setSelectedLeft] = useState(null)
  const [selectedRight, setSelectedRight] = useState(null)
  const [matches, setMatches] = useState([])
  const [completed, setCompleted] = useState(false)

  const handleLeftClick = (item) => {
    if (disabled || completed) return
    setSelectedLeft(item)
    if (selectedRight) {
      checkMatch(item, selectedRight)
    }
  }

  const handleRightClick = (item) => {
    if (disabled || completed) return
    setSelectedRight(item)
    if (selectedLeft) {
      checkMatch(selectedLeft, item)
    }
  }

  const checkMatch = (left, right) => {
    const correctMatch = challenge.pairs.find(p => p.left === left.id && p.right === right.id)
    
    if (correctMatch) {
      setMatches([...matches, { left: left.id, right: right.id }])
      setSelectedLeft(null)
      setSelectedRight(null)
      
      // Verificar si todas las parejas están completadas
      if (matches.length + 1 === challenge.pairs.length) {
        setCompleted(true)
        setTimeout(() => {
          onComplete(true, challenge.dimesReward || 100)
        }, 500)
      }
    } else {
      // Incorrecto - resetear selección
      setTimeout(() => {
        setSelectedLeft(null)
        setSelectedRight(null)
      }, 500)
    }
  }

  return (
    <div className="match-challenge">
      <h4>Empareja los conceptos correctamente:</h4>
      <div className="match-container">
        <div className="match-column">
          {challenge.leftItems.map((item, idx) => {
            const isMatched = matches.some(m => m.left === item.id)
            const isSelected = selectedLeft?.id === item.id
            
            return (
              <button
                key={idx}
                className={`match-item ${isMatched ? 'matched' : ''} ${isSelected ? 'selected' : ''}`}
                onClick={() => handleLeftClick(item)}
                disabled={disabled || completed || isMatched}
              >
                {item.text}
              </button>
            )
          })}
        </div>
        <div className="match-column">
          {challenge.rightItems.map((item, idx) => {
            const isMatched = matches.some(m => m.right === item.id)
            const isSelected = selectedRight?.id === item.id
            
            return (
              <button
                key={idx}
                className={`match-item ${isMatched ? 'matched' : ''} ${isSelected ? 'selected' : ''}`}
                onClick={() => handleRightClick(item)}
                disabled={disabled || completed || isMatched}
              >
                {item.text}
              </button>
            )
          })}
        </div>
      </div>
      {completed && (
        <div className="challenge-complete">
          <Icon name="check" size={24} color="var(--success-green)" />
          <span>¡Perfecto! Has emparejado todos los conceptos correctamente.</span>
        </div>
      )}
    </div>
  )
}

export default MatchChallenge

