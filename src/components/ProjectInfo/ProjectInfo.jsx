import React from 'react'
import Icon from '../Icons/Icons'
import './ProjectInfo.css'

const ProjectInfo = ({ onClose }) => {
  return (
    <div className="project-info-container">
      <div className="project-info-header">
        <Icon name="rocket" size={32} color="var(--primary-brown)" />
        <h2>Acerca del Proyecto</h2>
        {onClose && (
          <button className="close-info" onClick={onClose}>
            <Icon name="cross" size={24} color="var(--text-light)" />
          </button>
        )}
      </div>

      <div className="project-info-content">
        <section className="info-section">
          <div className="section-header">
            <Icon name="target" size={24} color="var(--primary-brown)" />
            <h3>Antecedentes y Valor del Proyecto</h3>
          </div>
          <div className="section-content">
            <p>
              La minería legal en el Perú sustenta el <strong>10% del PBI</strong> y representa el <strong>60% de las exportaciones totales</strong> del país. Sin embargo, proyectos vitales se detienen por la falta de licencia social. 
            </p>
            <p>
              <strong>Minequest</strong> resuelve este problema mediante una plataforma gamificada que educa a las generaciones jóvenes sobre el valor del <strong>Canon Minero</strong> y el desarrollo sostenible, transformando la percepción pública desde la base educativa.
            </p>
            <div className="highlight-box">
              <Icon name="school" size={20} color="var(--dark-gold)" />
              <div>
                <strong>Escenarios de Aplicación:</strong>
                <ul>
                  <li>Educación primaria y secundaria en zonas mineras</li>
                  <li>Programas de responsabilidad social empresarial</li>
                  <li>Capacitación comunitaria sobre minería responsable</li>
                  <li>Iniciativas de concientización pública</li>
                </ul>
              </div>
            </div>
            <div className="highlight-box">
              <Icon name="handshake" size={20} color="var(--success-green)" />
              <div>
                <strong>Problemas Reales que Resuelve:</strong>
                <ul>
                  <li>Falta de comprensión sobre el impacto positivo de la minería legal</li>
                  <li>Desconocimiento del Canon Minero y su distribución</li>
                  <li>Resistencia comunitaria a proyectos mineros responsables</li>
                  <li>Necesidad de educación temprana sobre desarrollo sostenible</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="info-section">
          <div className="section-header">
            <Icon name="rocket" size={24} color="var(--primary-brown)" />
            <h3>Aspectos Innovadores del Proyecto</h3>
          </div>
          <div className="section-content">
            <p>
              La innovación reside en el uso de <strong>Huawei ModelArts</strong> para crear un motor de simulación de impacto socio-económico. El juego no es estático; la IA analiza las decisiones del jugador y proyecta en tiempo real cómo su comunidad virtual crece gracias a la minería legal (mejores escuelas, hospitales y tecnología), utilizando <strong>AR Engine</strong> para visualizar estas obras en realidad aumentada.
            </p>
            
            <div className="tech-grid">
              <div className="tech-card">
                <Icon name="rocket" size={32} color="var(--primary-brown)" />
                <h4>Huawei ModelArts</h4>
                <p>Motor de simulación de impacto socio-económico que analiza decisiones del jugador en tiempo real</p>
              </div>
              
              <div className="tech-card">
                <Icon name="eye" size={32} color="var(--primary-brown)" />
                <h4>AR Engine</h4>
                <p>Visualización en realidad aumentada de obras desarrolladas gracias a la minería legal</p>
              </div>
              
              <div className="tech-card">
                <Icon name="construction" size={32} color="var(--primary-brown)" />
                <h4>Simulación Dinámica</h4>
                <p>Proyección en tiempo real del crecimiento de la comunidad virtual basado en decisiones</p>
              </div>
              
              <div className="tech-card">
                <Icon name="education" size={32} color="var(--primary-brown)" />
                <h4>Gamificación Educativa</h4>
                <p>Transformación de conceptos complejos en experiencias interactivas y entretenidas</p>
              </div>
            </div>

            <div className="highlight-box innovation">
              <Icon name="star" size={20} color="var(--dark-gold)" />
              <div>
                <strong>Innovación en Algoritmos:</strong>
                <ul>
                  <li>Algoritmos de aprendizaje adaptativo que personalizan la experiencia según el nivel del jugador</li>
                  <li>Modelos predictivos que simulan el impacto a largo plazo de decisiones sobre desarrollo comunitario</li>
                  <li>Sistemas de recomendación inteligente que guían el aprendizaje progresivo</li>
                  <li>Análisis de comportamiento para optimizar la efectividad educativa</li>
                </ul>
              </div>
            </div>

            <div className="highlight-box innovation">
              <Icon name="target" size={20} color="var(--success-green)" />
              <div>
                <strong>Escenarios de Aplicación de IA:</strong>
                <ul>
                  <li><strong>Análisis Predictivo:</strong> Proyección de crecimiento comunitario basado en decisiones del jugador</li>
                  <li><strong>Personalización:</strong> Adaptación del contenido educativo según el progreso y comprensión</li>
                  <li><strong>Visualización AR:</strong> Renderizado en tiempo real de infraestructura desarrollada</li>
                  <li><strong>Feedback Inteligente:</strong> Explicaciones contextuales que mejoran la comprensión</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="info-section">
          <div className="section-header">
            <Icon name="handshake" size={24} color="var(--primary-brown)" />
            <h3>Impacto Esperado</h3>
          </div>
          <div className="section-content">
            <div className="impact-grid">
              <div className="impact-item">
                <Icon name="school" size={24} color="var(--success-green)" />
                <h4>Educación</h4>
                <p>Mejor comprensión del Canon Minero y su impacto en comunidades</p>
              </div>
              <div className="impact-item">
                <Icon name="handshake" size={24} color="var(--success-green)" />
                <h4>Licencia Social</h4>
                <p>Mayor aceptación de proyectos mineros responsables</p>
              </div>
              <div className="impact-item">
                <Icon name="construction" size={24} color="var(--success-green)" />
                <h4>Desarrollo</h4>
                <p>Conciencia sobre desarrollo sostenible y crecimiento comunitario</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {onClose && (
        <div className="project-info-footer">
          <button onClick={onClose} className="btn btn-primary">
            Cerrar
          </button>
        </div>
      )}
    </div>
  )
}

export default ProjectInfo

