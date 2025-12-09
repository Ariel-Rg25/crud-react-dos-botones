import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const List = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const res = await axios.get('http://localhost:3001/products');
    setProducts(res.data);
  };

  const deleteProduct = async (id) => {
    if (window.confirm('¿Seguro que quieres eliminar?')) {
      await axios.delete(`http://localhost:3001/products/${id}`);
      loadProducts();
    }
  };

  return (
    <div>
      <h2>Listado de Productos</h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Descripción</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>${p.price}</td>
              <td>{p.description}</td>
              <td>
                <Link to={`/edit/${p.id}`} className="btn btn-warning btn-sm me-2">Editar</Link>
                <button onClick={() => deleteProduct(p.id)} className="btn btn-danger btn-sm">Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default List;