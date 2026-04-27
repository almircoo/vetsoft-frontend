import React from 'react'
import { Button } from './Button'

export const FormCard = ({
  title,
  onSubmit,
  onReset,
  isEditing,
  children,
  loading = false
}) => {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="border-b border-orange-100 pb-4">
        <h2 className="text-xl font-bold text-dark-600">
          {isEditing ? 'Editar' : 'Nuevo'} {title}
        </h2>
        <p className="text-sm text-muted mt-1">
          {isEditing
            ? 'Actualiza la información requerida'
            : 'Completa los campos para crear un nuevo registro'
          }
        </p>
      </div>

      <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
        {children}
      </div>

      <div className="flex gap-3 pt-4 border-t border-orange-100">
        <Button
          variant="primary"
          type="submit"
          className="flex-1"
          disabled={loading}
        >
          {loading ? 'Guardando...' : isEditing ? 'Actualizar' : 'Crear'}
        </Button>
        <Button
          variant="secondary"
          type="button"
          onClick={onReset}
          className="flex-1"
          disabled={loading}
        >
          Cancelar
        </Button>
      </div>
    </form>
  )
}
