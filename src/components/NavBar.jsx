import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function NavBar() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        📚 Book Buddy
      </Link>
      <nav>
        <NavLink to="/books">Books</NavLink>
        <NavLink to="/account">Account</NavLink>
        {token ? (
          <button onClick={handleLogout} className="link-button">
            Log out
          </button>
        ) : (
          <NavLink to="/login">Log in</NavLink>
        )}
      </nav>
    </header>
  );
}
