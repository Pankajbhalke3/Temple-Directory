import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./Gallery.css";

function Gallery() {
  const { id } = useParams(); // temple id
  const navigate = useNavigate();

  const [temples, setTemples] = useState([]);
  const [temple, setTemple] = useState(null);

  const [preview, setPreview] = useState(null);
  const [isVideo, setIsVideo] = useState(false);

  useEffect(() => {
    if (id) {
      fetch(`http://localhost:5000/api/temples/${id}`)
        .then(res => res.json())
        .then(data => setTemple(data));
    } else {
      fetch("http://localhost:5000/api/temples")
        .then(res => res.json())
        .then(data => setTemples(data));
    }
  }, [id]);

  /* ---------------- FOLDER VIEW ---------------- */
  if (!id) {
    return (
      <div className="container mt-4 mb-5">
        <h2 className="text-center fw-bold mb-4">🖼 Temple Galleries</h2>

        <div className="row">
          {temples.map(t => (
            <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={t._id}>
              <div
                className="gallery-folder-card"
                onClick={() => navigate(`/gallery/${t._id}`)}
              >
                <img
                  src={`http://localhost:5000${t.image}`}
                  alt={t.name}
                />
                <div className="folder-overlay">
                  <h6>{t.name}</h6>
                  <p>View Photos & Videos</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* ---------------- SINGLE TEMPLE GALLERY ---------------- */
  if (!temple) {
    return <h4 className="text-center mt-5">Loading gallery...</h4>;
  }

  return (
    <div className="container mt-4 mb-5">
      <h2 className="text-center fw-bold mb-2">
        {temple.name}
      </h2>
      <p className="text-center text-muted mb-4">
        Photos & Videos Gallery
      </p>

      <div className="text-center mb-3">
        <button
          className="btn btn-outline-secondary"
          onClick={() => navigate("/temples")}
        >
          ⬅ Back to All Temples
        </button>
      </div>

      <div className="row">
        {temple.gallery.map((file, index) => {
          const video = file.endsWith(".mp4") || file.endsWith(".webm");

          return (
            <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={index}>
              <div
                className="gallery-item"
                onClick={() => {
                  setPreview(`http://localhost:5000${file}`);
                  setIsVideo(video);
                }}
              >
                {video ? (
                  <video src={`http://localhost:5000${file}`} />
                ) : (
                  <img
                    src={`http://localhost:5000${file}`}
                    alt="Temple Media"
                  />
                )}
                <div className="media-type">
                  {video ? "🎥 Video" : "📷 Photo"}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ---------- FULL SCREEN MODAL ---------- */}
      {preview && (
        <div className="fullscreen-overlay">
          <span className="close-btn" onClick={() => setPreview(null)}>✖</span>

          {isVideo ? (
            <video
              src={preview}
              controls
              autoPlay
              className="fullscreen-media"
            />
          ) : (
            <img
              src={preview}
              alt="Full View"
              className="fullscreen-media"
            />
          )}
        </div>
      )}
    </div>
  );
}

export default Gallery;
