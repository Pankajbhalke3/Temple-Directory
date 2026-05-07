import { useEffect, useState } from "react";

function Dashboard() {
  const [temples, setTemples] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/temples")
      .then(res => res.json())
      .then(data => setTemples(data));
  }, []);

  return (
    <div>
      <h2 className="fw-bold mb-4">Admin Dashboard</h2>

      <div className="row g-3 mb-4">
        <div className="col-xl-4 col-md-6 col-12">
          <div className="card bg-primary text-white shadow">
            <div className="card-body">
              <h6>Total Temples</h6>
              <h2>{temples.length}</h2>
            </div>
          </div>
        </div>

        <div className="col-xl-4 col-md-6 col-12">
          <div className="card bg-success text-white shadow">
            <div className="card-body">
              <h6>Active Records</h6>
              <h2>{temples.length}</h2>
            </div>
          </div>
        </div>

        <div className="col-xl-4 col-md-6 col-12">
          <div className="card bg-warning text-dark shadow">
            <div className="card-body">
              <h6>Images Uploaded</h6>
              <h2>{temples.filter(t => t.image).length}</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow">
        <div className="card-body">
          <h5 className="mb-3">Recently Added Temples</h5>

          <div className="table-responsive">
            <table className="table table-striped">
              <thead className="table-dark">
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Location</th>
                  <th>Deity</th>
                </tr>
              </thead>
              <tbody>
                {temples.slice(0, 5).map(t => (
                  <tr key={t._id}>
                    <td>
                      <img
                        src={`http://localhost:5000${t.image}`}
                        width="60"
                        height="45"
                        alt={t.name}
                        style={{ objectFit: "cover" }}
                      />
                    </td>
                    <td>{t.name}</td>
                    <td>{t.location}</td>
                    <td>{t.deity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Dashboard;
