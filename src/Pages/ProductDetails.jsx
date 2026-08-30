import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { categoryApi } from "../Services/api";
import { useCart } from "../Context/CartContext";
import Products from "../Data/Products";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [categoryName, setCategoryName] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    // Get product from local data
    const foundProduct = Products.find((p) => p.id === Number(id));
    if (foundProduct) {
      setProduct(foundProduct);

      // Fetch category name
      categoryApi
        .list()
        .then((categories) => {
          const found = categories.find(
            (item) => item.id === foundProduct.category_id,
          );
          setCategoryName(found?.name || "");
        })
        .catch(() => {
          // Use default category names if API fails
          const defaultCategories = {
            1: "Electronics",
            2: "Fashion",
            3: "Home & Living",
            4: "Sports",
            5: "Books",
            6: "Beauty",
            7: "Groceries",
          };
          setCategoryName(defaultCategories[foundProduct.category_id] || "");
        });
    }
  }, [id]);
  if (!product) return <div className="page-message">Loading product...</div>;

  const imageUrl =
    product.image || product.image_url || product.photo || product.photo_url;

  const handleAdd = async () => {
    try {
      await addToCart(product);
      alert("Product added to cart");
    } catch (error) {
      alert(error.message);
    }
  };
  return (
    <main className="product-details">
      <div className="product-image-container product-image-container-large">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={product.name}
            className="product-image product-image-large"
          />
        ) : (
          <div className="product-placeholder product-placeholder-large">
            <span>{product.name?.slice(0, 1).toUpperCase()}</span>
          </div>
        )}
      </div>
      <div className="product-detail-content">
        <Link to="/Product">← Back to products</Link>
        <p className="category">
          {categoryName || `Category #${product.category_id}`}
        </p>
        <h1>{product.name}</h1>
        <h2>₹{Number(product.price).toFixed(2)}</h2>
        <p>{product.description || "No description available."}</p>
        <p>
          <strong>Available stock:</strong> {product.stock}
        </p>
        <button
          className="cart-btn detail-button"
          onClick={handleAdd}
          disabled={product.stock < 1}
        >
          {product.stock < 1 ? "Out of stock" : "Add to Cart"}
        </button>
      </div>
    </main>
  );
}
