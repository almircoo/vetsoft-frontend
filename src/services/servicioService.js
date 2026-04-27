import apiClient from './api'

export const servicioService = {
  getAll: () => apiClient.get('/servicios'),
  getById: (id) => apiClient.get(`/servicios/${id}`),
  create: (data) => apiClient.post('/servicios', data),
  update: (id, data) => apiClient.put(`/servicios/${id}`, data),
  delete: (id) => apiClient.delete(`/servicios/${id}`),
  search: (query) => apiClient.get(`/servicios/search?q=${query}`),
}
