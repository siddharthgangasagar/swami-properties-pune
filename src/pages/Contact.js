const Contact = () => {
  return (
    <div className="container py-5">

      {/* Heading */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">Contact Us</h1>
        <p className="text-muted">
          Get in touch with our real estate experts for buying,
          selling, or renting properties.
        </p>
      </div>

      <div className="row">

        {/* Contact Information */}
        <div className="col-md-6 mb-4">
          <div className="card shadow p-4 h-100">

            <h3 className="mb-4">Contact Information</h3>

            <p>
              <strong>Company Name:</strong>
              <br />
              swami Propeties Realty
            </p>

            <p>
              <strong>Contact Person:</strong>
              <br />
              Siddharth Gangasagare
            </p>

            <p>
              <strong>Phone:</strong>
              <br />
              +91 7020475253
            </p>

            <p>
              <strong>WhatsApp:</strong>
              <br />
              +91 7020475253
            </p>

            <p>
              <strong>Email:</strong>
              <br />
              info@SwamiPropertiesrealty.com
            </p>

            <p>
              <strong>Office Address:</strong>
              <br />
              Hinjewadi, Maharashtra, India
            </p>

            <p>
              <strong>Working Hours:</strong>
              <br />
              Monday - Saturday
              <br />
              9:00 AM - 9:00 PM
            </p>

          </div>
        </div>

        {/* Contact Form */}
        <div className="col-md-6 mb-4">
          <div className="card shadow p-4">

            <h3 className="mb-4">Send Inquiry</h3>

            <form>

              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Full Name"
                />
              </div>

              <div className="mb-3">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email Address"
                />
              </div>

              <div className="mb-3">
                <input
                  type="tel"
                  className="form-control"
                  placeholder="Mobile Number"
                />
              </div>

              <div className="mb-3">
                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Write your requirements..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn btn-dark w-100"
              >
                Send Inquiry
              </button>

            </form>

          </div>
        </div>

      </div>

      {/* Quick Actions */}
      <div className="text-center mt-5">

        <a
          href="tel:+917020475253"
          className="btn btn-success me-3"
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
  );
};

export default Contact;