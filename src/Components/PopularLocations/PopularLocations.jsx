import { motion } from "framer-motion";

function PopularLocations() {

  const locations = [
    {
      name: "Kharadi",
      properties: "250+ Properties",
      image:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    },
    {
      name: "Wagholi",
      properties: "180+ Properties",
      image:
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800",
    },
    {
      name: "Hinjewadi",
      properties: "320+ Properties",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
    },
    {
      name: "Baner",
      properties: "210+ Properties",
      image:
        "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800",
    },
    {
      name: "Viman Nagar",
      properties: "190+ Properties",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800",
    },
    {
      name: "Hadapsar",
      properties: "160+ Properties",
      image:
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800",
    },
  ];

  return (
    <section className="container py-5">

      {/* Heading */}
      <div className="text-center mb-5">

        <h2 className="fw-bold">
          Popular Locations
        </h2>

        <p className="text-muted">
          Explore trending real estate locations
        </p>

      </div>

      {/* Cards */}
      <div className="row g-4">

        {locations.map((location, index) => (

          <div
            className="col-lg-4 col-md-6 col-sm-12"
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
              className="card border-0 shadow-lg overflow-hidden"
              style={{
                borderRadius: "20px",
                cursor: "pointer",
              }}
            >

              {/* Image */}
              <div
                style={{
                  height: "250px",
                  overflow: "hidden",
                }}
              >
                <img
                  src={location.image}
                  alt={location.name}
                  className="w-100 h-100"
                  style={{
                    objectFit: "cover",
                  }}
                />
              </div>

              {/* Content */}
              <div className="card-body text-center">

                <h4 className="fw-bold">
                  {location.name}
                </h4>

                <p className="text-muted">
                  {location.properties}
                </p>

                <button className="btn btn-dark">
                  Explore
                </button>

              </div>

            </motion.div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default PopularLocations;