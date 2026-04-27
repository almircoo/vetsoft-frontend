import apiClient from './api'

export const veterinarioService = {
  getAll: () => apiClient.get('/veterinarios'),
  getById: (id) => apiClient.get(`/veterinarios/${id}`),
  create: (data) => apiClient.post('/veterinarios', data),
  update: (id, data) => apiClient.put(`/veterinarios/${id}`, data),
  delete: (id) => apiClient.delete(`/veterinarios/${id}`),
  search: (query) => apiClient.get(`/veterinarios/search?q=${query}`),
}
