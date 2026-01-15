import React, { useEffect, useRef, useState } from 'react'
import './Particles.css'

const Particles = ({ trigger }) => {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const animationIdRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !trigger) return

    const ctx = canvas.getContext('2d')
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    const createParticles = () => {
      const particleCount = 50
      particlesRef.current = []
      for (let i = 0; i < particleCount; i++) {
        const angle = (Math.PI * 2 * i) / particleCount
        const speed = Math.random() * 8 + 4
        particlesRef.current.push({
          x: canvas.width / 2,
          y: canvas.height / 2,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: Math.random() * 0.015 + 0.008,
          size: Math.random() * 6 + 4,
          color: `hsl(${Math.random() * 60 + 30}, 100%, ${50 + Math.random() * 20}%)`,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.2
        })
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      particlesRef.current = particlesRef.current.filter(particle => {
        particle.x += particle.vx
        particle.y += particle.vy
        particle.vy += 0.15
        particle.life -= particle.decay
        particle.rotation += particle.rotationSpeed
        
        if (particle.life > 0) {
          ctx.save()
          ctx.globalAlpha = particle.life
          ctx.translate(particle.x, particle.y)
          ctx.rotate(particle.rotation)
          
          // Estrella en lugar de círculo
          ctx.fillStyle = particle.color
          ctx.beginPath()
          const spikes = 5
          const outerRadius = particle.size
          const innerRadius = particle.size * 0.5
          for (let i = 0; i < spikes * 2; i++) {
            const radius = i % 2 === 0 ? outerRadius : innerRadius
            const angle = (i * Math.PI) / spikes
            const x = Math.cos(angle) * radius
            const y = Math.sin(angle) * radius
            if (i === 0) ctx.moveTo(x, y)
            else ctx.lineTo(x, y)
          }
          ctx.closePath()
          ctx.fill()
          
          ctx.restore()
          return true
        }
        return false
      })
      
      if (particlesRef.current.length > 0) {
        animationIdRef.current = requestAnimationFrame(animate)
      } else {
        animationIdRef.current = null
      }
    }

    createParticles()
    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current)
      }
    }
  }, [trigger])

  if (!trigger) return null

  return <canvas ref={canvasRef} className="particles-canvas" />
}

export default Particles

