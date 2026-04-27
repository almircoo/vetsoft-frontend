import apiClient from './api'

export const pacienteService = {
  getAll:      ()         => apiClient.get('/pacientes'),
  getById:     (id)       => apiClient.get(`/pacientes/${id}`),
  create:      (data)     => apiClient.post('/pacientes', data),
  update:      (id, data) => apiClient.put(`/pacientes/${id}`, data),
  delete:      (id)       => apiClient.delete(`/pacientes/${id}`),
  search:      (query)    => apiClient.get(`/pacientes/buscar/${query}`),
  getByCliente:(clienteId)=> apiClient.get(`/pacientes/cliente/${clienteId}`),
}
