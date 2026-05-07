function AdminNavbar({ toggleSidebar }) {
  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <button
        className="btn btn-outline-light d-md-none"
        onClick={toggleSidebar}
      >
        ☰
      </button>

      <span className="navbar-brand ms-2 fw-bold">
        🛕 Temple Admin Panel
      </span>
    </nav>
  );
}

export default AdminNavbar;
