
import './ImageCompressor.css'
import Footer from './Footer'

function ImageCompressor() {
  return (
    <main className="image-compressor-page">
      <div className="image-compressor-container">

        <a href="/#image-compressor" className="image-compressor-back">
          ← Back to Projects
        </a>

        <header className="image-compressor-header">
          <span className="project-label">DESKTOP UTILITY</span>
          <h1>C# Image Compressor</h1>
          <p>
            A lightweight C# application that integrates with
            the Windows Explorer context menu, allowing users
            to compress images directly from File Explorer.
          </p>
        </header>

        <section className="image-compressor-section">
          <h2>Project Overview</h2>
          <p>
            This project involved developing a command-line
            application that simplifies image compression
            through Windows Explorer integration.
          </p>
          <p>
            Instead of opening a separate image editing
            application, users can right-click an image,
            select the compression option and let the
            application process it.
          </p>
        </section>

        <section className="image-compressor-section">
          <h2>How It Works</h2>

          <div className="image-compressor-steps">
            <div className="image-compressor-step">
              <span>01</span>
              <h3>Select an Image</h3>
              <p>
                Right-click a supported image file in
                Windows File Explorer.
              </p>
            </div>

            <div className="image-compressor-step">
              <span>02</span>
              <h3>Launch Compression</h3>
              <p>
                Select the compression option from the
                Windows context menu.
              </p>
            </div>

            <div className="image-compressor-step">
              <span>03</span>
              <h3>Process the Image</h3>
              <p>
                The application receives the image path
                through command-line arguments and
                processes the file.
              </p>
            </div>

            <div className="image-compressor-step">
              <span>04</span>
              <h3>Save the Result</h3>
              <p>
                The compressed image is saved with
                "_C" added to its filename.
              </p>
            </div>
          </div>
        </section>

        <section className="image-compressor-section">
          <h2>Key Features</h2>

          <div className="image-compressor-features">
            <div className="image-compressor-feature">
              <h3>Windows Explorer Integration</h3>
              <p>
                Adds a compression option to the Windows
                right-click context menu for quick access.
              </p>
            </div>

            <div className="image-compressor-feature">
              <h3>Image Processing</h3>
              <p>
                Uses ImageSharp to resize and compress
                supported image files.
              </p>
            </div>

            <div className="image-compressor-feature">
              <h3>Multiple Image Formats</h3>
              <p>
                Supports JPG, JPEG and PNG images.
              </p>
            </div>

            <div className="image-compressor-feature">
              <h3>Automatic File Handling</h3>
              <p>
                Processes selected image paths and
                appends "_C" to compressed filenames.
              </p>
            </div>
          </div>
        </section>

        <section className="image-compressor-section">
          <h2>Technologies Used</h2>

          <div className="image-compressor-tech">
            <span>C#</span>
            <span>.NET 8</span>
            <span>SixLabors ImageSharp</span>
            <span>Windows Explorer Integration</span>
          </div>
        </section>

        <section className="image-compressor-section">
          <h2>My Contribution</h2>
          <p>
            I independently developed the application,
            implemented the image processing functionality
            and configured the Windows Explorer context-menu
            integration.
          </p>
          <p>
            This project provided practical experience in
            C# console application development, handling
            command-line arguments, working with image
            processing libraries and integrating applications
            with the Windows environment.
          </p>
        </section>

      </div>
      <Footer />
    </main>
  )
}

export default ImageCompressor
