import './Stats.css'

const Stats = () => {
  return (
    <div className="stats">
      {/* Item 1 */}
      <div className="stat-card">
        <div className="icon">🛏️</div>
        <h2>1M+ Beds</h2>
        <p>Book your perfect place from an extensive list of options.</p>
      </div>

      {/* Item 2 */}
      <div className="stat-card">
        <div className="icon">🎓</div>
        <h2>800+ Universities</h2>
        <p>Find the best student homes near prestigious universities.</p>
      </div>

      {/* Item 3 */}
      <div className="stat-card">
        <div className="icon">🌍</div>
        <h2>250+ Global Cities</h2>
        <p>We operate in major cities around the world.</p>
      </div>

      {/* Trustpilot */}
      <div className="stat-card trust">
        <h2 className="trust-title">⭐ Trustpilot</h2>

        <div className="stars">
          <span>⭐</span>
          <span>⭐</span>
          <span>⭐</span>
          <span>⭐</span>
          <span>⭐</span>
        </div>

        <p>
          TrustScore <strong>4.8</strong> | <u>9,417 reviews</u>
        </p>
      </div>
    </div>
  )
}

export default Stats
