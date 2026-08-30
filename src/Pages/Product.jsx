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
  const [toast, setToast] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    let isMounted = true;

    const fetchProducts = async () => {
      setLoading(true);

      try {
        const [productResponse, categoryResponse] = await Promise.all([
          productApi.search({
            ...(search.trim() ? { search: search.trim() } : {}),
            ...(category !== "all" ? { categoryId: category } : {}),
          }),
          categoryApi.list(),
        ]);

        if (!isMounted) return;

        const normalizedProducts = Array.isArray(productResponse)
          ? productResponse
          : productResponse?.items || productResponse?.products || [];
        const normalizedCategories = Array.isArray(categoryResponse)
          ? categoryResponse
          : categoryResponse?.items || categoryResponse?.categories || [];

        setProducts(normalizedProducts);
        setCategories(normalizedCategories);
      } catch (error) {
        if (!isMounted) return;
        console.error("Failed to load products:", error);
        setProducts([]);
        setCategories([]);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchProducts();

    return () => {
      isMounted = false;
    };
  }, [search, category]);

  const handleAdd = async (product) => {
    try {
      await addToCart(product);
      setToast("Product added to cart");
    } catch (error) {
      const message = error?.message || "Unable to add product to cart";
      window.alert(message);
    }
  };

  return (
    <main>
      {toast && (
        <div className="cart-toast" aria-live="polite">
          {toast}
        </div>
      )}
      <div className="page-heading">
        <h1>Products</h1>
        <p>Products loaded from the ShopSphere backend.</p>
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
            <option key={item.id} value={String(item.id)}>
              {item.name}
            </option>
          ))}
        </select>
      </div>
      {loading ? (
        <div className="page-message">Loading products...</div>
      ) : (
        <div className="products-container">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={handleAdd}
            />
          ))}
        </div>
      )}
      {!loading && products.length === 0 && (
        <div className="page-message">sorry! no products match your search</div>
      )}
    </main>
  );
}
