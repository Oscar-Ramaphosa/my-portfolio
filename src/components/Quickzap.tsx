import Footer from './Footer'
import './QuickZap.css'
import {
  Keyboard,
  LayoutDashboard,
  MapPin,
  Smartphone
} from 'lucide-react'

function QuickZap() {
  return (
    <main className="quickzap-page">

      {/* Project introduction */}
      <section className="quickzap-hero">
        <div className="container">

          <a href="/#quickzap" className="back-link">
            ← Back to Projects
          </a>

          <div className="quickzap-hero-content">
            <span className="project-category">
              Professional Project · Independently Developed
            </span>

            <h1>
              Quick<span>Zap</span>
            </h1>

            <h2>
              Real-time Employee Availability
              & Presence Tracking
            </h2>

            <p>
              A multi-platform workplace communication solution
              designed to help receptionists and office staff
              instantly identify employee availability and
              on-site presence.
            </p>

            <div className="quickzap-tags">
              <span>C#</span>
              <span>Node.js</span>
              <span>Express.js</span>
              <span>PostgreSQL</span>
              <span>REST APIs</span>
              <span>Progressive Web App</span>
            </div>
          </div>

        </div>
      </section>

      {/* Project overview */}
      <section className="quickzap-overview">
        <div className="container">

          <div className="quickzap-section-heading">
            <p className="section-label">01 / OVERVIEW</p>
            <h2>About the <span>Project</span></h2>
          </div>

          <div className="quickzap-overview-content">
            <div>
              <p>
                QuickZap is a multi-platform application that
                provides real-time visibility into employee
                availability and physical presence within
                a workplace.
              </p>

              <p>
                The system consists of a Windows desktop
                application for employees, a live reception
                dashboard, a Node.js backend API, a PostgreSQL
                database and a Progressive Web App for mobile
                devices.
              </p>

              <p>
                Employees can update their availability using
                global keyboard shortcuts, while reception
                staff can monitor their status through a
                centralised dashboard.
              </p>
            </div>

            <div className="quickzap-overview-card">
              <h3>Project Highlights</h3>

              <div className="overview-stat">
                <strong>5</strong>
                <span>Integrated system components</span>
              </div>

              <div className="overview-stat">
                <strong>100%</strong>
                <span>Independently developed</span>
              </div>

              <div className="overview-stat">
                <strong>GPS</strong>
                <span>Location-based presence tracking</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* The challenge */}
      <section className="quickzap-challenge">
        <div className="container">

          <div className="quickzap-section-heading">
            <p className="section-label">02 / THE CHALLENGE</p>
            <h2>The Problem I Wanted to <span>Solve</span></h2>
          </div>

          <div className="challenge-content">
            <p>
              In busy workplaces such as car dealerships,
              receptionists and office staff often spend
              unnecessary time trying to locate colleagues
              or determine whether they are available.
            </p>

            <p>
              This usually involves making phone calls,
              sending messages or physically walking around
              the premises to find someone.
            </p>

            <p>
              I identified an opportunity to simplify this
              process by creating a system that allows
              employees to communicate their availability
              instantly, without interrupting their work.
            </p>
          </div>

        </div>
      </section>


      {/* Solution and key features */}
      <section className="quickzap-features">
        <div className="container">

          <div className="quickzap-section-heading">
            <p className="section-label">03 / THE SOLUTION</p>
            <h2>Key <span>Features</span></h2>
            <p className="features-intro">
              QuickZap brings together several integrated
              features to simplify employee communication
              and workplace visibility.
            </p>
          </div>

          <div className="features-grid">

            <div className="feature-card">
              <div className="feature-icon">
                <Keyboard size={25} />
              </div>
              <h3>Global Hotkeys</h3>
              <p>
                Employees can quickly update their availability
                using keyboard shortcuts. A single press marks
                them as busy, while a double press marks them
                as available.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <LayoutDashboard size={25} />
              </div>
              <h3>Live Reception Dashboard</h3>
              <p>
                Receptionists can monitor employee availability
                from a centralised dashboard, making it easier
                to identify who is available without making
                unnecessary calls.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <MapPin size={25} />
              </div>
              <h3>GPS & Geofencing</h3>
              <p>
                The mobile application shares employee location
                data with the backend, allowing the system to
                determine whether an employee is within the
                dealership premises.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <Smartphone size={25} />
              </div>
              <h3>Progressive Web App</h3>
              <p>
                Employees can access QuickZap through a mobile
                application experience, allowing location
                tracking and availability management from
                their devices.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* System architecture */}
      <section className="quickzap-architecture">
        <div className="container">

          <div className="quickzap-section-heading">
            <p className="section-label">04 / SYSTEM ARCHITECTURE</p>
            <h2>How the System <span>Works</span></h2>
            <p className="architecture-intro">
              QuickZap connects multiple applications through a
              central backend API, with PostgreSQL managing the
              system's data.
            </p>
          </div>

          <div className="architecture-diagram">

            {/* Applications */}
            <div className="architecture-clients">

              <div className="architecture-card">
                <span className="architecture-number">01</span>
                <h3>Windows Desktop App</h3>
                <p>C# · WPF · Systray</p>
                <span className="architecture-detail">
                  Sends availability updates
                </span>
              </div>

              <div className="architecture-card">
                <span className="architecture-number">02</span>
                <h3>Reception Dashboard</h3>
                <p>C# · WPF </p>
                <span className="architecture-detail">
                  Polls for employee statuses
                </span>
              </div>

              <div className="architecture-card">
                <span className="architecture-number">03</span>
                <h3>Mobile PWA</h3>
                <p>JavaScript · PWA</p>
                <span className="architecture-detail">
                  Sends GPS coordinates
                </span>
              </div>

            </div>

            {/* Application communication */}
            <div className="architecture-connection">
              <span>HTTP Requests · REST API</span>
              <div className="architecture-line">
                <span>↓</span>
              </div>
            </div>

            {/* Backend API */}
            <div className="architecture-card architecture-api">
              <span className="architecture-number">04</span>
              <h3>Backend API</h3>
              <p>Node.js · Express.js</p>
              <span className="architecture-detail">
                Handles requests, processes data and manages communication
              </span>
            </div>

            {/* Database communication */}
            <div className="architecture-connection">
              <span>Read & Write Data</span>
              <div className="architecture-line">
                <span>↓</span>
              </div>
            </div>

            {/* Database */}
            <div className="architecture-card architecture-database">
              <span className="architecture-number">05</span>
              <h3>PostgreSQL Database</h3>
              <p>Centralised Data Storage</p>
              <span className="architecture-detail">
                Stores employee statuses and location information
              </span>
            </div>

          </div>

          <div className="architecture-note">
            <strong>Communication method</strong>
            <p>
              The desktop application and mobile PWA send updates
              to the API using POST requests. The reception
              dashboard uses periodic GET requests (polling) to
              retrieve the latest employee statuses.
            </p>
          </div>

        </div>
      </section>
      <Footer />
    </main>
  )
}

export default QuickZap
