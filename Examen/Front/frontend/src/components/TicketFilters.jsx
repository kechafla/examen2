import { useState } from 'react';

const TicketFilters = ({ onFilterChange }) => {
  const [filters, setFilters] = useState({
    q: '',
    status: '',
    currency: '',
    minCost: '',
    maxCost: '',
    from: '',
    to: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Convertir valores vacíos a undefined para que no se envíen en la petición
    const cleanFilters = {};
    Object.keys(filters).forEach(key => {
      if (filters[key] !== '') {
        cleanFilters[key] = filters[key];
      }
    });
    onFilterChange(cleanFilters);
  };

  const handleReset = () => {
    const emptyFilters = {
      q: '',
      status: '',
      currency: '',
      minCost: '',
      maxCost: '',
      from: '',
      to: '',
    };
    setFilters(emptyFilters);
    onFilterChange({});
  };

  return (
    <div className="filters-container">
      <h3>Filtros</h3>
      <form onSubmit={handleSubmit} className="filters-form">
        <div className="filters-grid">
          <div className="filter-group">
            <label htmlFor="q">Búsqueda</label>
            <input
              type="text"
              id="q"
              name="q"
              value={filters.q}
              onChange={handleChange}
              placeholder="Buscar por número o solicitante..."
            />
          </div>

          <div className="filter-group">
            <label htmlFor="status">Estado</label>
            <select
              id="status"
              name="status"
              value={filters.status}
              onChange={handleChange}
            >
              <option value="">Todos</option>
              <option value="OPEN">Abierto</option>
              <option value="IN_PROGRESS">En Progreso</option>
              <option value="RESOLVED">Resuelto</option>
              <option value="CLOSED">Cerrado</option>
              <option value="CANCELLED">Cancelado</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="currency">Moneda</label>
            <select
              id="currency"
              name="currency"
              value={filters.currency}
              onChange={handleChange}
            >
              <option value="">Todas</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="minCost">Costo Mínimo</label>
            <input
              type="number"
              id="minCost"
              name="minCost"
              value={filters.minCost}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0"
            />
          </div>

          <div className="filter-group">
            <label htmlFor="maxCost">Costo Máximo</label>
            <input
              type="number"
              id="maxCost"
              name="maxCost"
              value={filters.maxCost}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0"
            />
          </div>

          <div className="filter-group">
            <label htmlFor="from">Fecha Desde</label>
            <input
              type="datetime-local"
              id="from"
              name="from"
              value={filters.from}
              onChange={handleChange}
            />
          </div>

          <div className="filter-group">
            <label htmlFor="to">Fecha Hasta</label>
            <input
              type="datetime-local"
              id="to"
              name="to"
              value={filters.to}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="filters-actions">
          <button type="submit" className="btn btn-primary">
            Aplicar Filtros
          </button>
          <button type="button" onClick={handleReset} className="btn btn-secondary">
            Limpiar
          </button>
        </div>
      </form>
    </div>
  );
};

export default TicketFilters;

