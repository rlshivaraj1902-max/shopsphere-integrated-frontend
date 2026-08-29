import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import { useCart } from "../Context/CartContext";
export default function Navbar() {
  const { isLoggedIn, logout, user } = useAuth();
  const { totalItems } = useCart();
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        ShopSphere
      </Link>
      <ul className="nav-links">
        <li>
          <NavLink to="/">Home</NavLink>
        </li>
        <li>
          <NavLink to="/Product">Products</NavLink>
        </li>
        <li>
          <NavLink to="/Cart">Cart ({totalItems})</NavLink>
        </li>
        {isLoggedIn && (
          <li>
            <NavLink to="/Orders">Orders</NavLink>
          </li>
        )}
        {isLoggedIn ? (
          <>
            <li className="nav-user">Hi, {user?.name}</li>
            <li>
              <button onClick={logout}>Logout</button>
            </li>
          </>
        ) : (
          <li>
            <NavLink to="/Login">Login</NavLink>
          </li>
        )}
      </ul>
    </nav>
  );
}
