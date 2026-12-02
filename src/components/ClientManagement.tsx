
import './ClientManagement.css'
import Footer from './Footer'

function ClientManagement() {
  return (
    <main className="client-management-page">
      <div className="client-management-container">

        <a href="/#client-management" className="client-management-back">
          ← Back to Projects
        </a>

        <header className="client-management-header">
          <span className="project-label">PERSONAL PROJECT</span>
          <h1>Client & Contact Management System</h1>
          <p>
            An ASP.NET Core MVC application for managing clients
            and their associated contacts.
          </p>
        </header>

        <section className="client-management-section">
          <h2>Project Overview</h2>
          <p>
            This application provides a centralised way to manage
            client and contact information. It allows users to create,
            update and delete clients and contacts, as well as link
            multiple contacts to clients through a many-to-many
            relationship.
          </p>
        </section>

        <section className="client-management-section">
          <h2>Key Features</h2>

          <div className="client-management-features">
            <div className="client-management-feature">
              <h3>Client Management</h3>
              <p>
                Create, edit and delete client records.
              </p>
            </div>

            <div className="client-management-feature">
              <h3>Contact Management</h3>
              <p>
                Create, edit and delete contact records.
              </p>
            </div>

            <div className="client-management-feature">
              <h3>Client & Contact Linking</h3>
              <p>
                Link multiple contacts to clients using a
                many-to-many relationship.
              </p>
            </div>

            <div className="client-management-feature">
              <h3>Automatic Client Codes</h3>
              <p>
                Automatically generate unique six-character
                client codes based on client names.
              </p>
            </div>
          </div>
        </section>

        <section className="client-management-section">
          <h2>Database Design</h2>
          <p>
            The application uses a many-to-many relationship
            between Clients and Contacts, managed through a
            junction entity called ClientContact.
          </p>

          <div className="client-management-database">
            <div className="database-entity">
              <h3>Client</h3>
              <span>Client ID</span>
              <span>Client Name</span>
              <span>Client Code</span>
            </div>

            <div className="database-relationship">
              <span>Many-to-Many</span>
              <div className="relationship-line"></div>
            </div>

            <div className="database-entity">
              <h3>Contact</h3>
              <span>Contact ID</span>
              <span>Contact Details</span>
            </div>

            <div className="database-junction">
              <strong>ClientContact</strong>
              <span>Junction Entity</span>
              <span>Client ID + Contact ID</span>
            </div>
          </div>
        </section>

        <section className="client-management-section">
          <h2>Automatic Client Code Generation</h2>
          <p>
            Each client receives a unique six-character code
            consisting of three uppercase letters followed by
            three numbers.
          </p>

          <div className="client-code-examples">
            <div>
              <strong>First National Bank</strong>
              <span>FNB001</span>
            </div>
            <div>
              <strong>Protea</strong>
              <span>PRO002</span>
            </div>
            <div>
              <strong>IT</strong>
              <span>ITA001</span>
            </div>
          </div>

          <p>
            The first three letters are generated from the client
            name, using the initials for multi-word names and the
            first three letters for single-word names. Short names
            are padded alphabetically.
          </p>
        </section>

        <section className="client-management-section">
          <h2>Technologies Used</h2>
          <div className="client-management-tech">
            <span>C#</span>
            <span>ASP.NET Core MVC</span>
            <span>Entity Framework Core</span>
            <span>SQL Server</span>
            <span>Bootstrap</span>
          </div>
        </section>

        <section className="client-management-section">
          <h2>My Contribution</h2>
          <p>
            I independently designed and developed the application,
            handling the database structure, backend functionality
            and frontend. This project allowed me to work with
            relational database design, Entity Framework Core and
            the implementation of many-to-many relationships
            in a practical application.
          </p>
        </section>

      </div>
      <Footer />
    </main>
  )
}

export default ClientManagement
