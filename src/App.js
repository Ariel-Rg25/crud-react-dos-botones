import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import List from './components/List';
import Form from './components/Form';

function App() {
  return (
    <Router>
      <div className="container mt-5">
        <h1 className="text-center mb-4">CRUD con JSON Server</h1>
        <nav className="mb-4">
          <Link to="/" className="btn btn-primary me-2">Listado</Link>
          <Link to="/new" className="btn btn-success">Crear Nuevo</Link>
        </nav>
        <Routes>
          <Route path="/" element={<List />} />
          <Route path="/new" element={<Form />} />
          <Route path="/edit/:id" element={<Form />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;