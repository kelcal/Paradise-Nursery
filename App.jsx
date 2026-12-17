import { Routes, Route } from "react-router-dom";
import { Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import AboutUs from "./components/AboutUs";
import ProductList from "./components/ProductList";
import CartItem from "./components/CartItem";

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">NATURALEZA PARA TU HOGAR</p>
          <h1>Paradise Nursery</h1>
          <p>Haz que tu espacio florezca. Encuentra la planta ideal para ti.</p>
          <Link className="primary-button" to="/plants">Comenzar</Link>
        </div>
      </section>
      <AboutUs />
    </main>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/plants" element={<ProductList />} />
        <Route path="/cart" element={<CartItem />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <footer className="footer">© {new Date().getFullYear()} Paradise Nursery. Todos los derechos reservados.</footer>
    </>
  );
}