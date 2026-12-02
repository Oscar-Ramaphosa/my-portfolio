
import './FlowerShop.css'
import Footer from './Footer'

function FlowerShop() {
  return (
    <main className="flower-shop-page">
      <div className="flower-shop-container">

        <a href="/#flower-shop" className="flower-shop-back">
          ← Back to Projects
        </a>

        <header className="flower-shop-header">
          <span className="project-label">REAL-WORLD PROJECT</span>
          <h1>Flower Shop E-commerce Website</h1>
          <p>
            An e-commerce website developed for a flower business
            to support online sales and expand its digital presence.
          </p>
        </header>

        <section className="flower-shop-section">
          <h2>Project Overview</h2>
          <p>
            This project involved developing an e-commerce website
            for a flower business owner who wanted to make her
            products available to customers online. The website
            provides customers with a way to browse products,
            add items to their shopping cart and place orders
            through a simple online shopping experience.
          </p>
        </section>

        <section className="flower-shop-section">
          <h2>Business Requirements</h2>
          <p>
            The main goal was to give the business an online
            platform where customers could explore available
            flowers and place orders without having to visit
            the business in person.
          </p>
          <p>
            The solution also included administrative functionality
            to manage products and support the business's
            day-to-day sales operations.
          </p>
        </section>

        <section className="flower-shop-section">
          <h2>Key Features</h2>

          <div className="flower-shop-features">
            <div className="flower-shop-feature">
              <h3>Product Catalogue</h3>
              <p>
                Browse available flowers and view individual
                product details.
              </p>
            </div>

            <div className="flower-shop-feature">
              <h3>Shopping Cart</h3>
              <p>
                Add products to a shopping cart before placing
                an order.
              </p>
            </div>

            <div className="flower-shop-feature">
              <h3>Order Processing</h3>
              <p>
                Process customer orders through the website.
              </p>
            </div>

            <div className="flower-shop-feature">
              <h3>Checkout</h3>
              <p>
                Basic checkout functionality to support
                online purchases.
              </p>
            </div>

            <div className="flower-shop-feature">
              <h3>Product Management</h3>
              <p>
                Administrative functionality for managing
                products in the catalogue.
              </p>
            </div>

            <div className="flower-shop-feature">
              <h3>Responsive Design</h3>
              <p>
                A responsive layout designed to work across
                different screen sizes and devices.
              </p>
            </div>
          </div>
        </section>

        <section className="flower-shop-section">
          <h2>Technologies Used</h2>
          <div className="flower-shop-tech">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>PHP</span>
            <span>MySQL</span>
          </div>
        </section>

        <section className="flower-shop-section">
          <h2>My Contribution</h2>
          <p>
            I developed the e-commerce website, working across
            the frontend and backend. This included building
            the product catalogue, shopping cart, order
            processing functionality, checkout and administrative
            product management, together with the MySQL database
            integration.
          </p>
          <p>
            This project gave me practical experience in
            translating a real business requirement into
            a functional full-stack web application.
          </p>
        </section>

      </div>
      <Footer />
    </main>
  )
}

export default FlowerShop
