
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import "./Veg.css";

function Veg({ search }) {
  const dispatch = useDispatch();

  const products = [
    {
      name: "Tomato",
      price: 30,
      image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400"
    },
    {
      name: "Potato",
      price: 40,
      image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400"
    },
    {
      name: "Carrot",
      price: 50,
      image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=400"
    },
    {
      name: "Broccoli",
      price: 60,
      image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400"
    }
  ];

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes((search || "").toLowerCase())
  );

  return (
    <div className="veg-container">
      <h1>Fresh Vegetables 🥦</h1>

      <div className="veg-products">
        {filteredProducts.map((product, index) => (
          <div className="veg-card" key={index}>
            <img src={product.image} alt={product.name} />

            <h3>{product.name}</h3>

            <h4>₹{product.price}</h4>

            <button onClick={() => dispatch(addToCart(product))}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p>No products found!</p>
      )}
    </div>
  );
}

export default Veg;
