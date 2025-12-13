import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import CompanyLogo from "../images/CompanyLogo.png";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, isAdmin } = useAuth();

  const isActive = (path) => {
    return location.pathname === path ? "active" : "";
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <img src={CompanyLogo} alt="RTB Home Inspections" className="logo-image" />
        </Link>
        <ul className="navbar-menu">
          <li>
            <Link to="/" className={isActive("/")}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" className={isActive("/about")}>
              About us
            </Link>
          </li>
          <li>
            <Link to="/services" className={isActive("/services")}>
              Services
            </Link>
          </li>
          <li>
            <Link to="/gallery" className={isActive("/gallery")}>
              Gallery
            </Link>
          </li>
          <li>
            <Link to="/reviews" className={isActive("/reviews")}>
              Reviews
            </Link>
          </li>
          <li>
            <Link to="/contact" className={isActive("/contact")}>
              Contact
            </Link>
          </li>
          {user ? (
            <>
              {isAdmin() && (
                <li>
                  <Link to="/admin/dashboard" className={isActive("/admin/dashboard")}>
                    Admin
                  </Link>
                </li>
              )}
              <li>
                <span className="navbar-user">Hello, {user.name}</span>
              </li>
              <li>
                <button onClick={handleLogout} className="navbar-button">
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/signup" className={isActive("/signup")}>
                  Signup 
                </Link>
              </li>
              <li>
                <Link to="/login" className={isActive("/login")}>
                  Login
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

