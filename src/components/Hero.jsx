function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <div className="hero-tag">
          ✨ Award Winning Experience
        </div>

        <h1>
          Create
          <span> Extraordinary </span>
          Experiences
        </h1>

        <p className="hero-description">
          Beautiful interfaces, unforgettable experiences,
          and premium digital products built with passion.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">
            Explore Now
          </button>

          <button className="secondary-btn">
            Learn More
          </button>
        </div>

      </div>

      <div className="hero-image">

        <div className="orb orb1"></div>
        <div className="orb orb2"></div>
        <div className="orb orb3"></div>

        <div className="glass-card card1">
          <h3>10K+</h3>
          <p>Happy Clients</p>
        </div>

        <div className="glass-card card2">
          <h3>95%</h3>
          <p>Success Rate</p>
        </div>

        <div className="glass-card card3">
          <h3>24/7</h3>
          <p>Support</p>
        </div>

      </div>

    </section>
  );
}

export default Hero;