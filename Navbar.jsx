import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCartCount } from "../features/cart/CartSlice";

export default function Navbar() {
  const cartCount = useSelector(selectCartCount);

  return (
    <header className="navbar">
      <Link className="brand" to="/">Paradise Nursery</Link>
      <nav aria-label="Navegación principal">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/plants">Plantas</NavLink>
        <NavLink to="/cart" className="cart-link">
          Carrito <span className="cart-count">{cartCount}</span>
        </NavLink>
      </nav>
    </header>
  );
}