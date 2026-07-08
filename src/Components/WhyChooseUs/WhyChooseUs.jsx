import { motion } from "framer-motion";
import {
  FaHome,
  FaShieldAlt,
  FaHandshake,
  FaHeadset,
} from "react-icons/fa";

function WhyChooseUs() {

  const features = [
    {
      icon: <FaHome size={45} />,
      title: "Verified Properties",
      desc: "100% verified listings with complete documentation.",
    },
    {
      icon: <FaShieldAlt size={45} />,
      title: "Trusted Service",
      desc: "Reliable and transparent brokerage support.",
    },
    {
      icon: <FaHandshake size={45} />,
      title: "Best Deals",
      desc: "Affordable pricing with premium properties.",
    },
    {
      icon: <FaHeadset size={45} />,
      title: "24/7 Support",
      desc: "Dedicated assistance whenever you need.",
    },
  ];

  return (
    <section className="container py-5">

      {/* Heading */}
      <div className="text-center mb-5">

        <h2 className="fw-bold">
          Why Choose Us
        </h2>

        <p className="text-muted">
          We provide trusted and professional
          real estate services.
        </p>

      </div>

      {/* Cards */}
      <div className="row g-4">

        {features.map((item, index) => (

          <div
            className="col-lg-3 col-md-6 col-sm-12"
            key={index}
          >

            <motion.div
              whileHover={{
                scale: 1.05,
                y: -10,
              }}
              transition={{
                duration: 0.3,
              }}
              className="card border-0 shadow-lg h-100 text-center"
              style={{
                borderRadius: "20px",
                cursor: "pointer",
              }}
            >

              <div className="card-body p-4">

                <div
                  className="mb-3"
                  style={{
                    color: "#0d6efd",
                  }}
                >
                  {item.icon}
                </div>

                <h4 className="fw-bold">
                  {item.title}
                </h4>

                <p className="text-muted">
                  {item.desc}
                </p>

              </div>

            </motion.div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default WhyChooseUs;