
import './Skills.css'

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="container">

        <div className="skills-heading">
          <p className="section-label">WHAT I WORK WITH</p>
          <h2>Technical <span>Skills</span></h2>
          <p>
            Technologies and tools I use to build, maintain
            and improve software applications.
          </p>
        </div>

        <div className="skills-grid">

          <div className="skill-card">
            <h3>Backend Development</h3>
            <div className="skill-list">
              <span>C#</span>
              <span>.NET</span>
              <span>ASP.NET MVC</span>
              <span>Python</span>
              <span>Node.js</span>
              <span>REST APIs</span>
            </div>
          </div>

          <div className="skill-card">
            <h3>Frontend Development</h3>
            <div className="skill-list">
              <span>JavaScript</span>
              <span>TypeScript</span>
              <span>Express.js</span>
              <span>React</span>
              <span>HTML</span>
              <span>CSS</span>
              <span>Bootstrap</span>
            </div>
          </div>

          <div className="skill-card">
            <h3>Databases</h3>
            <div className="skill-list">
              <span>Microsoft SQL Server</span>
              <span>MySQL</span>
              <span>PostgreSQL</span>
              <span>NoSQL</span>
            </div>
          </div>

          <div className="skill-card">
            <h3>Tools & Technologies</h3>
            <div className="skill-list">
              <span>Git</span>
              <span>GitHub</span>
              <span>Microsoft Azure</span>
              <span>Vite</span>
              <span>Lucide React</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Skills
