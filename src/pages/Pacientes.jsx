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

export const Pacientes = () => {
  const [pacientes, setPacientes] = useState([])
  const [clientes, setClientes] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchLoading, setSearchLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    nombre: '',
    especie: '',
    raza: '',
    edad: '',
    peso: '',
    color: '',
    alergias: '',
    idCliente: '',
  })

  useEffect(() => {
    loadPacientes()
    loadClientes()
  }, [])

  const loadPacientes = async () => {
    setLoading(true)
    try {
      const response = await apiClient.get('/pacientes')
      setPacientes(response.data)
      setSuccess('')
    } catch (err) {
      setError('Error al cargar pacientes')
    } finally {
      setLoading(false)
    }
  }

  const loadClientes = async () => {
    try {
      const response = await apiClient.get('/clientes')
      setClientes(response.data)
    } catch (err) {
      console.error('Error al cargar clientes')
    }
  }

  const handleSearch = async (query) => {
    if (!query.trim()) {
      loadPacientes()
      return
    }
    setSearchLoading(true)
    try {
      const response = await apiClient.get(`/pacientes/search?q=${query}`)
      setPacientes(response.data)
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
        nombre:    formData.nombre,
        especie:   formData.especie,
        raza:      formData.raza      || null,
        color:     formData.color     || null,
        alergias:  formData.alergias  || null,
        edad:      formData.edad      ? parseFloat(formData.edad)    : null,
        peso:      formData.peso      ? parseFloat(formData.peso)    : null,
        idCliente: formData.idCliente ? parseInt(formData.idCliente) : null,
      }

      if (editingId) {
        await apiClient.put(`/pacientes/${editingId}`, payload)
        setSuccess('Paciente actualizado correctamente')
      } else {
        await apiClient.post('/pacientes', payload)
        setSuccess('Paciente creado correctamente')
      }
      resetForm()
      loadPacientes()
    } catch (err) {
      setError(err.response?.data?.message || 'Error al guardar paciente')
    }
  }

  const handleEdit = (paciente) => {
    setFormData({
      nombre:    paciente.nombre    || '',
      especie:   paciente.especie   || '',
      raza:      paciente.raza      || '',
      edad:      paciente.edad      || '',
      peso:      paciente.peso      || '',
      color:     paciente.color     || '',
      alergias:  paciente.alergias  || '',
      idCliente: paciente.idCliente || paciente.id_cliente || '',
    })
    setEditingId(paciente.id || paciente.idPaciente)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este paciente?')) {
      try {
        await apiClient.delete(`/pacientes/${id}`)
        setSuccess('Paciente eliminado correctamente')
        loadPacientes()
      } catch (err) {
        setError('Error al eliminar paciente')
      }
    }
  }

  const resetForm = () => {
    setFormData({
      nombre: '',
      especie: '',
      raza: '',
      edad: '',
      peso: '',
      color: '',
      alergias: '',
      idCliente: '',
    })
    setEditingId(null)
  }

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'nombre', label: 'Nombre' },
    { key: 'especie', label: 'Especie' },
    { key: 'raza', label: 'Raza' },
    { key: 'edad', label: 'Edad' },
    { key: 'peso', label: 'Peso' },
    { key: 'color', label: 'Color' },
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
        title="Pacientes"
        subtitle="Gestiona los pacientes y su información médica"
        leftPanel={
          <FormCard
            title="Paciente"
            onSubmit={handleSubmit}
            onReset={resetForm}
            isEditing={!!editingId}
            loading={loading}
          >
            <FormSection title="Información Básica">
              <FormGroup label="Nombre" required>
                <Input
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleInputChange}
                  placeholder="Ej: Max"
                />
              </FormGroup>

              <FormGroup label="Especie" required>
                <Input
                  name="especie"
                  value={formData.especie}
                  onChange={handleInputChange}
                  placeholder="Ej: Perro"
                />
              </FormGroup>

              <FormGroup label="Raza">
                <Input
                  name="raza"
                  value={formData.raza}
                  onChange={handleInputChange}
                  placeholder="Ej: Labrador"
                />
              </FormGroup>

              <FormGroup label="Color">
                <Input
                  name="color"
                  value={formData.color}
                  onChange={handleInputChange}
                  placeholder="Ej: Negro"
                />
              </FormGroup>
            </FormSection>

            <FormSection title="Características">
              <FormGroup label="Edad">
                <Input
                  type="number"
                  name="edad"
                  value={formData.edad}
                  onChange={handleInputChange}
                  placeholder="Ej: 5"
                  step="0.1"
                  min="0"
                />
              </FormGroup>

              <FormGroup label="Peso (kg)">
                <Input
                  type="number"
                  name="peso"
                  value={formData.peso}
                  onChange={handleInputChange}
                  placeholder="Ej: 25.5"
                  step="0.1"
                  min="0"
                />
              </FormGroup>

              <FormGroup label="Alergias">
                <Input
                  name="alergias"
                  value={formData.alergias}
                  onChange={handleInputChange}
                  placeholder="Ej: Trigo, Pollo"
                />
              </FormGroup>

              <FormGroup label="Cliente" required>
                <Select
                  name="idCliente"
                  value={formData.idCliente}
                  onChange={handleInputChange}
                  options={clientes.map(c => ({
                    value: c.id || c.idCliente,
                    label: `${c.nombre} ${c.apellido || ''}`
                  }))}
                />
              </FormGroup>
            </FormSection>
          </FormCard>
        }
        rightPanel={
          <TableCard
            title="Pacientes Registrados"
            data={pacientes}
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
