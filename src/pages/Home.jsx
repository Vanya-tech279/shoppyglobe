import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home">
      <h1>🛒 Welcome to ShoppyGlobe</h1>
      <p>Your one-stop e-commerce store</p>

      <div className="categories">
        <h3>Shop by Category</h3>

        <div className="cat-grid">
          <Link to="/products" className="cat-card">
            All Products
          </Link>

          <Link to="/products" className="cat-card">
            Electronics
          </Link>

          <Link to="/products" className="cat-card">
            Fashion
          </Link>

          <Link to="/products" className="cat-card">
            Beauty
          </Link>
        </div>
      </div>

      <Link to="/products">
        <button className="shop-btn">Start Shopping</button>
      </Link>
    </div>
  );
}