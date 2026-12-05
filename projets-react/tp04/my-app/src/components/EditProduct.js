import React, { useState, useEffect } from "react";
import { useParams } from "react-router";
import { getProduct, updateProducts } from "../app/app";

export default function EditProduct() {
  const { id } = useParams();
  const [name, setname] = useState("");
  const [price, setprice] = useState(0);
  const [checked, setchecked] = useState(false);

  useEffect(() => {
    handleGetProductById(id);
  }, []);

  const handleGetProductById = (id) => {
    getProduct(id).then(resp => {
      let product = resp.data;
      setname(product.name);
      setprice(product.price);
      setchecked(product.checked);
    });
  };

  const handleUpdateProduct = (event) => {
    event.preventDefault();
    let product = { id, name, price, checked };
    updateProducts(product).then((resp) => {
      alert(JSON.stringify(resp.data));
    });
  };

  return (
    <div className="row p-1">
      <div className="col-md-6">
        <div className="card">
          <div className="card-body">
            <h5 className="card-title">Modifier Produit #{id}</h5>
            <form onSubmit={handleUpdateProduct}>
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
