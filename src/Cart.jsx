
import { useSelector, useDispatch } from "react-redux";

import {
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  clearCart
} from "./CartSlice";

import { toast } from "react-toastify";

function Cart() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div>
      <h1>My Shopping Cart 🛒</h1>

      {cartItems.length === 0 ? (
        <h2>Your Cart is Empty!</h2>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.name}>
              <img
                src={item.image}
                alt={item.name}
                width="120"
              />

              <h2>{item.name}</h2>
              <p>Price: ₹{item.price}</p>

              <button onClick={() => {
                dispatch(decrementQuantity(item));
                if (item.quantity === 1) {
                  toast.info("Item removed!");
                }
              }}>
                −
              </button>

              <span> {item.quantity} </span>

              <button onClick={() => {
                dispatch(incrementQuantity(item));
                toast.success("Quantity increased!");
              }}>
                +
              </button>

              <h3>
                Subtotal: ₹{item.price * item.quantity}
              </h3>

              <button onClick={() => {
                dispatch(removeFromCart(item));
                toast.error("Item removed from cart!");
              }}>
                Remove
              </button>

              <hr />
            </div>
          ))}

          <h2>Total Price: ₹{totalPrice}</h2>

          <button onClick={() => {
            dispatch(clearCart());
            toast.success("Cart cleared!");
          }}>
            Clear Cart
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
