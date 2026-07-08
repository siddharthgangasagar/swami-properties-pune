import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

function Footer() {
  return (
    <footer
      className="mt-5"
      style={{
        background: "#111827",
        color: "white",
      }}
    >
      <div className="container py-5">

        <div className="row">

          {/* Company */}
          <div className="col-lg-4 col-md-6 mb-4">

            <h3
              className="fw-bold"
              style={{ color: "#facc15" }}
            >
              Swami Properties
            </h3>

            <p className="mt-3">
              Your trusted real estate partner for
              buying, selling and renting properties
              across Maharashtra.
            </p>

          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6 mb-4">

            <h5 className="fw-bold">
              Quick Links
            </h5>

            <p>Home</p>
            <p>Properties</p>
            <p>About Us</p>
            <p>Contact</p>

          </div>

          {/* Contact */}
          <div className="col-lg-3 col-md-6 mb-4">

            <h5 className="fw-bold">
              Contact Us
            </h5>

            <p>
              <FaPhoneAlt className="me-2" />
              +91 7020475253
            </p>

            <p>
              <FaEnvelope className="me-2" />
              info@swamiproperties.com
            </p>

            <p>
              <FaMapMarkerAlt className="me-2" />
              hinjewadi, Maharashtra
            </p>

          </div>

          {/* Social */}
          <div className="col-lg-3 col-md-6 mb-4">

            <h5 className="fw-bold">
              Follow Us
            </h5>

            <div className="d-flex gap-3 mt-3">

              <a
                href="https://wa.me/917020475253"
                target="_blank"
                rel="noreferrer"
                className="btn btn-success"
              >
                <FaWhatsapp />
              </a>

              <a
                href="#"
                className="btn btn-primary"
              >
                <FaFacebook />
              </a>

              <a
                href="https://www.instagram.com/therentalguypune/"
                className="btn btn-danger"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="btn btn-info"
              >
                <FaLinkedin />
              </a>

            </div>

          </div>

        </div>

        {/* Bottom */}
        <hr
          style={{
            borderColor: "#374151",
          }}
        />

        <div className="text-center">

          <p className="mb-0">
            © 2026 Swami Properties.
            All Rights Reserved.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;