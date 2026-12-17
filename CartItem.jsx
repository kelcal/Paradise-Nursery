import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
  selectCartItems,
  selectCartTotal
} from "../features/cart/CartSlice";

export default function CartItem() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  return (
    <main className="page-container cart-page">
      <div className="page-heading">
        <p className="eyebrow">TU SELECCIÓN</p>
        <h1>Carrito de compras</h1>
      </div>

      {items.length === 0 ? (
        <section className="empty-cart">
          <h2>Tu carrito está vacío</h2>
          <p>Descubre nuestras plantas y agrega tus favoritas.</p>
          <Link className="primary-button" to="/plants">Continuar comprando</Link>
        </section>
      ) : (
        <>
          <div className="cart-layout">
            <section className="cart-list">
              {items.map((item) => (
                <article className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div className="cart-item-details">
                    <h2>{item.name}</h2>
                    <p>Precio unitario: ${item.price.toFixed(2)}</p>
                    <p>Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>
                    <div className="quantity-controls">
                      <button aria-label={`Disminuir ${item.name}`} onClick={() => dispatch(decreaseQuantity(item.id))}>−</button>
                      <span>{item.quantity}</span>
                      <button aria-label={`Aumentar ${item.name}`} onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
                      <button className="remove-button" onClick={() => dispatch(removeFromCart(item.id))}>Eliminar</button>
                    </div>
                  </div>
                </article>
              ))}
            </section>

            <aside className="order-summary">
              <h2>Resumen del pedido</h2>
              <div className="summary-line"><span>Artículos</span><span>{items.reduce((sum, item) => sum + item.quantity, 0)}</span></div>
              <div className="summary-line total-line"><strong>Total</strong><strong>${total.toFixed(2)}</strong></div>
              <button className="primary-button checkout-button" onClick={() => window.alert("Próximamente: la opción de pago estará disponible pronto.")}>
                Proceder al pago
              </button>
              <Link className="continue-link" to="/plants">Continuar comprando</Link>
            </aside>
          </div>
        </>
      )}
    </main>
  );
}