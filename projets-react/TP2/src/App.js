import './App.css';
import { Route, Routes, Link, BrowserRouter as Router } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Counter from './Components/Counter';
import Gallery from './Components/Gallery';
import About from './Components/About';

function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand navbar-brand">
        <ul className="navbar-nav">
          <li><Link className="nav-link" to="/home">Home</Link></li>
          <li><Link className="nav-link" to="/counter">Counter</Link></li>
          <li><Link className="nav-link" to="/about">About</Link></li>
          <li><Link className="nav-link" to="/gallery">Gallery</Link></li>
        </ul>
      </nav>
      <div className="container mt-3">
        <Routes>
          <Route path="/home" element={<h3>Bienvenue sur la page Home</h3>} />
          <Route path="/counter" element={<Counter />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
