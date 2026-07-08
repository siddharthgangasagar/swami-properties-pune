import { motion } from "framer-motion";

function Testimonials() {

  const testimonials = [
    {
      name: "Sakshi Eknar",
      city: "Pune, Maharashtra",
      review:   "Found my dream flat in Kharadi within 2 weeks. The entire process was smooth and professional.",
    },
    {
      name: "Amit Deshmukh",
      city: "Nashik, Maharashtra",
      review:
        "Excellent brokerage service with verified properties and transparent pricing.",
    },
    {
      name: "Priya Kulkarni",
      city: "Nagpur, Maharashtra",
      review:
        "Very supportive team. They helped us find the perfect family home.",
    },
  ];

  return (
    <section className="container py-5">

      {/* Heading */}
      <div className="text-center mb-5">
        <h2 className="fw-bold">
          Client Reviews
        </h2>

        <p className="text-muted">
          Trusted by families across Maharashtra
        </p>
      </div>

      {/* Horizontal Cards */}
      <div className="row g-4">

        {testimonials.map((item, index) => (

          <div
            className="col-lg-4 col-md-6 col-sm-12"
            key={index}
          >

            <motion.div
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              transition={{
                duration: 0.3,
              }}
              className="card shadow border-0 h-100"
              style={{
                borderRadius: "20px",
              }}
            >

              <div className="card-body p-4">

                <div
                  style={{
                    fontSize: "50px",
                    color: "#0d6efd",
                    fontWeight: "bold",
                  }}
                >
                  "
                </div>

                <p className="text-muted">
                  {item.review}
                </p>

                <hr />

                <h5 className="fw-bold mb-1">
                  {item.name}
                </h5>

                <small className="text-secondary">
                  {item.city}
                </small>

              </div>

            </motion.div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Testimonials;