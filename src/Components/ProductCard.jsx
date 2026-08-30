import { memo } from "react";
import { Link } from "react-router-dom";
const ProductCard = memo(function ProductCard({ product, addToCart }) {
  const imageUrl =
    product.image || product.image_url || product.photo || product.photo_url;

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-container">
        {imageUrl ? (
          <img src={imageUrl} alt={product.name} className="product-image" />
        ) : (
          <div className="product-placeholder">
            <span>{product.name?.slice(0, 1).toUpperCase()}</span>
          </div>
        )}
      </Link>
      <p className="category">Stock: {product.stock}</p>
      <h3>{product.name}</h3>
      <p className="description-preview">
        {product.description || "No description available."}
      </p>
      <h2 className="price">₹{Number(product.price).toFixed(2)}</h2>
      <button
        className="cart-btn"
        onClick={() => addToCart(product)}
        disabled={product.stock < 1}
      >
        {product.stock < 1 ? "Out of stock" : "Add to Cart"}
      </button>
    </div>
  );
});
export default ProductCard;
