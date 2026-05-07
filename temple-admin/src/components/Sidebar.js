import { Link } from "react-router-dom";

function Sidebar({ showSidebar }) {
  return (
    <aside
      className={`
        col-lg-3 col-md-4 bg-light vh-100 p-3
        ${showSidebar ? "d-block" : "d-none d-md-block"}
      `}
    >
      <h5 className="fw-bold mb-3">Admin Menu</h5>

      <ul className="nav flex-column">
        <li className="nav-item mb-2">
          <Link className="nav-link fw-semibold" to="/">
            📊 Dashboard
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link fw-semibold" to="/manage-temples">
            🛕 Manage Temples
          </Link>
        </li>
      </ul>
    </aside>
  );
}

export default Sidebar;
