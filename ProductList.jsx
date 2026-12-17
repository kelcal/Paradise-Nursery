import { useDispatch, useSelector } from "react-redux";
import { addToCart, selectCartItems } from "../features/cart/CartSlice";
import { categories } from "../data/plants";

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);

  const isInCart = (id) => cartItems.some((item) => item.id === id);

  return (
    <main className="page-container">
      <div className="page-heading">
        <p className="eyebrow">NUESTRA COLECCIÓN</p>
        <h1>Encuentra tu próxima planta</h1>
        <p>Explora nuestras plantas de interior y elige tus favoritas.</p>
      </div>

      {categories.map((category) => (
        <section className="category-section" key={category.name}>
          <div className="category-heading">
            <h2>{category.name}</h2>
            <p>{category.description}</p>
          </div>
          <div className="product-grid">
            {category.plants.map((plant) => {
              const added = isInCart(plant.id);
              return (
                <article className="product-card" key={plant.id}>
                  <img src={plant.image} alt={plant.name} loading="lazy" />
                  <div className="product-info">
                    <h3>{plant.name}</h3>
                    <p>{plant.description}</p>
                    <div className="product-bottom">
                      <strong>${plant.price.toFixed(2)}</strong>
                      <button
                        className="primary-button small-button"
                        onClick={() => dispatch(addToCart(plant))}
                        disabled={added}
                      >
                        {added ? "Agregada" : "Agregar al Carrito"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}