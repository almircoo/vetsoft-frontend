import React, { useState, useEffect } from 'react'
import { Layout } from '../components/Layout'
import { TwoColumnLayout } from '../components/TwoColumnLayout'
import { FormCard } from '../components/FormCard'
import { TableCard } from '../components/TableCard'
import { FormGroup, FormSection } from '../components/FormGroup'
import { Input } from '../components/Input'
import { Alert } from '../components/Alert'
import apiClient from '../services/api'

export const Clientes = () => {
  const [clientes, setClientes] = useState([])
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
    direccion: '',
    ciudad: '',
    codigoPostal: '',
    pais: '',
  })

  useEffect(() => {
    loadClientes()
  }, [])

  const loadClientes = async () => {
    setLoading(true)
    try {
      const response = await apiClient.get('/clientes')
      setClientes(response.data)
      setSuccess('')
    } catch (err) {
      setError('Error al cargar clientes')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (query) => {
    if (!query.trim()) {
      loadClientes()
      return
    }
    setSearchLoading(true)
    try {
      const response = await apiClient.get(`/clientes/search?q=${query}`)
      setClientes(response.data)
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
        nombre:       formData.nombre,
        apellido:     formData.apellido,
        correo:       formData.correo,
        telefono:     formData.telefono || null,
        direccion:    formData.direccion || null,
        ciudad:       formData.ciudad || null,
        codigoPostal: formData.codigoPostal || null,
        pais:         formData.pais || null,
      }

      if (editingId) {
        await apiClient.put(`/clientes/${editingId}`, payload)
        setSuccess('Cliente actualizado correctamente')
      } else {
        await apiClient.post('/clientes', payload)
        setSuccess('Cliente creado correctamente')
      }
      resetForm()
      loadClientes()
    } catch (err) {
      setError(err.response?.data?.message || 'Error al guardar cliente')
    }
  }

  const handleEdit = (cliente) => {
    setFormData({
      nombre:       cliente.nombre || '',
      apellido:     cliente.apellido || '',
      correo:       cliente.correo || '',
      telefono:     cliente.telefono || '',
      direccion:    cliente.direccion || '',
      ciudad:       cliente.ciudad || '',
      codigoPostal: cliente.codigoPostal || '',
      pais:         cliente.pais || '',
    })
    setEditingId(cliente.id || cliente.idCliente)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este cliente?')) {
      try {
        await apiClient.delete(`/clientes/${id}`)
        setSuccess('Cliente eliminado correctamente')
        loadClientes()
      } catch (err) {
        setError('Error al eliminar cliente')
      }
    }
  }

  const resetForm = () => {
    setFormData({
      nombre: '',
      apellido: '',
      correo: '',
      telefono: '',
      direccion: '',
      ciudad: '',
      codigoPostal: '',
      pais: '',
    })
    setEditingId(null)
  }

  const columns = [
    { key: 'codigo', label: 'ID' },
    { key: 'nombre', label: 'Nombre' },
    { key: 'apellido', label: 'Apellido' },
    { key: 'correo', label: 'Correo' },
    { key: 'telefono', label: 'Teléfono' },
    { key: 'ciudad', label: 'Ciudad' },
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
        title="Clientes"
        subtitle="Gestiona los clientes del sistema"
        leftPanel={
          <FormCard
            title="Cliente"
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
                  placeholder="Ej: Carlos"
                />
              </FormGroup>

              <FormGroup label="Apellido" required>
                <Input
                  name="apellido"
                  value={formData.apellido}
                  onChange={handleInputChange}
                  placeholder="Ej: López"
                />
              </FormGroup>

              <FormGroup label="Correo" required>
                <Input
                  type="email"
                  name="correo"
                  value={formData.correo}
                  onChange={handleInputChange}
                  placeholder="correo@ejemplo.com"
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

            <FormSection title="Dirección">
              <FormGroup label="Dirección">
                <Input
                  name="direccion"
                  value={formData.direccion}
                  onChange={handleInputChange}
                  placeholder="Calle y número"
                />
              </FormGroup>

              <FormGroup label="Ciudad">
                <Input
                  name="ciudad"
                  value={formData.ciudad}
                  onChange={handleInputChange}
                  placeholder="Ej: Buenos Aires"
                />
              </FormGroup>

              <FormGroup label="Código Postal">
                <Input
                  name="codigoPostal"
                  value={formData.codigoPostal}
                  onChange={handleInputChange}
                  placeholder="Ej: 1425"
                />
              </FormGroup>

              <FormGroup label="País">
                <Input
                  name="pais"
                  value={formData.pais}
                  onChange={handleInputChange}
                  placeholder="Ej: Argentina"
                />
              </FormGroup>
            </FormSection>
          </FormCard>
        }
        rightPanel={
          <TableCard
            title="Clientes Registrados"
            data={clientes}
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
