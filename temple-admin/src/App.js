import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import AdminNavbar from "./components/AdminNavbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import ManageTemples from "./pages/ManageTemples";

function App() {
  const [showSidebar, setShowSidebar] = useState(false);

  return (
    <Router>
      <AdminNavbar toggleSidebar={() => setShowSidebar(!showSidebar)} />

      <div className="container-fluid">
        <div className="row">
          <Sidebar showSidebar={showSidebar} />

          <main className="col-lg-9 col-md-8 col-12 p-4">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/manage-temples" element={<ManageTemples />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
