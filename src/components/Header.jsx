import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function Header() {
  const cart = useSelector((state) => state.cart.items);

  return (
    <div className="header">
      <h2>🛒 ShoppyGlobe</h2>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">
          Cart <span className="badge">{cart.length}</span>
        </Link>
      </nav>
    </div>
  );
}