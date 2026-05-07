import { Link, useNavigate, useLocation } from "react-router-dom";
import "./NavbarFooter.css";

function Navbar() {

  const navigate = useNavigate();
  const location = useLocation();

  const isTempleListPage = location.pathname === "/temples";

  return (

    <nav className="navbar navbar-expand-lg navbar-dark custom-navbar">

      <div className="container-fluid align-items-center">

        {/* Logo + App Name */}

        <span className="navbar-brand fw-bold text-white d-flex align-items-center">
          <span className="fs-3 me-2">🛕✨</span>
          <span>DARSHANIKA - THE TEMPLE DIRECTORY</span>
        </span>

        {/* Navigation Links */}

        <div className="collapse navbar-collapse" id="menu">

          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link className="nav-link text-white fw-semibold" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white fw-semibold" to="/temples">
                Temple List
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white fw-semibold" to="/plan">
                Plan Visit
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white fw-semibold" to="/gallery">
                Gallery
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white fw-semibold" to="/faq">
                FAQ
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white fw-semibold" to="/about">
                About
              </Link>
            </li>

          </ul>

        </div>

        {/* Search Temple Button (Hidden on TempleList Page) */}

        {!isTempleListPage && (

          <button
            className="btn btn-warning mx-2 fw-semibold"
            onClick={() => navigate("/temples")}
          >
            🔍 Search Temples
          </button>

        )}
   
        {/* Language Dropdown */}
        <select
          className="form-select form-select-sm w-auto mx-2"
          defaultValue=""
        >
          <option value="" disabled>
            Select Language
          </option>
          <option value="en">English</option>
          <option value="hi">हिंदी </option>
          <option value="mr">मराठी </option>
        </select>

        {/* Toggle Button */}

        <button
          className="navbar-toggler"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
        >
          ☰
        </button>

      </div>

    </nav>

  );

}

export default Navbar;