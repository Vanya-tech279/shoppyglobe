import { useDispatch, useSelector } from "react-redux";
import {
  removeFromCart,
  increaseQty,
  decreaseQty,
  clearCart,
} from "../features/cart/cartSlice";
import { Link } from "react-router-dom";

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const total = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="page">
      <h2>🛒 Your Cart</h2>

      {items.length === 0 ? (
        <p>
          Cart is empty. <Link to="/products">Go shopping</Link>
        </p>
      ) : (
        <>
          {items.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.thumbnail} alt={item.title} />

              <div>
                <h3>{item.title}</h3>
                <p>₹ {item.price}</p>

                <div>
                  <button onClick={() => dispatch(decreaseQty(item.id))}>
                    -
                  </button>

                  <span> {item.quantity} </span>

                  <button onClick={() => dispatch(increaseQty(item.id))}>
                    +
                  </button>
                </div>

                <button onClick={() => dispatch(removeFromCart(item.id))}>
                  Remove
                </button>
              </div>
            </div>
          ))}

          <h3>Total: ₹ {total}</h3>

          <button onClick={() => dispatch(clearCart())}>
            Clear Cart
          </button>

          <Link to="/checkout">
            <button>Proceed to Checkout</button>
          </Link>
        </>
      )}
    </div>
  );
}