
import './NailSalon.css'
import Footer from './Footer'

function NailSalon() {
  return (
    <main className="nail-salon-page">
      <div className="nail-salon-container">

        <a href="/#nail-salon" className="nail-salon-back">
          ← Back to Projects
        </a>

        <header className="nail-salon-header">
          <span className="project-label">REAL-WORLD PROJECT</span>
          <h1>Nail Business Booking Website</h1>
          <p>
            A business website developed for a nail service
            provider to showcase services and allow customers
            to book appointments online.
          </p>
        </header>

        <section className="nail-salon-section">
          <h2>Project Overview</h2>
          <p>
            This project involved developing a website for a
            nail service provider who wanted to establish an
            online presence and make it easier for customers
            to discover the business and book appointments.
          </p>
        </section>

        <section className="nail-salon-section">
          <h2>Business Requirements</h2>
          <p>
            The main objective was to provide customers with
            an accessible platform where they could learn
            about the business, explore the services offered
            and request appointments online.
          </p>
        </section>


<section className="nail-salon-section">
  <h2>Application Preview</h2>
  <p>
    A preview of the website developed for the nail
    service business.
  </p>

  <div className="nail-salon-preview">
    <img
      src="/images/nail-salon.png"
      alt="Nail business website homepage"
    />
  </div>
</section>


        <section className="nail-salon-section">
          <h2>Key Features</h2>

          <div className="nail-salon-features">
            <div className="nail-salon-feature">
              <h3>Business Information</h3>
              <p>
                Informational pages introducing the business
                and providing relevant details to customers.
              </p>
            </div>

            <div className="nail-salon-feature">
              <h3>Services</h3>
              <p>
                Dedicated information about the services
                offered by the nail business.
              </p>
            </div>

            <div className="nail-salon-feature">
              <h3>Appointment Booking</h3>
              <p>
                Online appointment booking functionality
                to simplify the booking process for customers.
              </p>
            </div>

            <div className="nail-salon-feature">
              <h3>Responsive Design</h3>
              <p>
                A user-friendly layout designed to work
                across different screen sizes and devices.
              </p>
            </div>
          </div>
        </section>

        <section className="nail-salon-section">
          <h2>Technologies Used</h2>
          <div className="nail-salon-tech">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
          </div>
        </section>

        <section className="nail-salon-section">
          <h2>My Contribution</h2>
          <p>
            I independently developed the website based on
            the business requirements, implementing the
            informational pages, service details and
            appointment booking functionality.
          </p>
          <p>
            This project provided practical experience in
            frontend development and translating a small
            business's requirements into a working website.
          </p>
        </section>

      </div>
      <Footer />
    </main>
  )
}

export default NailSalon
