
import './ImageOrganizer.css'
import Footer from './Footer'

function ImageOrganizer() {
  return (
    <main className="image-organizer-page">
      <div className="image-organizer-container">

        <a href="/#image-organizer" className="image-organizer-back">
          ← Back to Projects
        </a>

        <header className="image-organizer-header">
          <span className="project-label">PERSONAL PROJECT</span>
          <h1>Image Organizer & Tagger</h1>
          <p>
            A full-stack image management application built with
            ASP.NET Core and JavaScript.
          </p>
        </header>

        <section className="image-organizer-section">
          <h2>Project Overview</h2>
          <p>
            Image Organizer is a full-stack application that makes it
            easier to manage and search through large collections of
            images. It allows users to upload images, automatically
            extract metadata, view thumbnail previews and filter
            images using different criteria.
          </p>
        </section>

        <section className="image-organizer-section">
          <h2>The Problem</h2>
          <p>
            This project was inspired by a real-world situation where
            a family member needed to manage a large number of images.
            Finding and organising specific images became difficult,
            so I decided to build a solution that would make the
            process easier and more efficient.
          </p>
        </section>

        <section className="image-organizer-section">
          <h2>Application Preview</h2>
          <div className="image-organizer-screenshot">
            <img
              src="/images/image-organizer.png"
              alt="Image Organizer application showing image uploads, previews and filtering"
            />
          </div>
        </section>

        <section className="image-organizer-section">
          <h2>Key Features</h2>

          <div className="image-organizer-features">
            <div className="image-organizer-feature">
              <h3>Image Upload</h3>
              <p>Upload images through the REST API.</p>
            </div>

            <div className="image-organizer-feature">
              <h3>Automatic Metadata</h3>
              <p>
                Extract image information such as file name, type,
                orientation, size and upload date.
              </p>
            </div>

            <div className="image-organizer-feature">
              <h3>Image Previews</h3>
              <p>Display uploaded images as thumbnail previews.</p>
            </div>

            <div className="image-organizer-feature">
              <h3>Search & Filtering</h3>
              <p>
                Search by file name and filter images by file type
                and orientation.
              </p>
            </div>

            <div className="image-organizer-feature">
              <h3>Image Management</h3>
              <p>Delete uploaded images when they are no longer needed.</p>
            </div>
          </div>
        </section>

        <section className="image-organizer-section">
          <h2>Technologies Used</h2>
          <div className="image-organizer-tech">
            <span>C#</span>
            <span>ASP.NET Core Web API</span>
            <span>.NET 8</span>
            <span>Entity Framework Core</span>
            <span>SQL Server</span>
            <span>ImageSharp</span>
            <span>JavaScript</span>
            <span>HTML</span>
            <span>CSS</span>
            <span>Swagger / OpenAPI</span>
          </div>
        </section>

        <section className="image-organizer-section">
          <h2>My Contribution</h2>
          <p>
            I designed and developed the application, working across
            both the backend API and frontend. I implemented the
            image upload process, metadata extraction, database
            integration and frontend functionality for displaying,
            searching and managing images.
          </p>
        </section>

      </div>
      <Footer />
    </main>
  )
}

export default ImageOrganizer
