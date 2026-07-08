import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="overlay"></div>

      <div className="hero-content">

        <h1>Find Your Dream Property</h1>

        <p>
          Buy • Sell • Rent
        </p>

        <button className="hero-btn">
          Explore Properties
        </button>

      </div>

    </section>
  );
}

export default Hero;