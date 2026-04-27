import React from 'react'

export const Input = ({
  label,
  type = 'text',
  error,
  className = '',
  ...props
}) => {
  return (
    <div className="flex flex-col gap-1.5"> {/* Reducido un poco el gap para mejor estética */}
      {label && (
        <label className="font-bold text-dark-600 text-sm ml-0.5">
          {label}
          {props.required && <span className="text-orange-primary ml-1">*</span>}
        </label>
      )}
      <input
        type={type}
        className={`
          px-4 py-2.5 rounded-lg border
          /* 1. Fondo igual al card y texto más oscuro */
          bg-cream text-dark-800 placeholder-gray-400

          /* 2. Borde más definido para que no se pierda */
          border-orange-200

          /* 3. Mejoras de visibilidad en Focus */
          focus:outline-none focus:border-orange-primary focus:ring-4 focus:ring-orange-primary focus:ring-opacity-20
          focus:bg-white /* Cambio sutil al enfocar para que resalte */

          /* 4. Sombra suave para dar profundidad */
          shadow-sm

          transition-all duration-200 font-nunito
          ${error ? 'border-red-500 ring-red-100' : ''}
          ${className}
        `}
        {...props}
      />
      {error && <p className="text-red-500 text-xs mt-1 font-medium">{error}</p>}
    </div>
  )
}
