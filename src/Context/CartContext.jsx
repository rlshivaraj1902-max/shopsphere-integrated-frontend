import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { cartApi, productApi } from "../Services/api";
import { useAuth } from "./AuthContext";
const CartContext = createContext(null);
export function CartProvider({ children }) {
  const { isLoggedIn } = useAuth();
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const refreshCart = useCallback(async () => {
    if (!isLoggedIn) {
      setCart([]);
      return;
    }
    setLoading(true);
    try {
      const response = await cartApi.get();
      const items = await Promise.all(
        (response.items || []).map(async (item) => ({
          ...item,
          product: await productApi.get(item.product_id),
        })),
      );
      setCart(items);
    } catch (error) {
      console.error("Unable to load cart:", error);
    } finally {
      setLoading(false);
    }
  }, [isLoggedIn]);
  useEffect(() => {
    refreshCart();
  }, [refreshCart]);
  const addToCart = async (product, quantity = 1) => {
    if (!isLoggedIn)
      throw new Error("Please login before adding items to your cart.");
    if (product.stock < quantity)
      throw new Error("Not enough stock available.");
    await cartApi.add(product.id, quantity);
    await refreshCart();
  };
  const increaseQuantity = async (item) => {
    if (item.quantity >= item.product.stock) return;
    await cartApi.update(item.id, item.quantity + 1);
    await refreshCart();
  };
  const decreaseQuantity = async (item) => {
    if (item.quantity <= 1) await cartApi.remove(item.id);
    else await cartApi.update(item.id, item.quantity - 1);
    await refreshCart();
  };
  const removeFromCart = async (itemId) => {
    await cartApi.remove(itemId);
    await refreshCart();
  };
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const value = useMemo(
    () => ({
      cart,
      loading,
      totalItems,
      totalPrice,
      addToCart,
      increaseQuantity,
      decreaseQuantity,
      removeFromCart,
      refreshCart,
    }),
    [cart, loading, totalItems, totalPrice, refreshCart],
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart() {
  return useContext(CartContext);
}
