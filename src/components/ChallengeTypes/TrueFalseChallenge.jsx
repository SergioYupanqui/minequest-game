import React, { useState } from 'react'
import Icon from '../Icons/Icons'
import './ChallengeTypes.css'

const TrueFalseChallenge = ({ challenge, onComplete, disabled }) => {
  const [selected, setSelected] = useState(null)
  const [answered, setAnswered] = useState(false)

  const handleAnswer = (value) => {
    if (disabled || answered) return
    
    setSelected(value)
    setAnswered(true)
    
    const isCorrect = value === challenge.correctAnswer
    
    setTimeout(() => {
      onComplete(isCorrect, challenge.dimesReward || 100)
    }, 1000)
  }

  return (
    <div className="truefalse-challenge">
      <h4>{challenge.question}</h4>
      <div className="truefalse-options">
        <button
          className={`truefalse-btn ${selected === true ? (challenge.correctAnswer === true ? 'correct' : 'incorrect') : ''} ${answered && challenge.correctAnswer === true ? 'show-correct' : ''}`}
          onClick={() => handleAnswer(true)}
          disabled={disabled || answered}
        >
          <Icon name="check" size={24} color="currentColor" />
          <span>Verdadero</span>
        </button>
        <button
          className={`truefalse-btn ${selected === false ? (challenge.correctAnswer === false ? 'correct' : 'incorrect') : ''} ${answered && challenge.correctAnswer === false ? 'show-correct' : ''}`}
          onClick={() => handleAnswer(false)}
          disabled={disabled || answered}
        >
          <Icon name="cross" size={24} color="currentColor" />
          <span>Falso</span>
        </button>
      </div>
      {answered && (
        <div className={`challenge-feedback ${challenge.correctAnswer === selected ? 'correct' : 'incorrect'}`}>
          {challenge.correctAnswer === selected ? (
            <>
              <Icon name="check" size={20} color="var(--success-green)" />
              <span>{challenge.explanation}</span>
            </>
          ) : (
            <>
              <Icon name="cross" size={20} color="#E74C3C" />
              <span>{challenge.explanation}</span>
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default TrueFalseChallenge

