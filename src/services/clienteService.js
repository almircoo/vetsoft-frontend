import apiClient from './api'

export const clienteService = {
  getAll: () => apiClient.get('/clientes'),
  getById: (id) => apiClient.get(`/clientes/${id}`),
  create: (data) => apiClient.post('/clientes', data),
  update: (id, data) => apiClient.put(`/clientes/${id}`, data),
  delete: (id) => apiClient.delete(`/clientes/${id}`),
  search: (query) => apiClient.get(`/clientes/search?q=${query}`),
}
