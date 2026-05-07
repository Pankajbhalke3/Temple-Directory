import { useEffect, useState } from "react";
import TempleForm from "../components/TempleForm";
import TempleTable from "../components/TempleTable";

function ManageTemples() {
  const [temples, setTemples] = useState([]);
  const [editTemple, setEditTemple] = useState(null);
  const [viewTemple, setViewTemple] = useState(null);

  const fetchTemples = async () => {
    const res = await fetch("http://localhost:5000/api/temples");
    const data = await res.json();
    setTemples(data);
  };

  useEffect(() => {
    fetchTemples();
  }, []);

  const deleteTemple = async (id) => {
    if (!window.confirm("Are you sure you want to delete this temple?")) return;

    await fetch(`http://localhost:5000/api/temples/${id}`, {
      method: "DELETE"
    });

    fetchTemples();
  };

  return (
    <div className="container mt-4 mb-5">

      {/* ADD / EDIT FORM */}
      <TempleForm
        fetchTemples={fetchTemples}
        editTemple={editTemple}
        setEditTemple={setEditTemple}
      />

      {/* TABLE */}
      <TempleTable
        temples={temples}
        onEdit={(t) => {
          setEditTemple(t);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onDelete={deleteTemple}
        onView={(t) => setViewTemple(t)}
      />

      {/* VIEW MODAL */}
      {viewTemple && (
        <div className="modal fade show d-block" style={{ background: "rgba(0,0,0,0.6)" }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title">{viewTemple.name}</h5>
                <button className="btn-close" onClick={() => setViewTemple(null)} />
              </div>

              <div className="modal-body">
                <p><strong>Location:</strong> {viewTemple.location}</p>
                <p><strong>Deity:</strong> {viewTemple.deity}</p>
                <p><strong>Category:</strong> {viewTemple.category}</p>
                <p><strong>Timings:</strong> {viewTemple.timings}</p>

                <hr />

                <h6>Short Information</h6>
                <p>{viewTemple.history}</p>

                <h6>Abhishek Details</h6>
                <p>{viewTemple.abhishekDetails}</p>

                <h6>Pooja Details</h6>
                <p>{viewTemple.poojaDetails}</p>

                <h6>Major Festivals</h6>
                <p>{viewTemple.bhandaraYatraDetails}</p>

                <h6>Bhojan Prasadi</h6>
                <p>{viewTemple.bhojanPrasadi}</p>

                <h6>Trustees</h6>
                <table className="table table-bordered">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Position</th>
                      <th>Contact</th>
                    </tr>
                  </thead>
                  <tbody>
                    {viewTemple.trustees?.map((t, i) => (
                      <tr key={i}>
                        <td>{t.name}</td>
                        <td>{t.position}</td>
                        <td>{t.contact}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setViewTemple(null)}>
                  Close
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default ManageTemples;
