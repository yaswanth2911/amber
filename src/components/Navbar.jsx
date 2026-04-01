import {useEffect, useState} from 'react'
import {Link} from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  const [showSearch, setShowSearch] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 150) {
        setShowSearch(true)
      } else {
        setShowSearch(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="navbar-left">
        <h2 className="logo">amber</h2>
      </div>

      {/* Search Bar (appears on scroll) */}
      <div className={`navbar-search ${showSearch ? 'active' : ''}`}>
        <input
          type="text"
          placeholder="Search by City University or Property"
        />
        <button>🔍</button>
      </div>

      {/* Right Section */}
      <div className="navbar-right">
        <div className="nav-item">🎧 Support</div>
        <div className="nav-item">🌐 En</div>

        <Link to="/login" className="login-btn">
          ⮕ Login
        </Link>

        <div className="menu-icon">☰</div>
      </div>
    </nav>
  )
}

export default Navbar
