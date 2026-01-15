import React from 'react'
import LevelSelector from '../LevelSelector/LevelSelector'
import './LevelSelectorModal.css'

const LevelSelectorModal = ({ onClose, onSelectLevel }) => {
  return (
    <div className="level-selector-modal active" onClick={onClose}>
      <div className="level-selector-modal-content" onClick={(e) => e.stopPropagation()}>
        <LevelSelector onClose={onClose} onSelectLevel={onSelectLevel} />
      </div>
    </div>
  )
}

export default LevelSelectorModal

