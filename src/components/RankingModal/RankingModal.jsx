import React from 'react'
import { useGame } from '../../context/GameContext'
import Ranking from '../Ranking/Ranking'
import Icon from '../Icons/Icons'
import './RankingModal.css'

const RankingModal = ({ onClose }) => {
  return (
    <div className="ranking-modal active" onClick={onClose}>
      <div className="ranking-modal-content" onClick={(e) => e.stopPropagation()}>
        <span className="close-modal" onClick={onClose}>
          &times;
        </span>
        <Ranking />
      </div>
    </div>
  )
}

export default RankingModal

