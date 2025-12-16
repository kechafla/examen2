import { useState, useEffect } from 'react';
import { ticketService } from '../services/api';
import TicketFilters from './TicketFilters';
import TicketEditModal from './TicketEditModal';

const TicketList = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({});
  const [pagination, setPagination] = useState({
    page: 0,
    size: 10,
    totalElements: 0,
    totalPages: 0,
  });
  const [editingTicket, setEditingTicket] = useState(null);
  const [deletingTicketId, setDeletingTicketId] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const fetchTickets = async (page = 0) => {
    setLoading(true);
    setError(null);
    try {
      const response = await ticketService.getTickets(filters, page, pagination.size);
      setTickets(response.content || []);
      setPagination({
        page: response.number || 0,
        size: response.size || 10,
        totalElements: response.totalElements || 0,
        totalPages: response.totalPages || 0,
      });
    } catch (err) {
      console.error('Error al cargar tickets:', err);
      setError('Error al cargar los tickets. Asegúrate de que el backend esté ejecutándose.');
      setTickets([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setPagination(prev => ({ ...prev, page: 0 }));
  };

  const handlePageChange = (newPage) => {
    fetchTickets(newPage);
  };

  const handleEdit = async (ticketId) => {
    try {
      const ticket = await ticketService.getTicketById(ticketId);
      setEditingTicket(ticket);
    } catch (err) {
      console.error('Error al cargar ticket:', err);
      setError('Error al cargar el ticket para editar.');
    }
  };

  const handleDelete = (ticketId) => {
    setDeletingTicketId(ticketId);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = async () => {
    if (!deletingTicketId) return;
    
    setLoading(true);
    try {
      await ticketService.deleteTicket(deletingTicketId);
      setShowDeleteConfirm(false);
      setDeletingTicketId(null);
      // Recargar la lista
      fetchTickets(pagination.page);
    } catch (err) {
      console.error('Error al eliminar ticket:', err);
      setError('Error al eliminar el ticket.');
    } finally {
      setLoading(false);
    }
  };

  const handleTicketUpdated = () => {
    fetchTickets(pagination.page);
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleString('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusBadgeClass = (status) => {
    const statusClasses = {
      OPEN: 'badge-open',
      IN_PROGRESS: 'badge-progress',
      RESOLVED: 'badge-resolved',
      CLOSED: 'badge-closed',
      CANCELLED: 'badge-cancelled',
    };
    return statusClasses[status] || 'badge-default';
  };

  const getPriorityBadgeClass = (priority) => {
    const priorityClasses = {
      LOW: 'badge-low',
      MEDIUM: 'badge-medium',
      HIGH: 'badge-high',
      CRITICAL: 'badge-critical',
    };
    return priorityClasses[priority] || 'badge-default';
  };

  const getStatusLabel = (status) => {
    const labels = {
      OPEN: 'Abierto',
      IN_PROGRESS: 'En Progreso',
      RESOLVED: 'Resuelto',
      CLOSED: 'Cerrado',
      CANCELLED: 'Cancelado',
    };
    return labels[status] || status;
  };

  const getPriorityLabel = (priority) => {
    const labels = {
      LOW: 'Baja',
      MEDIUM: 'Media',
      HIGH: 'Alta',
      CRITICAL: 'Crítica',
    };
    return labels[priority] || priority;
  };

  return (
    <div className="ticket-list-container">
      <h2>Lista de Tickets de Soporte</h2>
      
      <TicketFilters onFilterChange={handleFilterChange} />

      {loading && <div className="loading">Cargando tickets...</div>}
      
      {error && <div className="error-message">{error}</div>}

      {!loading && !error && (
        <>
          <div className="tickets-count">
            Mostrando {tickets.length} de {pagination.totalElements} tickets
          </div>

          {tickets.length === 0 ? (
            <div className="no-tickets">No se encontraron tickets</div>
          ) : (
            <>
              <div className="tickets-table-container">
                <table className="tickets-table">
                  <thead>
                    <tr>
                      <th>Número</th>
                      <th>Solicitante</th>
                      <th>Estado</th>
                      <th>Prioridad</th>
                      <th>Categoría</th>
                      <th>Costo</th>
                      <th>Fecha Creación</th>
                      <th>Fecha Vencimiento</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tickets.map((ticket) => (
                      <tr key={ticket.id}>
                        <td className="ticket-number">{ticket.ticketNumber}</td>
                        <td>{ticket.requesterName}</td>
                        <td>
                          <span className={`badge ${getStatusBadgeClass(ticket.status)}`}>
                            {getStatusLabel(ticket.status)}
                          </span>
                        </td>
                        <td>
                          <span className={`badge ${getPriorityBadgeClass(ticket.priority)}`}>
                            {getPriorityLabel(ticket.priority)}
                          </span>
                        </td>
                        <td>{ticket.category}</td>
                        <td>
                          {ticket.estimatedCost?.toFixed(2)} {ticket.currency}
                        </td>
                        <td>{formatDate(ticket.createdAt)}</td>
                        <td>{ticket.dueDate || '-'}</td>
                        <td className="actions-cell">
                          <button
                            onClick={() => handleEdit(ticket.id)}
                            className="btn-action btn-edit"
                            title="Editar"
                          >
                            ✏️
                          </button>
                          <button
                            onClick={() => handleDelete(ticket.id)}
                            className="btn-action btn-delete"
                            title="Eliminar"
                          >
                            🗑️
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {pagination.totalPages > 1 && (
                <div className="pagination">
                  <button
                    onClick={() => handlePageChange(pagination.page - 1)}
                    disabled={pagination.page === 0}
                    className="btn btn-secondary"
                  >
                    Anterior
                  </button>
                  <span className="page-info">
                    Página {pagination.page + 1} de {pagination.totalPages}
                  </span>
                  <button
                    onClick={() => handlePageChange(pagination.page + 1)}
                    disabled={pagination.page >= pagination.totalPages - 1}
                    className="btn btn-secondary"
                  >
                    Siguiente
                  </button>
                </div>
              )}
            </>
          )}
        </>
      )}

      {/* Modal de Edición */}
      <TicketEditModal
        ticket={editingTicket}
        isOpen={!!editingTicket}
        onClose={() => setEditingTicket(null)}
        onTicketUpdated={handleTicketUpdated}
      />

      {/* Modal de Confirmación de Eliminación */}
      {showDeleteConfirm && (
        <div className="modal-overlay" onClick={() => setShowDeleteConfirm(false)}>
          <div className="modal-content modal-confirm" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Confirmar Eliminación</h2>
              <button className="modal-close" onClick={() => setShowDeleteConfirm(false)}>×</button>
            </div>
            <div className="modal-body">
              <p>¿Estás seguro de que deseas eliminar este ticket? Esta acción no se puede deshacer.</p>
            </div>
            <div className="modal-actions">
              <button
                onClick={confirmDelete}
                className="btn btn-danger"
                disabled={loading}
              >
                {loading ? 'Eliminando...' : 'Eliminar'}
              </button>
              <button
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setDeletingTicketId(null);
                }}
                className="btn btn-secondary"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TicketList;

