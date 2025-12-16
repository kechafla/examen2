import axios from 'axios';

// Usar variable de entorno o fallback a localhost
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:9090/api/v1/support-tickets';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const ticketService = {
  // Crear un nuevo ticket
  createTicket: async (ticketData) => {
    const response = await api.post('', ticketData);
    return response.data;
  },

  // Obtener tickets con filtros y paginación
  getTickets: async (filters = {}, page = 0, size = 10, sort = 'createdAt,DESC') => {
    const params = {
      page,
      size,
      sort,
      ...filters,
    };
    
    // Limpiar parámetros undefined o null
    Object.keys(params).forEach(key => {
      if (params[key] === undefined || params[key] === null || params[key] === '') {
        delete params[key];
      }
    });

    const response = await api.get('', { params });
    return response.data;
  },

  // Obtener un ticket por ID
  getTicketById: async (id) => {
    const response = await api.get(`/${id}`);
    return response.data;
  },

  // Actualizar un ticket
  updateTicket: async (id, ticketData) => {
    const response = await api.put(`/${id}`, ticketData);
    return response.data;
  },

  // Eliminar un ticket
  deleteTicket: async (id) => {
    const response = await api.delete(`/${id}`);
    return response.data;
  },
};

export default api;

