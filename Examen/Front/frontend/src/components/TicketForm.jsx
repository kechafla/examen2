import { useState } from 'react';
import { ticketService } from '../services/api';

const TicketForm = ({ onTicketCreated, onCancel }) => {
  const [formData, setFormData] = useState({
    ticketNumber: '',
    requesterName: '',
    status: 'OPEN',
    priority: 'LOW',
    category: 'NETWORK',
    estimatedCost: '',
    currency: 'USD',
    dueDate: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Limpiar error del campo cuando el usuario empiece a escribir
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Validar ticket number (formato: ST-YYYY-NNNNNN)
    if (!formData.ticketNumber) {
      newErrors.ticketNumber = 'El número de ticket es requerido';
    } else if (!/^ST-\d{4}-\d{6}$/.test(formData.ticketNumber)) {
      newErrors.ticketNumber = 'Formato inválido. Debe ser: ST-YYYY-NNNNNN';
    }

    // Validar requester name
    if (!formData.requesterName) {
      newErrors.requesterName = 'El nombre del solicitante es requerido';
    } else if (formData.requesterName.length < 3 || formData.requesterName.length > 100) {
      newErrors.requesterName = 'Debe tener entre 3 y 100 caracteres';
    }

    // Validar estimated cost
    if (!formData.estimatedCost) {
      newErrors.estimatedCost = 'El costo estimado es requerido';
    } else {
      const cost = parseFloat(formData.estimatedCost);
      if (isNaN(cost) || cost <= 0) {
        newErrors.estimatedCost = 'Debe ser un número mayor a 0';
      }
    }

    // Validar due date
    if (!formData.dueDate) {
      newErrors.dueDate = 'La fecha de vencimiento es requerida';
    } else {
      const dueDate = new Date(formData.dueDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (dueDate <= today) {
        newErrors.dueDate = 'La fecha debe ser futura';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      const ticketData = {
        ...formData,
        estimatedCost: parseFloat(formData.estimatedCost),
      };
      
      await ticketService.createTicket(ticketData);
      // Resetear formulario
      setFormData({
        ticketNumber: '',
        requesterName: '',
        status: 'OPEN',
        priority: 'LOW',
        category: 'NETWORK',
        estimatedCost: '',
        currency: 'USD',
        dueDate: '',
      });
      setErrors({});
      if (onTicketCreated) {
        onTicketCreated();
      }
    } catch (error) {
      console.error('Error al crear ticket:', error);
      if (error.response?.data?.message) {
        setErrors({ submit: error.response.data.message });
      } else {
        setErrors({ submit: 'Error al crear el ticket. Por favor, intente nuevamente.' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ticket-form-container">
      <h2>Crear Nuevo Ticket</h2>
      <form onSubmit={handleSubmit} className="ticket-form">
        <div className="form-group">
          <label htmlFor="ticketNumber">Número de Ticket *</label>
          <input
            type="text"
            id="ticketNumber"
            name="ticketNumber"
            value={formData.ticketNumber}
            onChange={handleChange}
            placeholder="ST-2025-123456"
            className={errors.ticketNumber ? 'error' : ''}
          />
          {errors.ticketNumber && <span className="error-message">{errors.ticketNumber}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="requesterName">Nombre del Solicitante *</label>
          <input
            type="text"
            id="requesterName"
            name="requesterName"
            value={formData.requesterName}
            onChange={handleChange}
            placeholder="Juan Pérez"
            className={errors.requesterName ? 'error' : ''}
          />
          {errors.requesterName && <span className="error-message">{errors.requesterName}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="status">Estado *</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="OPEN">Abierto</option>
              <option value="IN_PROGRESS">En Progreso</option>
              <option value="RESOLVED">Resuelto</option>
              <option value="CLOSED">Cerrado</option>
              <option value="CANCELLED">Cancelado</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="priority">Prioridad *</label>
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="LOW">Baja</option>
              <option value="MEDIUM">Media</option>
              <option value="HIGH">Alta</option>
              <option value="CRITICAL">Crítica</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="category">Categoría *</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="NETWORK">Red</option>
            <option value="HARDWARE">Hardware</option>
            <option value="SOFTWARE">Software</option>
          </select>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="estimatedCost">Costo Estimado *</label>
            <input
              type="number"
              id="estimatedCost"
              name="estimatedCost"
              value={formData.estimatedCost}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0.01"
              className={errors.estimatedCost ? 'error' : ''}
            />
            {errors.estimatedCost && <span className="error-message">{errors.estimatedCost}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="currency">Moneda *</label>
            <select
              id="currency"
              name="currency"
              value={formData.currency}
              onChange={handleChange}
            >
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="dueDate">Fecha de Vencimiento *</label>
          <input
            type="date"
            id="dueDate"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
            className={errors.dueDate ? 'error' : ''}
          />
          {errors.dueDate && <span className="error-message">{errors.dueDate}</span>}
        </div>

        {errors.submit && <div className="error-message submit-error">{errors.submit}</div>}

        <div className="form-actions">
          <button type="submit" disabled={loading} className="btn btn-primary">
            {loading ? 'Creando...' : 'Crear Ticket'}
          </button>
          {onCancel && (
            <button type="button" onClick={onCancel} className="btn btn-secondary">
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default TicketForm;

