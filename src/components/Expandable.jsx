import React, { useState } from 'react'

export const Expandable = ({ title, children, defaultOpen = false, variant = 'default' }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  const variantClasses = {
    default: 'bg-white border border-orange-100',
    highlight: 'bg-orange-50 border border-orange-200',
    minimal: 'bg-transparent border-b border-orange-100'
  }

  return (
    <div className={`rounded-lg ${variantClasses[variant]} overflow-hidden transition-all duration-300`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-orange-50 transition-colors"
      >
        <h3 className="text-lg font-semibold text-dark-600">{title}</h3>
        <svg
          className={`w-5 h-5 text-orange-primary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </button>

      {isOpen && (
        <div className="px-6 py-4 border-t border-orange-100 animate-in fade-in duration-200">
          {children}
        </div>
      )}
    </div>
  )
}
