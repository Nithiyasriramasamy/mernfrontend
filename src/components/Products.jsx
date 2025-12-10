import { Link } from "react-router-dom";
import { products } from "../utilis/api";

export default function Products({ cart = [], setCart = () => {} }) {
  const handleAddToCart = (item) => {
    if (typeof setCart === 'function') {
      setCart([...cart, item]);
    } else {
      console.error('setCart is not a function. Props received:', { cart, setCart });
    }
  };
  return (
    <div>
      <h2>All Products</h2>

      {products.map((item) => (
        <div key={item.id}>
          <h3>{item.name}</h3>
          <p>{item.description}</p>
          <p>₹ {item.price}</p>

          <Link to={`/product/${item.id}`}>
            View Product
          </Link>
  <button onClick={() => handleAddToCart(item)}>Add to Cart</button>
          <hr/>
        </div>
      ))}
    </div>
  );
}