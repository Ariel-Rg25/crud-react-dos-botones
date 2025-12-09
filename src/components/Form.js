import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const Form = () => {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: ''
  });
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      loadProduct();
    }
  }, [id]);

  const loadProduct = async () => {
    const res = await axios.get(`http://localhost:3001/products/${id}`);
    setFormData(res.data);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:3001/products', formData);
    navigate('/');
  };

  const handleUpdateAndStay = async () => {
    try {
      await axios.put(`http://localhost:3001/products/${id}`, formData);
      alert('¡Actualizado! Puedes seguir editando.');
      const res = await axios.get(`http://localhost:3001/products/${id}`);
      setFormData(res.data);
    } catch (error) {
      alert('Error al actualizar');
    }
  };

  const handleUpdateAndBack = async () => {
    try {
      await axios.put(`http://localhost:3001/products/${id}`, formData);
      alert('¡Actualizado! Regresando al listado...');
      navigate('/');
    } catch (error) {
      alert('Error al actualizar');
    }
  };

  return (
    <div>
      <h2>{id ? 'Editar Producto' : 'Crear Producto'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Nombre</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Precio</label>
          <input
            type="number"
            className="form-control"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Descripción</label>
          <textarea
            className="form-control"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
          />
        </div>

        {/* BOTONES DUALES EN EDICIÓN */}
        {id ? (
          <div style={{ marginTop: '25px', display: 'flex', gap: '15px', justifyContent: 'center' }}>
            <button
              type="button"
              onClick={handleUpdateAndStay}
              style={{
                backgroundColor: '#007bff',
                color: 'white',
                padding: '12px 24px',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontSize: '15px'
              }}
            >
              Actualizar y Continuar Editando
            </button>
            <button
              type="button"
              onClick={handleUpdateAndBack}
              style={{
                backgroundColor: '#28a745',
                color: 'white',
                padding: '12px 24px',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontSize: '15px'
              }}
            >
              Actualizar y Regresar a Listado
            </button>
          </div>
        ) : (
          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <button
              type="submit"
              style={{
                backgroundColor: '#17a2b8',
                color: 'white',
                padding: '12px 30px',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontSize: '15px'
              }}
            >
              Crear Producto
            </button>
          </div>
        )}
      </form>
    </div>
  );
};

export default Form;