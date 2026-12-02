
import './Experience.css'

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="container">

        <div className="experience-heading">
          <p className="section-label">MY JOURNEY</p>
          <h2>Work <span>Experience</span></h2>
          <p>
            My professional experience and the work
            I've been involved in as a developer.
          </p>
        </div>

        <div className="experience-timeline">

          <div className="experience-card">
            <div className="experience-date">
              October 2022 – Present
            </div>

            <div className="experience-details">
              <h3>Software Developer</h3>
              <h4>Alpine IT</h4>

              <p>
                Developing and maintaining software applications,
                implementing new features and building solutions
                to meet business requirements.
              </p>

              <ul>
                <li>
                  Developed, enhanced and maintained production applications using C#, .NET Framework,
                  .NET Core and ASP.NET MVC for internal and client-facing systems.
                </li>
                <li>
                  Developed and maintain RESTful APIs
                   to enable data exchange between systems and third-party integrations.
                </li>
                <li>
                  Worked with Python and Node.js for backend-related tasks, 
                  integrations and system functionality.
                </li>
                <li>
                  Designed, queried and optimized relational 
                  databases using MSSQL, MySQL and PostgreSQL.
                </li>
                <li>
                  Worked with JavaScript, HTML and CSS for web-based system interfaces.
                </li>
                 <li>
                  Participated in testing, deployment and post-release support to 
                  ensure reliable system operation in production
                </li>
                <li>
                  Wrote and maintained unit tests to ensure code reliability 
                  and maintainability
                </li>
                <li>
                  Work in Agile teams, contributing to sprint planning, 
                  estimation and backlog refinement.
                </li>


              </ul>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Experience
