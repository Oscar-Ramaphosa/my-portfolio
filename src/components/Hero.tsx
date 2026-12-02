
import './Hero.css'
import ParticleBackground from './ParticleBackground'

function Hero() {
  return (
    <section className="hero-section" id="home">
         <ParticleBackground />
      <div className="container hero-content">

        {/* Introduction */}
        <div className="hero-text">
          <p className="hero-greeting">Hello, I'm</p>

          <h1>
            Oscar <span>Ramaposa</span>
          </h1>

          <h2>Full-Stack Software Developer</h2>

          <p className="hero-description">
            I build and maintain software applications, develop APIs,
            and work with databases to solve real-world problems.
            I'm passionate about learning new technologies and
            continuously improving my development skills.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              View My Work
            </a>

            <a href="#contact" className="secondary-button">
              Get In Touch
            </a>
          </div>
        </div>

        {/* Profile picture */}
        <div className="hero-image">
          <div className="image-circle">
            <img
              src="/images/oscar-profile.jpg"
              alt="Oscar Ramaphosa"
            />
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero
