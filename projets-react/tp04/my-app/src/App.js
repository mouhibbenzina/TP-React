import { BrowserRouter } from 'react-router-dom';
import './App.css';
import Home from './components/Home';
import Products from './components/Products';
import NewProducts from './components/NewProducts';
import EditProduct from './components/EditProduct';
import React, { useState, useEffect } from 'react';
import { Route, Routes, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [currentRoute, setCurrentRoute] = useState('Home');

  useEffect(() => {
    const path = window.location.pathname;
    setCurrentRoute(path.slice(1, path.length) || 'Home');
  }, []);

  return (
    <BrowserRouter>
      <nav className="p-1 border border-info">
        <ul className="nav nav-pills">
          <li>
            <Link
              onClick={() => setCurrentRoute('Home')}
              className={currentRoute === 'Home' ? 'btn btn-info ms-1' : 'btn btn-outline-info ms-1'}
              to="/Home"
            >
              Home
            </Link>
            <Link
              onClick={() => setCurrentRoute('Products')}
              className={currentRoute === 'Products' ? 'btn btn-info ms-1' : 'btn btn-outline-info ms-1'}
              to="/Products"
            >
              Products
            </Link>
            <Link
              onClick={() => setCurrentRoute('NewProducts')}
              className={currentRoute === 'NewProducts' ? 'btn btn-info ms-1' : 'btn btn-outline-info ms-1'}
              to="/NewProducts"
            >
              New Product
            </Link>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/Home" element={<Home />}></Route>
        <Route path="/Products" element={<Products />}></Route>
        <Route path="/NewProducts" element={<NewProducts />}></Route>
        <Route path="/editProduct/:id" element={<EditProduct />}></Route>
        <Route path="/" element={<Home />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
