import React, { useState, useEffect } from 'react'
import { Layout } from '../components/Layout'
import { TwoColumnLayout } from '../components/TwoColumnLayout'
import { FormCard } from '../components/FormCard'
import { TableCard } from '../components/TableCard'
import { FormGroup, FormSection } from '../components/FormGroup'
import { Input } from '../components/Input'
import { Select } from '../components/Select'
import { Alert } from '../components/Alert'
import apiClient from '../services/api'

export const Veterinarios = () => {
  const [veterinarios, setVeterinarios] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchLoading, setSearchLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    correo: '',
    telefono: '',
    especialidad: '',
    numeroColegiado: '',
    experiencia: '',
    estado: true,
  })

  useEffect(() => {
    loadVeterinarios()
  }, [])

  const loadVeterinarios = async () => {
    setLoading(true)
    try {
      const response = await apiClient.get('/veterinarios')
      setVeterinarios(response.data)
      setSuccess('')
    } catch (err) {
      setError('Error al cargar veterinarios')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (query) => {
    if (!query.trim()) {
      loadVeterinarios()
      return
    }
    setSearchLoading(true)
    try {
      const response = await apiClient.get(`/veterinarios/search?q=${query}`)
      setVeterinarios(response.data)
    } catch (err) {
      setError('Error en la búsqueda')
    } finally {
      setSearchLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingId) {
        await apiClient.put(`/veterinarios/${editingId}`, formData)
        setSuccess('Veterinario actualizado exitosamente')
      } else {
        await apiClient.post('/veterinarios', formData)
        setSuccess('Veterinario creado exitosamente')
      }
      resetForm()
      loadVeterinarios()
    } catch (err) {
      setError(err.response?.data?.message || 'Error al guardar')
    }
  }

  const handleEdit = (veterinario) => {
    setFormData({
      nombre: veterinario.nombre || '',
      apellido: veterinario.apellido || '',
      correo: veterinario.correo || veterinario.email || '',
      telefono: veterinario.telefono || '',
      especialidad: veterinario.especialidad || '',
      numeroColegiado: veterinario.numeroColegiado || '',
      experiencia: veterinario.experiencia || '',
      estado: veterinario.estado !== undefined ? veterinario.estado : true,
    })
    setEditingId(veterinario.id || veterinario.idVeterinario)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    if (window.confirm('¿Está seguro de eliminar este veterinario?')) {
      try {
        await apiClient.delete(`/veterinarios/${id}`)
        setSuccess('Veterinario eliminado exitosamente')
        loadVeterinarios()
      } catch (err) {
        setError('Error al eliminar veterinario')
      }
    }
  }

  const resetForm = () => {
    setFormData({
      nombre: '',
      apellido: '',
      correo: '',
      telefono: '',
      especialidad: '',
      numeroColegiado: '',
      experiencia: '',
      estado: true,
    })
    setEditingId(null)
  }

  const columns = [
    { key: 'codigo', label: 'ID' },
    { key: 'nombre', label: 'Nombre' },
    { key: 'apellido', label: 'Apellido' },
    { key: 'correo', label: 'Correo' },
    { key: 'telefono', label: 'Teléfono' },
    { key: 'especialidad', label: 'Especialidad' },
    { key: 'numeroColegiado', label: 'Nº Colegiado' },
  ]

  const actions = [
    {
      label: 'Editar',
      handler: handleEdit,
      className: 'bg-blue-100 text-blue-700 hover:bg-blue-200'
    },
    {
      label: 'Eliminar',
      handler: handleDelete,
      className: 'bg-red-100 text-red-700 hover:bg-red-200'
    }
  ]

  return (
    <Layout>
      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

      <TwoColumnLayout
        title="Veterinarios"
        subtitle="Gestiona el equipo veterinario"
        leftPanel={
          <FormCard
            title="Veterinario"
            onSubmit={handleSubmit}
            onReset={resetForm}
            isEditing={!!editingId}
            loading={loading}
          >
            <FormSection title="Información Personal">
              <FormGroup label="Nombre" required>
                <Input
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleInputChange}
                  placeholder="Ej: Pedro"
                />
              </FormGroup>

              <FormGroup label="Apellido">
                <Input
                  name="apellido"
                  value={formData.apellido}
                  onChange={handleInputChange}
                  placeholder="Ej: Rodríguez"
                />
              </FormGroup>

              <FormGroup label="Correo" required>
                <Input
                  type="email"
                  name="correo"
                  value={formData.correo}
                  onChange={handleInputChange}
                  placeholder="veterinario@ejemplo.com"
                />
              </FormGroup>

              <FormGroup label="Teléfono">
                <Input
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleInputChange}
                  placeholder="Ej: +54 9 1234567890"
                />
              </FormGroup>
            </FormSection>

            <FormSection title="Información Profesional">
              <FormGroup label="Especialidad">
                <Input
                  name="especialidad"
                  value={formData.especialidad}
                  onChange={handleInputChange}
                  placeholder="Ej: Cirugía, Dermatología"
                />
              </FormGroup>

              <FormGroup label="Número Colegiado">
                <Input
                  name="numeroColegiado"
                  value={formData.numeroColegiado}
                  onChange={handleInputChange}
                  placeholder="Ej: VET-12345"
                />
              </FormGroup>

              <FormGroup label="Años de Experiencia">
                <Input
                  type="number"
                  name="experiencia"
                  value={formData.experiencia}
                  onChange={handleInputChange}
                  placeholder="Ej: 10"
                  min="0"
                />
              </FormGroup>

              <FormGroup label="Estado">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="estado"
                    checked={formData.estado}
                    onChange={handleInputChange}
                    className="w-4 h-4 rounded border-orange-100"
                  />
                  <span className="text-dark-600">Activo</span>
                </label>
              </FormGroup>
            </FormSection>

          </FormCard>
        }
        rightPanel={
          <TableCard
            title="Veterinarios Registrados"
            data={veterinarios}
            columns={columns}
            onSearch={handleSearch}
            searchLoading={searchLoading}
            loading={loading}
            actions={actions}
          />
        }
      />
    </Layout>
  )
}
