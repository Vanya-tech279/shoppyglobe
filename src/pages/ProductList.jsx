import { useEffect, useState } from "react";
import ProductItem from "../components/ProductItem";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2 className="loading">Loading products...</h2>;

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );
  if (filtered.length === 0) {
  return (
    <div className="empty">
      <h2>😕 No products found</h2>
      <p>Try searching something else</p>
    </div>
  );
}
  return (
    <div>
      {/* SEARCH BAR */}
     <div className="search-container">
     <input
    className="search"
    placeholder="Search products..."
    onChange={(e) => setSearch(e.target.value)}
  />
</div>

      {/* PRODUCT GRID */}
      <div className="product-grid">
        {filtered.map((product) => (
          <ProductItem key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}