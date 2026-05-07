import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchTemples } from "../redux/templeSlice";

import SectionTitle from "../components/SectionTitle";
import BannerSlider from "../components/BannerSlider";
import DevoteeQuotesSlider from "../components/DevoteeQuotesSlider";

import "../App.css";

function Home() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { temples } = useSelector(state => state.temples);

  /* ---------------- FETCH TEMPLES ---------------- */

  useEffect(() => {
    dispatch(fetchTemples());
  }, [dispatch]);

  /* ---------------- NAVIGATE WITH CATEGORY ---------------- */

  const openCategory = (category) => {

    navigate("/temples", {
      state: { category }
    });

  };

  return (

    <div className="home-bg">

      {/* -------- Banner -------- */}

      <BannerSlider temples={temples} />

      <div className="container mt-4">

        {/* -------- Temple Cards -------- */}

        <SectionTitle title="Temples" />

        <div className="row">

          {temples.slice(0, 8).map(t => (

            <div className="col-md-3 mb-3" key={t._id}>

              <div className="card shadow h-100">

                <img
                  src={`http://localhost:5000${t.image}`}
                  alt={t.name}
                  className="card-img-top"
                  style={{ height: "180px", objectFit: "cover" }}
                />

                <div className="card-body">

                  <h5>{t.name}</h5>
                  <p className="text-muted">{t.location}</p>

                </div>

                <Link
                  to={`/temple/${t._id}`}
                  className="btn btn-primary"
                >
                  View Details
                </Link>

              </div>

            </div>

          ))}

        </div>

        <Link to="/temples" className="btn btn-success mt-3">
          Explore More
        </Link>

        {/* -------- Gallery Section -------- */}

        <SectionTitle title="Photos & Videos" />

        <div className="row">

          {temples.slice(0, 4).map(t => (

            <div className="col-md-3 col-sm-6 mb-3" key={t._id}>

              <div className="card shadow h-100">

                <img
                  src={`http://localhost:5000${t.image}`}
                  alt={t.name}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover"
                  }}
                />

              </div>

            </div>

          ))}

        </div>

        <Link to="/gallery" className="btn btn-warning mt-3">
          Explore Gallery
        </Link>

        {/* -------- Devotee Quotes -------- */}

        <SectionTitle title="Loved by Devotees" />

        <DevoteeQuotesSlider />

        {/* -------- Explore by Religion -------- */}

        <SectionTitle title="Explore Places by Religion" />

        <div className="row text-center">

          {["Hindu Temple", "Buddha Stupa", "Masjid", "Church", "Jain Temple", "Gurudwara"].map(cat => (

            <div className="col-md-2 mb-2" key={cat}>

              <button
                className="btn btn-outline-primary w-100 shadow"
                onClick={() => openCategory(cat)}
              >
                {cat}
              </button>

            </div>

          ))}

        </div>

        {/* -------- Famous Temples -------- */}

        <SectionTitle title="Most Famous Places" />

        <div className="row">

          {temples.slice(0, 6).map(t => (

            <div className="col-md-2" key={t._id}>

              <div className="card shadow h-100">

                <img
                  src={`http://localhost:5000${t.image}`}
                  alt={t.name}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover"
                  }}
                />

                <div className="card-body text-center">
                  <h6 className="fw-bold">{t.name}</h6>
                </div>

              </div>

            </div>

          ))}

        </div>

        <Link to="/temples" className="btn btn-danger mt-3">
          Explore More
        </Link>

      </div>

    </div>

  );

}

export default Home;