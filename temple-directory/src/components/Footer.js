import "./NavbarFooter.css";

function Footer() {
  return (
    <footer className="custom-footer text-white mt-5">
      <div className="container text-center p-4">

        <h5 className="fw-bold">DARSHANIKA - The Temple Directory</h5>
        <p>Explore spiritual places with ease</p>

        <div className="row mt-3">
          <div className="col-md-4">
            <h6>Quick Links</h6>
            <p>Home</p>
            <p>Temple List</p>
            <p>Gallery</p>
          </div>

          <div className="col-md-4">
            <h6>Contact</h6>
            <p>Email: darshanika@gmail.com</p>
            <p>Phone: +91 9876543210</p>
          </div>

          <div className="col-md-4">
            <h6>Languages</h6>
            <p>English</p>
            <p>Hindi</p>
            <p>Marathi</p>
          </div>
        </div>

        <hr />

        <p className="mb-0">
          © 2026 DARSHANIKA | All Rights Reserved
        </p>

      </div>
    </footer>
  );
}

export default Footer;
