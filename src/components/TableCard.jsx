import React from 'react'
import { SearchBar } from './SearchBar'
import { Edit2, Trash2 } from 'lucide-react'

export const TableCard = ({
  title,
  data,
  columns,
  onSearch,
  searchLoading,
  loading,
  actions
}) => {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-dark-600">{title}</h2>
        {data.length > 0 && (
          <span className="text-sm text-muted bg-orange-50 px-3 py-1 rounded-full">
            {data.length} registros
          </span>
        )}
      </div>

      {data.length > 0 && (
        <SearchBar
          onSearch={onSearch}
          placeholder={`Buscar en ${title}...`}
          loading={searchLoading}
        />
      )}

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-primary"></div>
        </div>
      ) : data.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted text-lg">Sin registros</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-orange-100">
                {columns.map(col => (
                  <th
                    key={col.key}
                    className="text-left py-3 px-4 font-semibold text-dark-600"
                  >
                    {col.label}
                  </th>
                ))}
                {actions && <th className="text-left py-3 px-4 font-semibold text-dark-600">Acciones</th>}
              </tr>
            </thead>
            <tbody>
              {data.map((row, idx) => (
                <tr
                  key={row.id || idx}
                  className="border-b border-orange-50 hover:bg-orange-50 transition-colors"
                >
                  {columns.map(col => (
                    <td
                      key={`${row.id}-${col.key}`}
                      className="py-3 px-4 text-dark-600"
                    >
                      {col.render
                        ? col.render(row)
                        : row[col.key]
                      }
                    </td>
                  ))}
                  {actions && (
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        {actions.map((action) => {
                          const isDelete = action.label.toLowerCase() === 'eliminar'
                          const IconComponent = isDelete ? Trash2 : Edit2
                          return (
                            <button
                              key={`${row.id}-${action.label}`}
                              onClick={() => action.handler(row)}
                              title={action.label}
                              className={`p-2 rounded transition-colors ${action.className}`}
                            >
                              <IconComponent className="w-4 h-4" />
                            </button>
                          )
                        })}
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
