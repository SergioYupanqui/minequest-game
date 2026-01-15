import React from 'react'
import Icon from './Icons'

const IconWrapper = ({ name, size = 24, color, className = '' }) => {
  return <Icon name={name} size={size} color={color} className={className} />
}

export default IconWrapper

