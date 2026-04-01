import './Hero.css'

const Hero = () => {
  return (
    <div className="hero">
      {/* Overlay */}
      <div className="hero-overlay"></div>

      {/* Content */}
      <div className="hero-content">
        <h1>Home away from home</h1>
        <p>
          Book student accommodations near top universities and cities across
          the globe
        </p>

        {/* Features */}
        <div className="hero-features">
          <span>✔ Verified Properties</span>
          <span>🎧 24x7 Assistance</span>
          <span>💰 Lowest Price Guarantee</span>
        </div>

        {/* Search Bar */}
        <div className="hero-search">
          <input
            type="text"
            placeholder="Search by City University or Property"
          />
          <button>🔍</button>
        </div>
      </div>
    </div>
  )
}

export default Hero
