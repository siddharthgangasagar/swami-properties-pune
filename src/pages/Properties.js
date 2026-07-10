const PropertyDetails = () => {
  return (
    <div className="container py-5">

      {/* Property Title */}
      <div className="mb-4">
        <h1 className="fw-bold">
          Luxury Villa in Kharadi, Pune
        </h1>

        <p className="text-muted">
          📍 Kharadi, Pune, Maharashtra
        </p>
      </div>

      {/* Property Image */}
     {/* Property Images Gallery */}
<div className="mb-5">

  <div className="row g-3">

    {/* Main Image */}
    <div className="col-lg-8 col-md-12">
      <img
        src="https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200"
        alt="Luxury Villa"
        className="img-fluid rounded shadow"
        style={{
          width: "100%",
          height: "400px",
          objectFit: "cover"
        }}
      />
    </div>

    {/* Side Images */}
    <div className="col-lg-4 col-md-12">

      <div className="row g-3">

        <div className="col-6 col-lg-12">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800"
            alt="Bedroom"
            className="img-fluid rounded shadow"
            style={{
              width: "100%",
              height: "190px",
              objectFit: "cover"
            }}
          />
        </div>

        <div className="col-6 col-lg-12">
          <img
            src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800"
            alt="Hall"
            className="img-fluid rounded shadow"
            style={{
              width: "100%",
              height: "190px",
              objectFit: "cover"
            }}
          />
        </div>

      </div>

    </div>

  </div>

</div>

      <div className="row">

        {/* Property Details */}
        <div className="col-lg-8">

          <div className="card shadow mb-4">
            <div className="card-body">

              <h3 className="mb-4">
                Property Details
              </h3>

              <table className="table">

                <tbody>

                  <tr>
                    <th>Property Type</th>
                    <td>Luxury Villa</td>
                  </tr>

                  <tr>
                    <th>Price</th>
                    <td>₹1.5 Crore</td>
                  </tr>

                  <tr>
                    <th>Bedrooms</th>
                    <td>4 BHK</td>
                  </tr>

                  <tr>
                    <th>Bathrooms</th>
                    <td>4</td>
                  </tr>

                  <tr>
                    <th>Area</th>
                    <td>3500 Sq.ft</td>
                  </tr>

                  <tr>
                    <th>Parking</th>
                    <td>2 Cars</td>
                  </tr>

                  <tr>
                    <th>Status</th>
                    <td>Ready To Move</td>
                  </tr>

                </tbody>

              </table>

            </div>
          </div>

          {/* Description */}
          <div className="card shadow">

            <div className="card-body">

              <h3 className="mb-4">
                Description
              </h3>

              <p>
                Experience luxury living in this premium
                4 BHK villa located in the heart of
                Kharadi, Pune. This property offers
                modern architecture, spacious rooms,
                premium interiors, private parking,
                landscaped garden and excellent
                connectivity to IT parks, schools,
                hospitals and shopping malls.
              </p>

            </div>

          </div>

        </div>

        {/* Contact Broker */}
        <div className="col-lg-4">

          <div className="card shadow">

            <div className="card-body">

              <h3 className="mb-4">
                Contact Broker
              </h3>

              <h5>
                Siddharth Gangasagar
              </h5>

              <p>
                Property Consultant
              </p>

              <p>
                📞 +91 7020475253
              </p>

              <p>
                ✉️ info@dreamhomesrealty.com
              </p>

              <div className="d-grid gap-3">

                <a
                  href="tel:+917020475253"
                  className="btn btn-success"
                >
                  📞 Call Now
                </a>

                <a
                  href="https://wa.me/917020475253"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  💬 WhatsApp
                </a>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default PropertyDetails;