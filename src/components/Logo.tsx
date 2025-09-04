import React from 'react'
import logobg from '../assets/logobg.png'

interface LogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

const Logo: React.FC<LogoProps> = ({ className = '', size = 'md' }) => {
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-12 w-12',
    lg: 'h-16 w-16'
  }

  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <img
        src={logobg}
        alt="Magic Media Logo"
        className="w-full h-full object-contain"
      />
    </div>
  )
}

export default Logo
