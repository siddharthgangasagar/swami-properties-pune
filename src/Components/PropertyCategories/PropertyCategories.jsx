import { motion } from "framer-motion";
import {
  FaBuilding,
  FaHome,
  FaStore,
  FaMapMarkedAlt,
} from "react-icons/fa";

function PropertyCategories() {
  const categories = [
    {
      title: "Apartments",
      icon: <FaBuilding size={40} />,
      count: "250+ Properties",
    },
    {
      title: "Villas",
      icon: <FaHome size={40} />,
      count: "150+ Properties",
    },
    {
      title: "Commercial",
      icon: <FaStore size={40} />,
      count: "100+ Properties",
    },
    {
      title: "Plots",
      icon: <FaMapMarkedAlt size={40} />,
      count: "80+ Properties",
    },
  ];

  return (
    <section className="container py-5">

      <div className="text-center mb-5">
        <h2 className="fw-bold">
          Browse By Category
        </h2>

        <p className="text-muted">
          Explore properties by category
        </p>
      </div>

      <div className="row g-4">

        {categories.map((item, index) => (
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
              className="card border-0 shadow-lg text-center h-100"
              style={{
                borderRadius: "20px",
                cursor: "pointer",
              }}
            >
              <div className="card-body p-5">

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
                  {item.count}
                </p>

              </div>
            </motion.div>
          </div>
        ))}

      </div>

    </section>
  );
}

export default PropertyCategories;