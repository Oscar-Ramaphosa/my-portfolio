
import './Projects.css'

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="container">

        {/* Section heading */}
        <div className="projects-heading">
          <p className="section-label">MY WORK</p>
          <h2>Featured <span>Projects</span></h2>
          <p>
            A selection of professional and personal projects
            that showcase my experience, technical skills,
            and problem-solving approach.
          </p>
        </div>

        {/* Featured project */}
        <div className="featured-project" id = "quickzap">
          <div className="featured-content">
            <span className="project-category">
              Professional Project
            </span>

            <h3>QuickZap</h3>

            <p>
              A salesperson availability and location tracking
              solution developed to improve communication and
              coordination within a car dealership.
            </p>

            <p>
              The system allows receptionists to check salesperson
              availability, while location tracking helps identify
              when salespeople are away from the dealership.
            </p>

            <div className="project-technologies">
              <span>Node.js</span>
              <span>REST APIs</span>
              <span>JavaScript</span>
              <span>GPS</span>
              <span>Database</span>
            </div>

            <a href="/projects/quickzap" className="project-link">
              View Project Details →
            </a>
          </div>

<div className="featured-visual">
  <div className="quickzap-preview">
    <div className="preview-header">
      <span>QuickZap Dashboard</span>
      <span className="preview-status">System Online</span>
    </div>

    <img
      src="/images/quickzap-dashboard.png"
      alt="QuickZap employee availability dashboard"
      className="quickzap-dashboard-image"
    />
  </div>
</div>


          
        </div>

        {/* Other projects */}
        <div className="projects-grid">

          <div className="project-card" id="image-organizer">
            <div className="project-icon">01</div>
            <h3>Image Organizer & Tagger</h3>
            <p>
              A web API that allows users to upload, organise,
              tag and manage images, including thumbnail generation
              and metadata storage.
            </p>
            <div className="project-technologies">
              <span>C#</span>
              <span>.NET 8</span>
              <span>SQL Server</span>
              <span>ImageSharp</span>
            </div>
            <a href="/projects/image-organizer" className="project-link">
               View Project Details →
            </a>
          </div>

          <div className="project-card" id="client-management">
            <div className="project-icon">02</div>
            <h3>Client & Contact Management</h3>
            <p>
              A management application built to organise
              clients and their contacts using a many-to-many
              relationship.
            </p>
            <div className="project-technologies">
              <span>ASP.NET Core MVC</span>
              <span>C#</span>
              <span>SQL Server</span>
              <span>Bootstrap</span>
            </div>
            <a href="/projects/client-management" className="project-link">
                View Project Details →
            </a>
            
          </div>

          <div className="project-card" id="flower-shop">
            <div className="project-icon">03</div>
            <h3>Flower E-commerce Website</h3>
            <p>
              An e-commerce website built to display products
              and provide a simple online shopping experience.
            </p>
            <div className="project-technologies">
              <span>PHP</span>
              <span>MySQL</span>
              <span>JavaScript</span>
              <span>HTML & CSS</span>
            </div>

            <a href="/projects/flower-shop" className="project-link">
               View Project Details →
            </a>
            
          </div>

          <div className="project-card" id="nail-salon">
            <div className="project-icon">04</div>
            <h3>Nail Salon Booking</h3>
            <p>
              A website concept designed to showcase salon
              services and allow customers to request bookings.
            </p>
            <div className="project-technologies">
              <span>JavaScript</span>
              <span>HTML</span>
              <span>CSS</span>
            </div>
            <a href="/projects/nail-salon" className="project-link">
                  View Project Details →
            </a>
          </div>

          <div className="project-card" id="image-compressor" >
            <div className="project-icon">05</div>
            <h3>C# Image Compressor</h3>
            <p>
              A Windows utility that allows images to be
              compressed directly through the Windows Explorer
              context menu.
            </p>
            <div className="project-technologies">
              <span>C#</span>
              <span>.NET Framework</span>
              <span>Windows</span>
            </div>
            <a href="/projects/image-compressor" className="project-link">
              View Project Details →
            </a>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Projects
