import { useParams } from "react-router-dom";
import { products } from "../utilis/api.js";

export default function BuyNow() {
  const { id } = useParams();
  const product = products.find(item => item.id === Number(id));

  return (
    <div>
      <h2>Buy Now</h2>
      {product && (
        <div>
          <h3>{product.name}</h3>
          <p>₹ {product.price}</p>
        </div>
      )}
      <p>Order has been placed successfully</p>
    </div>
  );
}
