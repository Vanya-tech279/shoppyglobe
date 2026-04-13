import { useDispatch } from "react-redux";
import { clearCart } from "../features/cart/cartSlice";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const placeOrder = (e) => {
    e.preventDefault();

    alert("🎉 Order Placed Successfully!");
    dispatch(clearCart());

    navigate("/");
  };

  return (
    <div className="page">
      <h2>Checkout</h2>

      <form onSubmit={placeOrder} className="form">
        <input placeholder="Name" required />
        <input placeholder="Address" required />
        <input placeholder="Phone" required />

        <button type="submit">Place Order</button>
      </form>
    </div>
  );
}