import React, { useState } from "react";
import { saveProducts } from "../app/app";

export default function NewProducts() {
  const [name, setname] = useState("");
  const [price, setprice] = useState(0);
  const [checked, setchecked] = useState(false);

  const handleSaveProduct = (event) => {
    event.preventDefault();
    let product = { name, price, checked };
    saveProducts(product).then((resp) => {
      alert(JSON.stringify(resp.data));
      setname("");
      setprice(0);
      setchecked(false);
    }).catch(err => console.log(err));
  };

  return (
    <div className="row p-1">
      <div className="col-md-6">
        <div className="card">
          <div className="card-body">
            <h5 className="card-title">Nouveau Produit</h5>
            <form onSubmit={handleSaveProduct}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  className="form-control"
                  onChange={(e) => setname(e.target.value)}
                  value={name}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Price</label>
                <input
                  className="form-control"
                  onChange={(e) => setprice(e.target.value)}
                  value={price}
                  type="number"
                />
              </div>
              <div className="form-check mb-3">
                <input
                  onChange={(e) => setchecked(e.target.checked)}
                  checked={checked}
                  className="form-check-input"
                  type="checkbox"
                />
                <label className="form-check-label">Checked</label>
              </div>
              <div>
                <button className="btn btn-success">Save</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
