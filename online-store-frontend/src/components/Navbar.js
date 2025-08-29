import { NavLink } from 'react-router-dom';
import './Navbar.css';

export default function Navbar({ cartCount, user, logout }) {
  return (
    <nav className="navbar">
      <NavLink to="/" className="nav-link" end>
        Home
      </NavLink>
      <NavLink to="/products" className="nav-link">
        Products
      </NavLink>
      <NavLink to="/cart" className="nav-link">
        Cart {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
      </NavLink>
      {user ? (
        <span className="nav-user">
          Hello, {user}{' '}
          <button onClick={logout} className="logout-btn">
            Logout
          </button>
        </span>
      ) : (
        <NavLink to="/login" className="nav-link">
          Login
        </NavLink>
      )}
    </nav>
  );
}
