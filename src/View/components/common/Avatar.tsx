import React from 'react'

interface AvatarProps {
  name: string
  size?: 'sm' | 'md' | 'lg'
  bgColor?: string
  textColor?: string
}

const sizeClasses = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
}

export const Avatar: React.FC<AvatarProps> = ({
  name,
  size = 'md',
  bgColor = 'bg-gray-200',
  textColor = 'text-gray-700',
}) => {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <div
      className={`${sizeClasses[size]} ${bgColor} ${textColor} rounded-full flex items-center justify-center font-semibold select-none`}
    >
      {initials}
    </div>
  )
}