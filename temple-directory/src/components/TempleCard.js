import { Link } from "react-router-dom";

function TempleCard({ temple }) {
  return (
    <div className="col-md-3 mb-3">
      <div className="card shadow h-100">
        <img src={`http://localhost:5000${temple.image}`} className="card-img-top" height="150" alt={temple.name} />
        <div className="card-body text-center">
          <h6>{temple.name}</h6>
          <p>{temple.location}</p>
          <Link to={`/temple/${temple._id}`} className="btn btn-primary btn-sm">
            View
          </Link>
        </div>
      </div>
    </div>
  );
}

export default TempleCard;
