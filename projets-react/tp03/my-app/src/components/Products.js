import { faCheckCircle, faCircle, faTrash } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useState } from 'react';

export default function Products() {
  const [Products, setProducts] = useState([
    { id: 1, name: "Computer", price: 2500, checked: false },
    { id: 2, name: "Printer", price: 700, checked: true },
    { id: 3, name: "Smart Phone", price: 1000, checked: false },
  ]);

  const handleCheckProduct = (product) => {
    const newProducts = Products.map(p => {
      if (p.id === product.id) {
        p.checked = !p.checked;
      }
      return p;
    });
    setProducts(newProducts);
  };

  const handleDeleteProduct = (product) => {
    const newProducts = Products.filter(p => p.id !== product.id);
    setProducts(newProducts);
  };

  return (
    <div className="p-1 m-1">
      <div className="row">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <table className="table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Checked</th>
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
