import React from 'react'

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  ...props
}) => {
  const baseStyles = 'font-semibold rounded-lg transition-all duration-200 font-nunito flex items-center justify-center gap-2'

  const variants = {
    primary: 'bg-orange-primary hover:bg-orange-700 text-white hover:shadow-lg disabled:opacity-50',
    secondary: 'bg-orange-50 hover:bg-orange-100 text-orange-primary border border-orange-200 disabled:opacity-50',
    ghost: 'text-orange-primary hover:bg-orange-50 disabled:opacity-50',
    danger: 'bg-red-500 hover:bg-red-600 text-white disabled:opacity-50',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
    xl: 'px-8 py-4 text-lg',
  }

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}
