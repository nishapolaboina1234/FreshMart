
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { toast } from "react-toastify";
import "./Veg.css";

function Veg({ search = "" }) {

  const dispatch = useDispatch();

  const vegetables = [
    {
      id: 1,
      name: "Tomato",
      price: 30,
      image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500"
    },
    {
      id: 2,
      name: "Potato",
      price: 40,
      image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500"
    },
    {
      id: 3,
      name: "Onion",
      price: 50,
      image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=500"
    },
    {
      id: 4,
      name: "Carrot",
      price: 60,
      image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500"
    },
    {
      id: 5,
      name: "Cabbage",
      price: 35,
      image: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=500"
    },
    {
      id: 6,
      name: "Capsicum",
      price: 45,
      image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=500"
    }
  ];

  const filteredProducts = vegetables.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart successfully!`);
  };

  return (
    <div className="veg-container">

      <h1>Fresh Vegetables 🥦</h1>

      <p>Freshness and goodness delivered to your table!</p>

      <div className="veg-products">

        {filteredProducts.map((product) => (

          <div className="veg-card" key={product.id}>

            <img src={product.image} alt={product.name} />

            <h3>{product.name}</h3>

            <h4>₹{product.price}</h4>

            <button onClick={() => handleAddToCart(product)}>
              🛒 Add to Cart
            </button>

          </div>

        ))}

        {filteredProducts.length === 0 && (
          <h2>No vegetables found!</h2>
        )}

      </div>

    </div>
  );
}

export default Veg;
