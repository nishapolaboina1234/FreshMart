
import { useSelector, useDispatch } from "react-redux";

import {
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  clearCart
} from "./CartSlice";

import { toast } from "react-toastify";
import "./Cart.css";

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
    <div className="cart-container">

      <h1 className="cart-title">
        My Shopping Cart 🛒
      </h1>

      {cartItems.length === 0 ? (
        <div className="cart-empty">
          <h2>Your Cart is Empty! 🛍️</h2>
          <p>Add some fresh products to your cart.</p>
        </div>
      ) : (
        <>
          {cartItems.map((item) => (
            <div className="cart-item" key={item.name}>

              <img
                src={item.image}
                alt={item.name}
              />

              <div className="cart-item-details">

                <h2>{item.name}</h2>

                <p>Price: ₹{item.price}</p>

                <div className="quantity-controls">

                  <button onClick={() => {
                    dispatch(decrementQuantity(item));

                    if (item.quantity === 1) {
                      toast.info("Item removed!");
                    }
                  }}>
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => {
                    dispatch(incrementQuantity(item));
                    toast.success("Quantity increased!");
                  }}>
                    +
                  </button>

                </div>

                <h3 className="cart-subtotal">
                  Subtotal: ₹{item.price * item.quantity}
                </h3>

                <button
                  className="remove-btn"
                  onClick={() => {
                    dispatch(removeFromCart(item));
                    toast.error("Item removed from cart!");
                  }}
                >
                  Remove
                </button>

              </div>
            </div>
          ))}

          <div className="cart-summary">

            <h2>Total Price: ₹{totalPrice}</h2>

            <button
              className="clear-cart-btn"
              onClick={() => {
                dispatch(clearCart());
                toast.success("Cart cleared!");
              }}
            >
              Clear Cart
            </button>

          </div>
        </>
      )}

    </div>
  );
}

export default Cart;
