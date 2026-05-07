function TempleTable({ temples, onEdit, onDelete, onView }) {
  return (
    <div className="card shadow mt-4">
      <div className="card-header bg-dark text-white">
        <h5 className="mb-0">Temple List</h5>
      </div>

      <div className="table-responsive">
        <table className="table table-bordered mb-0 text-center">
          <thead className="table-secondary">
            <tr>
              <th>Temple Name</th>
              <th>Category</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {temples.length === 0 ? (
              <tr>
                <td colSpan="3">No temples found</td>
              </tr>
            ) : (
              temples.map((t) => (
                <tr key={t._id}>
                  <td>{t.name}</td>
                  <td>{t.category}</td>
                  <td>
                    <button
                      className="btn btn-info btn-sm me-2"
                      onClick={() => onView(t)}
                    >
                      View
                    </button>

                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => onEdit(t)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => onDelete(t._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TempleTable;
