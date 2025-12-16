import { useState } from 'react';
import TicketList from './components/TicketList';
import TicketForm from './components/TicketForm';
import './App.css';

function App() {
  const [showForm, setShowForm] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleTicketCreated = () => {
    setShowForm(false);
    // Forzar actualización de la lista
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Sistema de Gestión de Tickets de Soporte</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn btn-primary"
        >
          {showForm ? 'Ver Lista' : 'Nuevo Ticket'}
        </button>
      </header>

      <main className="app-main">
        {showForm ? (
          <TicketForm
            onTicketCreated={handleTicketCreated}
            onCancel={() => setShowForm(false)}
          />
        ) : (
          <TicketList key={refreshKey} />
        )}
      </main>
    </div>
  );
}

export default App;
