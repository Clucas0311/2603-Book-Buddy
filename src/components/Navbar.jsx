import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { token, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <Link to="/">Book Buddy Library</Link>
      <div className="nav-links">
        <Link to="/">Books</Link>
        {token ? (
          <>
            <Link to="/account">My Account</Link>
            <button
              className="logout"
              onClick={() => {
                logout();
                navigate("/");
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register Here!</Link>
          </>
        )}
      </div>
    </nav>
  );
}
