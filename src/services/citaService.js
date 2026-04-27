import apiClient from './api'

export const citaService = {
  getAll:          ()         => apiClient.get('/citas'),
  getById:         (id)       => apiClient.get(`/citas/${id}`),
  create:          (data)     => apiClient.post('/citas', data),
  update:          (id, data) => apiClient.put(`/citas/${id}`, data),
  delete:          (id)       => apiClient.delete(`/citas/${id}`),
  search:          (query)    => apiClient.get(`/citas/buscar/${query}`),
  getByVeterinario:(vetId)    => apiClient.get(`/citas/veterinario/${vetId}`),
  getByPaciente:   (pacienteId)=> apiClient.get(`/citas/paciente/${pacienteId}`),
}
