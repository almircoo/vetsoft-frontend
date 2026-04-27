import React, { useState, useEffect } from 'react'
import { Layout } from '../components/Layout'
import { TwoColumnLayout } from '../components/TwoColumnLayout'
import { FormCard } from '../components/FormCard'
import { TableCard } from '../components/TableCard'
import { FormGroup, FormSection } from '../components/FormGroup'
import { Input } from '../components/Input'
import { Alert } from '../components/Alert'
import apiClient from '../services/api'

export const Servicios = () => {
  const [servicios, setServicios] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchLoading, setSearchLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
    duracionEstimada: '',
  })

  useEffect(() => {
    loadServicios()
  }, [])

  const loadServicios = async () => {
    setLoading(true)
    try {
      const response = await apiClient.get('/servicios')
      setServicios(response.data)
      setSuccess('')
    } catch (err) {
      setError('Error al cargar servicios')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (query) => {
    if (!query.trim()) {
      loadServicios()
      return
    }
    setSearchLoading(true)
    try {
      const response = await apiClient.get(`/servicios/search?q=${query}`)
      setServicios(response.data)
    } catch (err) {
      setError('Error en la búsqueda')
    } finally {
      setSearchLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const payload = {
        nombre:             formData.nombre,
        descripcion:        formData.descripcion || null,
        precio:             formData.precio ? parseFloat(formData.precio) : null,
        duracionEstimada:   formData.duracionEstimada ? parseInt(formData.duracionEstimada) : null,
      }

      if (editingId) {
        await apiClient.put(`/servicios/${editingId}`, payload)
        setSuccess('Servicio actualizado correctamente')
      } else {
        await apiClient.post('/servicios', payload)
        setSuccess('Servicio creado correctamente')
      }
      resetForm()
      loadServicios()
    } catch (err) {
      setError(err.response?.data?.message || 'Error al guardar servicio')
    }
  }

  const handleEdit = (servicio) => {
    setFormData({
      nombre:           servicio.nombre || '',
      descripcion:      servicio.descripcion || '',
      precio:           servicio.precio || '',
      duracionEstimada: servicio.duracionEstimada || '',
    })
    setEditingId(servicio.id || servicio.idServicio)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este servicio?')) {
      try {
        await apiClient.delete(`/servicios/${id}`)
        setSuccess('Servicio eliminado correctamente')
        loadServicios()
      } catch (err) {
        setError('Error al eliminar servicio')
      }
    }
  }

  const resetForm = () => {
    setFormData({
      nombre: '',
      descripcion: '',
      precio: '',
      duracionEstimada: '',
    })
    setEditingId(null)
  }

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'nombre', label: 'Nombre' },
    { key: 'descripcion', label: 'Descripción' },
    {
      key: 'precio',
      label: 'Precio',
      render: (row) => `$${parseFloat(row.precio || 0).toFixed(2)}`
    },
    { key: 'duracionEstimada', label: 'Duración (min)' },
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
        title="Servicios"
        subtitle="Gestiona los servicios veterinarios disponibles"
        leftPanel={
          <FormCard
            title="Servicio"
            onSubmit={handleSubmit}
            onReset={resetForm}
            isEditing={!!editingId}
            loading={loading}
          >
            <FormSection title="Información del Servicio">
              <FormGroup label="Nombre" required>
                <Input
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleInputChange}
                  placeholder="Ej: Consulta General"
                />
              </FormGroup>

              <FormGroup label="Descripción">
                <Input
                  name="descripcion"
                  value={formData.descripcion}
                  onChange={handleInputChange}
                  placeholder="Detalles del servicio"
                />
              </FormGroup>

              <FormGroup label="Precio ($)" required>
                <Input
                  type="number"
                  name="precio"
                  value={formData.precio}
                  onChange={handleInputChange}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                />
              </FormGroup>

              <FormGroup label="Duración Estimada (minutos)">
                <Input
                  type="number"
                  name="duracionEstimada"
                  value={formData.duracionEstimada}
                  onChange={handleInputChange}
                  placeholder="Ej: 30"
                  min="0"
                />
              </FormGroup>
            </FormSection>
          </FormCard>
        }
        rightPanel={
          <TableCard
            title="Servicios Registrados"
            data={servicios}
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
