import { faCheckCircle, faCircle, faTrash, faEdit } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProducts, deleteProducts, checkProducts } from '../app/app';

export default function Products() {
  const [Products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    handleGetProducts();
  }, []);

  const handleGetProducts = () => {
    getProducts()
      .then(resp => {
        setProducts(resp.data);
      })
      .catch(err => {
        console.log(err);
      });
  };

  const handleCheckProduct = (product) => {
    checkProducts(product).then(resp => {
      const newProducts = Products.map(p => {
        if (p.id === product.id) {
          p.checked = !p.checked;
        }
        return p;
      });
      setProducts(newProducts);
    });
  };

  const handleDeleteProduct = (product) => {
    deleteProducts(product)
      .then(resp => {
        const newProducts = Products.filter(p => p.id !== product.id);
        setProducts(newProducts);
      })
      .catch(err => {
        console.log(err);
      });
  };

  return (
    <div className="p-1 m-1">
      <div className="row">
        <div className="col-md-8">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Liste des Produits</h5>
              <table className="table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Checked</th>
                    <th>Edit</th>
                    <th>Delete</th>
                  </tr>
                </thead>
                <tbody>
                  {Products.map((product) => (
                    <tr key={product.id}>
                      <td>{product.id}</td>
                      <td>{product.name}</td>
                      <td>{product.price}</td>
                      <td>
                        <button
                          onClick={() => handleCheckProduct(product)}
                          className="btn btn-outline-success"
                        >
                          <FontAwesomeIcon icon={product.checked ? faCheckCircle : faCircle} />
                        </button>
                      </td>
                      <td>
                        <button
                          onClick={() => navigate(`/editProduct/${product.id}`)}
                          className="btn btn-outline-primary"
                        >
                          <FontAwesomeIcon icon={faEdit} />
                        </button>
                      </td>
                      <td>
                        <button
                          onClick={() => handleDeleteProduct(product)}
                          className="btn btn-danger"
                        >
                          <FontAwesomeIcon icon={faTrash} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
