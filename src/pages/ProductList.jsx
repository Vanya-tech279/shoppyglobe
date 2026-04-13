import { useEffect, useState } from "react";
import ProductItem from "../components/ProductItem";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // FETCH PRODUCTS
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch((err) => {
        console.log("API Error:", err);
        setLoading(false);
      });
  }, []);

  // LOADING UI
  if (loading) {
    return <h2 className="loading">Loading products...</h2>;
  }

  // FILTER PRODUCTS
  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page">

      {/* SEARCH BAR */}
      <div className="search-container">
        <input
          className="search"
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* EMPTY STATE */}
      {filtered.length === 0 ? (
        <div className="empty">
          <h2>😕 No Products Found</h2>
          <p>Try searching something else</p>
        </div>
      ) : (
        /* PRODUCT GRID */
        <div className="product-grid">
          {filtered.map((product) => (
            <ProductItem key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}