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

export const Citas = () => {
  const [citas, setCitas] = useState([])
  const [pacientes, setPacientes] = useState([])
  const [veterinarios, setVeterinarios] = useState([])
  const [servicios, setServicios] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchLoading, setSearchLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    fechaHora: '',
    motivo: '',
    notas: '',
    diagnostico: '',
    tratamiento: '',
    estado: 'PROGRAMADA',
    idPaciente: '',
    idVeterinario: '',
    idServicio: '',
  })

  useEffect(() => {
    loadCitas()
    loadRelatedData()
  }, [])

  const loadCitas = async () => {
    setLoading(true)
    try {
      const response = await apiClient.get('/citas')
      setCitas(response.data)
      setSuccess('')
    } catch (err) {
      setError('Error al cargar citas')
    } finally {
      setLoading(false)
    }
  }

  const loadRelatedData = async () => {
    try {
      const [pRes, vRes, sRes] = await Promise.all([
        apiClient.get('/pacientes'),
        apiClient.get('/veterinarios'),
        apiClient.get('/servicios'),
      ])
      setPacientes(pRes.data)
      setVeterinarios(vRes.data)
      setServicios(sRes.data)
    } catch (err) {
      setError('Error al cargar datos relacionados')
    }
  }

  const handleSearch = async (query) => {
    if (!query.trim()) {
      loadCitas()
      return
    }
    setSearchLoading(true)
    try {
      const response = await apiClient.get(`/citas/search?q=${query}`)
      setCitas(response.data)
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
        fechaHora:     formData.fechaHora,
        motivo:        formData.motivo        || null,
        notas:         formData.notas         || null,
        diagnostico:   formData.diagnostico   || null,
        tratamiento:   formData.tratamiento   || null,
        estado:        formData.estado,
        idPaciente:    formData.idPaciente    ? parseInt(formData.idPaciente)    : null,
        idVeterinario: formData.idVeterinario ? parseInt(formData.idVeterinario) : null,
        idServicio:    formData.idServicio    ? parseInt(formData.idServicio)    : null,
      }

      if (editingId) {
        await apiClient.put(`/citas/${editingId}`, payload)
        setSuccess('Cita actualizada correctamente')
      } else {
        await apiClient.post('/citas', payload)
        setSuccess('Cita creada correctamente')
      }
      resetForm()
      loadCitas()
    } catch (err) {
      setError(err.response?.data?.message || 'Error al guardar cita')
    }
  }

  const handleEdit = (cita) => {
    setFormData({
      fechaHora:     cita.fechaHora ? cita.fechaHora.slice(0, 16) : '',
      motivo:        cita.motivo        || '',
      notas:         cita.notas         || '',
      diagnostico:   cita.diagnostico   || '',
      tratamiento:   cita.tratamiento   || '',
      estado:        cita.estado        || 'PROGRAMADA',
      idPaciente:    cita.idPaciente || cita.pacienteId || '',
      idVeterinario: cita.idVeterinario || cita.veterinarioId || '',
      idServicio:    cita.idServicio || cita.servicioId || '',
    })
    setEditingId(cita.id || cita.idCita)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta cita?')) {
      try {
        await apiClient.delete(`/citas/${id}`)
        setSuccess('Cita eliminada correctamente')
        loadCitas()
      } catch (err) {
        setError('Error al eliminar cita')
      }
    }
  }

  const resetForm = () => {
    setFormData({
      fechaHora: '',
      motivo: '',
      notas: '',
      diagnostico: '',
      tratamiento: '',
      estado: 'PROGRAMADA',
      idPaciente: '',
      idVeterinario: '',
      idServicio: '',
    })
    setEditingId(null)
  }

  const columns = [
    { key: 'codigo', label: 'ID' },
    { key: 'fechaHora', label: 'Fecha y Hora' },
    { key: 'motivo', label: 'Motivo' },
    { key: 'estado', label: 'Estado' },
    { key: 'diagnostico', label: 'Diagnóstico' },
    { key: 'tratamiento', label: 'Tratamiento' },
    { key: 'idPaciente', label: 'Paciente' },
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
        title="Citas"
        subtitle="Gestiona las citas veterinarias"
        leftPanel={
          <FormCard
            title="Cita"
            onSubmit={handleSubmit}
            onReset={resetForm}
            isEditing={!!editingId}
            loading={loading}
          >
            <FormSection title="Información General">
              <FormGroup label="Fecha y Hora" required>
                <Input
                  type="datetime-local"
                  name="fechaHora"
                  value={formData.fechaHora}
                  onChange={handleInputChange}
                />
              </FormGroup>

              <FormGroup label="Motivo">
                <Input
                  name="motivo"
                  value={formData.motivo}
                  onChange={handleInputChange}
                  placeholder="Ej: Vacunación anual"
                />
              </FormGroup>

              <FormGroup label="Paciente" required>
                <Select
                  name="idPaciente"
                  value={formData.idPaciente}
                  onChange={handleInputChange}
                  options={pacientes.map(p => ({
                    value: p.id || p.idPaciente,
                    label: p.nombre
                  }))}
                />
              </FormGroup>

              <FormGroup label="Veterinario" required>
                <Select
                  name="idVeterinario"
                  value={formData.idVeterinario}
                  onChange={handleInputChange}
                  options={veterinarios.map(v => ({
                    value: v.id || v.idVeterinario,
                    label: `${v.nombre} ${v.apellido || ''}`
                  }))}
                />
              </FormGroup>
            </FormSection>

            <FormSection title="Detalles Médicos">
              <FormGroup label="Servicio" required>
                <Select
                  name="idServicio"
                  value={formData.idServicio}
                  onChange={handleInputChange}
                  options={servicios.map(s => ({
                    value: s.id || s.idServicio,
                    label: s.nombre
                  }))}
                />
              </FormGroup>

              <FormGroup label="Diagnóstico">
                <Input
                  name="diagnostico"
                  value={formData.diagnostico}
                  onChange={handleInputChange}
                  placeholder="Diagnóstico preliminar"
                />
              </FormGroup>

              <FormGroup label="Tratamiento">
                <Input
                  name="tratamiento"
                  value={formData.tratamiento}
                  onChange={handleInputChange}
                  placeholder="Tratamiento recomendado"
                />
              </FormGroup>

              <FormGroup label="Notas">
                <Input
                  name="notas"
                  value={formData.notas}
                  onChange={handleInputChange}
                  placeholder="Notas adicionales"
                />
              </FormGroup>
            </FormSection>

            <FormSection title="Estado">
              <FormGroup label="Estado" required>
                <Select
                  name="estado"
                  value={formData.estado}
                  onChange={handleInputChange}
                  options={[
                    { value: 'PROGRAMADA', label: 'Programada' },
                    { value: 'CONFIRMADA', label: 'Confirmada' },
                    { value: 'CANCELADA', label: 'Cancelada' },
                  ]}
                />
              </FormGroup>
            </FormSection>
          </FormCard>
        }
        rightPanel={
          <TableCard
            title="Citas Registradas"
            data={citas}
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
