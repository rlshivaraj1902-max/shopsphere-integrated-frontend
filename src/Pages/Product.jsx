import { useEffect, useState } from "react";
import { categoryApi, productApi } from "../Services/api";
import ProductCard from "../Components/ProductCard";
import { useCart } from "../Context/CartContext";
export default function Product() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  useEffect(() => {
    Promise.all([productApi.list({ limit: 100 }), categoryApi.list()])
      .then(([p, c]) => {
        setProducts(p || []);
        setCategories(c || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);
  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "all" || product.category_id === Number(category)),
  );
  const handleAdd = async (product) => {
    try {
      await addToCart(product);
      alert("Product added to cart");
    } catch (error) {
      alert(error.message);
    }
  };
  return (
    <main>
      <div className="page-heading">
        <h1>Products</h1>
        <p>Products loaded directly from the ShopSphere backend.</p>
      </div>
      <div className="filter-container">
        <input
          type="text"
          placeholder="Search Products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="all">All Categories</option>
          {categories.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </div>
      {loading ? (
        <div className="page-message">Loading products...</div>
      ) : (
        <div className="products-container">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={handleAdd}
            />
          ))}
        </div>
      )}
      {!loading && filteredProducts.length === 0 && (
        <div className="page-message">sorry! no products match your search</div>
      )}
    </main>
  );
}
