import React, { useEffect } from 'react'

export const Alert = ({ type = 'info', title, message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000)
    return () => clearTimeout(timer)
  }, [onClose])

  const styles = {
    success: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      icon: '✓',
      iconBg: 'bg-green-100 text-green-600',
      text: 'text-green-800',
    },
    error: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      icon: '✕',
      iconBg: 'bg-red-100 text-red-600',
      text: 'text-red-800',
    },
    warning: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      icon: '!',
      iconBg: 'bg-yellow-100 text-yellow-600',
      text: 'text-yellow-800',
    },
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      icon: 'ℹ',
      iconBg: 'bg-blue-100 text-blue-600',
      text: 'text-blue-800',
    },
  }

  const style = styles[type]

  return (
    <div className={`${style.bg} ${style.border} border rounded-lg p-4 flex gap-4 items-start animate-fadeIn`}>
      <div className={`${style.iconBg} w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0`}>
        {style.icon}
      </div>
      <div className="flex-1">
        {title && <p className={`font-bold ${style.text} mb-1`}>{title}</p>}
        <p className={`text-sm ${style.text}`}>{message}</p>
      </div>
      <button
        onClick={onClose}
        className={`text-lg leading-none ${style.text} hover:opacity-70 flex-shrink-0`}
      >
        ×
      </button>
    </div>
  )
}
