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

export const Usuarios = () => {
  const [usuarios, setUsuarios] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchLoading, setSearchLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    correo: '',
    contrasena: '',
    rol: 'USUARIO',
  })

  useEffect(() => {
    loadUsuarios()
  }, [])

  const loadUsuarios = async () => {
    setLoading(true)
    try {
      const response = await apiClient.get('/usuarios')
      setUsuarios(response.data)
      setSuccess('')
    } catch (err) {
      setError('Error al cargar usuarios')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (query) => {
    if (!query.trim()) {
      loadUsuarios()
      return
    }
    setSearchLoading(true)
    try {
      const response = await apiClient.get(`/usuarios/search?q=${query}`)
      setUsuarios(response.data)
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
      if (editingId) {
        await apiClient.put(`/usuarios/${editingId}`, formData)
        setSuccess('Usuario actualizado correctamente')
      } else {
        await apiClient.post('/usuarios', formData)
        setSuccess('Usuario creado correctamente')
      }
      resetForm()
      loadUsuarios()
    } catch (err) {
      setError(err.response?.data?.message || 'Error al guardar usuario')
    }
  }

  const handleEdit = (usuario) => {
    setFormData({
      nombre: usuario.nombre || '',
      apellido: usuario.apellido || '',
      correo: usuario.correo || '',
      contrasena: '',
      rol: usuario.rol || 'USUARIO',
    })
    setEditingId(usuario.id || usuario.idUsuario)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este usuario?')) {
      try {
        await apiClient.delete(`/usuarios/${id}`)
        setSuccess('Usuario eliminado correctamente')
        loadUsuarios()
      } catch (err) {
        setError('Error al eliminar usuario')
      }
    }
  }

  const resetForm = () => {
    setFormData({
      nombre: '',
      apellido: '',
      correo: '',
      contrasena: '',
      rol: 'USUARIO',
    })
    setEditingId(null)
  }

  const columns = [
    { key: 'idUsuario', label: 'ID' },
    { key: 'nombre', label: 'Nombre' },
    { key: 'apellido', label: 'Apellido' },
    { key: 'correo', label: 'Correo' },
    { key: 'rol', label: 'Rol' },
    // {
    //   key: 'acciones',
    //   label: 'Acciones',
    //   render: () => null
    // },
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
        title="Usuarios"
        subtitle="Gestiona los usuarios del sistema"
        leftPanel={
          <FormCard
            title="Usuario"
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
                  placeholder="Ej: Juan"
                />
              </FormGroup>

              <FormGroup label="Apellido" required>
                <Input
                  name="apellido"
                  value={formData.apellido}
                  onChange={handleInputChange}
                  placeholder="Ej: García"
                />
              </FormGroup>

              <FormGroup label="Correo" required>
                <Input
                  type="email"
                  name="correo"
                  value={formData.correo}
                  onChange={handleInputChange}
                  placeholder="usuario@ejemplo.com"
                />
              </FormGroup>

              <FormGroup label={editingId ? "Nueva Contraseña" : "Contraseña"} required={!editingId}>
                <Input
                  type="password"
                  name="contrasena"
                  value={formData.contrasena}
                  onChange={handleInputChange}
                  placeholder={editingId ? 'Deja en blanco para mantener' : 'Contraseña segura...'}
                />
              </FormGroup>
            </FormSection>

            <FormSection title="Permisos">
              <FormGroup label="Rol" required>
                <Select
                  name="rol"
                  value={formData.rol}
                  onChange={handleInputChange}
                  options={[
                    { value: 'ADMIN', label: 'Administrador' },
                    { value: 'VETERINARIO', label: 'Veterinario' },
                    { value: 'USUARIO', label: 'Usuario' },
                  ]}
                />
              </FormGroup>
            </FormSection>
          </FormCard>
        }
        rightPanel={
          <TableCard
            title="Usuarios Registrados"
            data={usuarios}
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
