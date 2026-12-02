
import './Contact.css'

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="container">

        {/* Section heading */}
        <div className="contact-heading">
          <p className="section-label">GET IN TOUCH</p>
          <h2>Let's Work <span>Together</span></h2>
          <p>
            Have an opportunity, a project or just want to connect?
            I'd be happy to hear from you.
          </p>
        </div>

        {/* Contact information */}
        <div className="contact-content">
          <div className="contact-info">
            <h3>Let's start a conversation</h3>

            <p>
              I'm always open to discussing new opportunities,
              interesting projects and ways to grow as a developer.
              Feel free to get in touch.
            </p>

            <div className="contact-details">

              <div className="contact-detail">
                <div className="contact-icon">@</div>
                <div>
                  <span>Email</span>
                  <a href="mailto:oscarramaphosa439@gmail.com">
                    oscarramaphosa439@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-icon">☎</div>
                <div>
                  <span>Phone</span>
                  
                    <p>063 952 7771 / 079 439 6391</p>
                  
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-icon">⌖</div>
                <div>
                  <span>Location</span>
                  <p>Johannesburg, South Africa</p>
                </div>
              </div>

            </div>

            <div className="contact-socials">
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
        </div>

      </div>
    </section>
  )
}

export default Contact
