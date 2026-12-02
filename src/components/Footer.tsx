
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-content">

          {/* Brand */}
          <div className="footer-brand">
            <h3>Oscar<span>.</span></h3>
            <p>Full Stack Developer</p>
          </div>

          {/* Quick links */}
          <div className="footer-links">
            <a href="/">Home</a>
            <a href="/#about">About</a>
            <a href="/#skills">Skills</a>
            <a href="/#experience">Experience</a>
            <a href="/#projects">Projects</a>
            <a href="/#contact">Contact</a>
          </div>

          {/* Social links */}
          <div className="footer-socials">
            <a
              href="https://github.com/Oscar-Ramaphosa"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/oscar-ramaphosa/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>

        </div>

        {/* Copyright */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Oscar Tshimangadzo Ramaphosa.
            All rights reserved.
          </p>

          
        </div>

      </div>
    </footer>
  )
}

export default Footer
