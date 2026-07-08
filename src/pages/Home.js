import Hero from "../Components/Hero/Hero";
import FeaturedProperties from "../Components/FeaturedProperties/FeaturedProperties";
import PropertyCategories from "../Components/PropertyCategories/PropertyCategories";
import WhyChooseUs from "../Components/WhyChooseUs/WhyChooseUs";
import PopularLocations from "../Components/PopularLocations/PopularLocations";
import Testimonials from "../Components/Testimonials/Testimonials";
import CTA from "../Components/CTA/CTA";
import Footer from "../Components/Footer/Footer";

function Home() {

  const rentals = [
    {
      id: 1,
      title: "2 BHK Apartment",
      location: "Kharadi, Pune",
      price: "₹18,000/month",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
    },
    {
      id: 2,
      title: "Luxury Villa",
      location: "Baner, Pune",
      price: "₹75,000/month",
      image:
        "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800",
    },
    {
      id: 3,
      title: "3 BHK Flat",
      location: "Wagholi, Pune",
      price: "₹28,000/month",
      image:
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800",
    },
    {
      id: 4,
      title: "Commercial Office",
      location: "Hinjewadi, Pune",
      price: "₹45,000/month",
      image:
        "https://images.unsplash.com/photo-1494526585095-c41746248156?w=800",
    },
    {
      id: 5,
      title: "1 BHK Flat",
      location: "Hadapsar, Pune",
      price: "₹12,000/month",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800",
    },
    {
      id: 6,
      title: "Studio Apartment",
      location: "Viman Nagar, Pune",
      price: "₹15,000/month",
      image:
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800",
    },
    {
      id: 7,
      title: "Penthouse",
      location: "Koregaon Park",
      price: "₹1,20,000/month",
      image:
        "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800",
    },
    {
      id: 8,
      title: "4 BHK Villa",
      location: "Magarpatta",
      price: "₹90,000/month",
      image:
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800",
    },
    {
      id: 9,
      title: "2 BHK Premium",
      location: "Kalyani Nagar",
      price: "₹32,000/month",
      image:
        "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800",
    },
  ];

  return (
    <>
      <Hero />

      {/* Rental Properties */}
      <div className="container py-5">

        <h2 className="text-center fw-bold mb-5">
          Featured Rental Properties
        </h2>

        <div className="row">

          {rentals.map((property) => (
            <div
              className="col-lg-4 col-md-6 col-sm-12 mb-4"
              key={property.id}
            >
              <div className="card h-100 shadow border-0">

                <img
                  src={property.image}
                  className="card-img-top"
                  alt={property.title}
                  style={{
                    height: "250px",
                    objectFit: "cover",
                  }}
                />

                <div className="card-body">

                  <h5 className="card-title">
                    {property.title}
                  </h5>

                  <p className="text-muted">
                    📍 {property.location}
                  </p>

                  <h6 className="text-success">
                    {property.price}
                  </h6>

                  <button className="btn btn-dark w-100">
                    View Details
                  </button>

                </div>

              </div>
            </div>
          ))}

        </div>
      </div>

      <PropertyCategories />
      <WhyChooseUs />
      <PopularLocations />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}

export default Home;