import React, { useState } from 'react'
import Icon from '../Icons/Icons'
import './ChallengeTypes.css'

const OrderChallenge = ({ challenge, onComplete, disabled }) => {
  const [items, setItems] = useState([...challenge.items].sort(() => Math.random() - 0.5))
  const [selectedIndex, setSelectedIndex] = useState(null)

  const handleItemClick = (index) => {
    if (disabled || selectedIndex === null) {
      setSelectedIndex(index)
      return
    }

    if (selectedIndex === index) {
      setSelectedIndex(null)
      return
    }

    // Intercambiar elementos
    const newItems = [...items]
    const temp = newItems[selectedIndex]
    newItems[selectedIndex] = newItems[index]
    newItems[index] = temp
    setItems(newItems)
    setSelectedIndex(null)

    // Verificar si el orden es correcto después del intercambio
    setTimeout(() => {
      const isCorrect = newItems.every((item, idx) => item.id === challenge.correctOrder[idx])
      
      if (isCorrect) {
        onComplete(true, challenge.dimesReward || 100)
      }
    }, 100)
  }

  return (
    <div className="order-challenge">
      <h4>Ordena los elementos en el orden correcto:</h4>
      <div className="order-container">
        {items.map((item, idx) => {
          const isSelected = selectedIndex === idx
          const isCorrect = item.id === challenge.correctOrder[idx]
          
          return (
            <button
              key={item.id}
              className={`order-item ${isSelected ? 'selected' : ''} ${isCorrect ? 'correct-position' : ''}`}
              onClick={() => handleItemClick(idx)}
              disabled={disabled}
            >
              <span className="order-number">{idx + 1}</span>
              <span className="order-text">{item.text}</span>
            </button>
          )
        })}
      </div>
      <p className="order-hint">Haz clic en dos elementos para intercambiarlos</p>
    </div>
  )
}

export default OrderChallenge

