import { useParams } from "react-router-dom";
import { products } from "../utilis/api";
import { Link } from "react-router-dom";

export default function Product() {
  const { id } = useParams();

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  return (
    <div>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p>₹ {product.price}</p>
      <img src={product.image} alt={product.name} />
      <br /><br />

{/* ✔ Add Buy Now link */}
<Link 
  to={`/BuyNow/${product.id}`}
  style={{ marginRight: "15px", fontWeight: "bold" }}
>
  Buy Now
</Link>
    </div>
  );
}