import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="page">
      <h2>{product.title}</h2>
      <img src={product.thumbnail} width="200" />
      <p>{product.description}</p>
      <h3>₹ {product.price}</h3>
    </div>
  );
}