
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { toast } from "react-toastify";
import "./assets/NonVeg.css";

function NonVeg({ search = "" }) {

  const dispatch = useDispatch();

  const products = [
    {
      name: "Chicken Biryani",
      price: 180,
      image:
        "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=400"
    },
    {
      name: "Chicken Curry",
      price: 150,
      image:
        "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400"
    },
    {
      name: "Fish Fry",
      price: 120,
      image:
        "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=400"
    },
    {
      name: "Grilled Chicken",
      price: 220,
      image:
        "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400"
    },
    {
      name: "Chicken 65",
      price: 160,
      image:
        "https://onestophalal.com/cdn/shop/articles/chicken_65_recipe_800x.jpg?v=1728185058"
    },
    {
      name: "Mutton Curry",
      price: 250,
      image:
        "https://images.unsplash.com/photo-1545247181-516773cae754?w=400"
    }
  ];

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(
      search.toLowerCase()
    )
  );

  // Add to Cart with Toastify
  const handleAddToCart = (product) => {

    dispatch(addToCart(product));

    toast.success(
      `${product.name} added to cart successfully!`
    );

  };

  return (
    <div className="nonveg-container">

      <h1>Non-Veg Food 🍗</h1>

      <p>Delicious food for everyone!</p>

      <div className="nonveg-products">

        {filteredProducts.map((product, index) => (

          <div className="nonveg-card" key={index}>

            <img
              src={product.image}
              alt={product.name}
            />

            <h3>{product.name}</h3>

            <h4>₹{product.price}</h4>

            <button
              onClick={() => handleAddToCart(product)}
            >
              🛒 Add to Cart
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

export default NonVeg;
