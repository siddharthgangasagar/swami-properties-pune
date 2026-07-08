import { motion } from "framer-motion";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

function CTA() {
  return (
    <section
      className="py-5 my-5"
      style={{
        background:
          "linear-gradient(135deg, #0f172a, #1e293b)",
        borderRadius: "25px",
      }}
    >
      <div className="container">

        <div className="row align-items-center">

          {/* Left Side */}
          <div className="col-lg-7 col-md-12 text-center text-lg-start">

            <h1
              className="fw-bold text-white mb-3"
              style={{ fontSize: "2.5rem" }}
            >
              Looking For Your Dream Property?
            </h1>

            <p
              className="text-light"
              style={{ fontSize: "18px" }}
            >
              Buy, Sell or Rent properties across
              Maharashtra with trusted brokerage
              services and verified listings.
            </p>

          </div>

          {/* Right Side Buttons */}
          <div className="col-lg-5 col-md-12">

            <div className="d-flex flex-column flex-md-row gap-3 justify-content-center">

              {/* Call Button */}
              <motion.a
                whileHover={{
                  scale: 1.05,
                  y: -5,
                }}
                transition={{
                  duration: 0.3,
                }}
                href="tel:+917020475253"
                className="btn btn-warning btn-lg px-4 py-3"
              >
                <FaPhoneAlt className="me-2" />
                Call Now
              </motion.a>

              {/* WhatsApp Button */}
              <motion.a
                whileHover={{
                  scale: 1.05,
                  y: -5,
                }}
                transition={{
                  duration: 0.3,
                }}
                href="https://wa.me/917020475253"
                target="_blank"
                rel="noreferrer"
                className="btn btn-success btn-lg px-4 py-3"
              >
                <FaWhatsapp className="me-2" />
                WhatsApp
              </motion.a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default CTA;