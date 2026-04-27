import React from 'react'

export const FormGroup = ({ label, error, children, required = false, hint }) => {
  return (
    <div className="mb-5">
      {label && (
        <label className="block text-sm font-semibold text-dark-600 mb-2">
          {label}
          {required && <span className="text-orange-primary ml-1">*</span>}
        </label>
      )}

      {children}

      {error && (
        <p className="text-red-500 text-sm mt-2">{error}</p>
      )}

      {hint && !error && (
        <p className="text-muted text-sm mt-2">{hint}</p>
      )}
    </div>
  )
}

export const FormSection = ({ title, children }) => {
  return (
    <div className="mb-8">
      {title && (
        <h3 className="text-lg font-semibold text-dark-600 mb-4 pb-3 border-b border-orange-100">
          {title}
        </h3>
      )}
      {children}
    </div>
  )
}
