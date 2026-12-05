import React, { useState } from 'react';

export default function NewProducts() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState(0);
  const [checked, setChecked] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Produit ajouté: ${name} - ${price} - ${checked}`);
    setName('');
    setPrice(0);
    setChecked(false);
  };

  return (
    <div className="row p-1">
      <div className="col-md-6">
        <div className="card">
          <div className="card-body">
            <h5 className="card-title">Nouveau Produit</h5>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  className="form-control"
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Price</label>
                <input
                  className="form-control"
                  onChange={(e) => setPrice(e.target.value)}
                  value={price}
                  type="number"
                />
              </div>
              <div className="form-check mb-3">
                <input
                  onChange={(e) => setChecked(e.target.checked)}
                  checked={checked}
                  className="form-check-input"
                  type="checkbox"
                />
                <label className="form-check-label">Checked</label>
              </div>
              <button className="btn btn-success">Save</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
