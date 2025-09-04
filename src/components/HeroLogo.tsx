import React from 'react'
import logo from '../assets/logo.png'

interface HeroLogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

const HeroLogo: React.FC<HeroLogoProps> = ({ className = '', size = 'lg' }) => {
  const sizeClasses = {
    sm: 'h-16 w-32',
    md: 'h-24 w-48',
    lg: 'h-32 w-64',
    xl: 'h-40 w-80'
  }

  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <img
        src={logo}
        alt="Magic Media Logo"
        className="w-full h-full object-contain"
      />
    </div>
  )
}

export default HeroLogo
