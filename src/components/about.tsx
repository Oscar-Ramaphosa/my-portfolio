
import './About.css'
import ParticleBackground from './ParticleBackground'

function About() {
  return (
    <section className="about-section" id="about">
        <ParticleBackground />
      <div className="container about-content">

        {/* About introduction */}
        <div className="about-text">
          <p className="section-label">GET TO KNOW ME</p>

          <h2>
            About <span>Me</span>
          </h2>

          <p>
            I'm a Software Developer with a passion for building
            practical software solutions and solving real-world
            problems. I currently work at Alpine IT, where I develop
            and maintain applications, build APIs and work with
            databases to deliver new features and improve existing
            systems.
          </p>

          <p>
            My experience spans backend and frontend development,
            with a strong focus on Python, C# and .NET technologies. I also
            enjoy exploring new technologies, improving my skills
            and taking on challenges that push me to grow as a developer.
          </p>

          <p>
            I believe good software development is about more than
            writing code. It's about understanding problems,
            thinking critically and building solutions that make
            a meaningful difference.
          </p>
        </div>

        {/* Professional highlights */}
        <div className="about-highlights">
          <div className="highlight-card">
            <h3>Development</h3>
            <p>
              Building and maintaining applications,
              APIs and software features.
            </p>
          </div>

          <div className="highlight-card">
            <h3>Problem Solving</h3>
            <p>
              Understanding real-world challenges
              and turning them into practical solutions.
            </p>
          </div>

          <div className="highlight-card">
            <h3>Continuous Learning</h3>
            <p>
              Exploring new technologies and
              continuously improving my skills.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}

export default About
