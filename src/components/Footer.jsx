import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Column 1 */}
        <div className="footer-col">
          <h2 className="logo">amber</h2>
          <p>
            Book student accommodations near top universities and cities across
            the globe with ease.
          </p>
        </div>

        {/* Column 2 */}
        <div className="footer-col">
          <h4>Explore</h4>
          <ul>
            <li>Student Housing</li>
            <li>Universities</li>
            <li>Cities</li>
            <li>Blog</li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li>About Us</li>
            <li>Careers</li>
            <li>Contact</li>
            <li>Help Center</li>
          </ul>
        </div>

        {/* Column 4 */}
        <div className="footer-col">
          <h4>Follow Us</h4>
          <div className="socials">
            <span>🌐</span>
            <span>📘</span>
            <span>📸</span>
            <span>🐦</span>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>© 2026 amberstudent clone. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
