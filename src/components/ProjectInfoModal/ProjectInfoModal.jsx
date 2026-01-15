import React from 'react'
import ProjectInfo from '../ProjectInfo/ProjectInfo'
import './ProjectInfoModal.css'

const ProjectInfoModal = ({ onClose }) => {
  return (
    <div className="project-info-modal active" onClick={onClose}>
      <div className="project-info-modal-content" onClick={(e) => e.stopPropagation()}>
        <ProjectInfo onClose={onClose} />
      </div>
    </div>
  )
}

export default ProjectInfoModal

