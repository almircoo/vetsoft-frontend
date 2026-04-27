import React from 'react'

export const Select = ({
  label,
  options = [],
  error,
  className = '',
  ...props
}) => {
  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label className="font-semibold text-dark-600 text-sm">
          {label}
          {props.required && <span className="text-orange-primary ml-1">*</span>}
        </label>
      )}
      <select
        className={`
          px-4 py-2.5 rounded-lg border border-orange-100 bg-cream
          text-dark-600
          focus:outline-none focus:border-orange-primary focus:ring-2 focus:ring-orange-primary focus:ring-opacity-10
          transition-all font-nunito cursor-pointer
          ${error ? 'border-red-500' : ''}
          ${className}
        `}
        {...props}
      >
        <option value="">Seleccionar...</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  )
}
