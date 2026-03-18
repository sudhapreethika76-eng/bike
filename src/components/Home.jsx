
import React from 'react';
import { Link } from 'react-router-dom';

import icon from '../assets/images/icon.jpg';
import image1 from '../assets/images/c2.jpg';

import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

function Home() {
  return (
    <>
    
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'black' }}
      >
        <div className="container-fluid">
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              style={{ width: '45px', height: '45px', borderRadius: '10px' }}
            />
            ECORIDE
          </Link>

          <button
            className="navbar-toggler bg-white"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav">
              <li className="nav-item mx-1">
                <Link to="/" className="nav-link text-white">Home</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/products" className="nav-link text-white">Bike</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/Service" className="nav-link text-white">Service</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/contact" className="nav-link text-white">Contact Us</Link>
              </li>
            
          
        

      

      {/* Search Bar */}
        <li className="nav-item mx-2 mb-3 px-2">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        
        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>

<br></br>
      <section
        className="text-center text-white d-flex align-items-center justify-content-center"
        style={{
          backgroundImage: `url(${image1})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '90vh',
        }}
      >
        <div className="bg-dark bg-opacity-50 p-5 rounded">
          <h3 className="display-4 fw-bold mb-2">Ride Green, Ride Smart 🚴‍♂️</h3>
          <p className="lead mb-2">
            Discover premium scooters and e-bikes for a sustainable future.
          </p>
          <Link to="/products" className="btn btn-light btn-lg rounded-pill px-4">
            
            Shop Now
          </Link>
        </div>
      </section>

      
      

      

      {/* Featured Products */}
      <section className="featured">
        <h2>Featured Rides</h2>
        <div className="productGrid">
          <div className="productCard">
            <h3>⚡ Zoom E-Scooter</h3>
            <p>Top speed 45km/h, 60km range.</p>
            <button>Add to Cart</button>
          </div>
          <div className="productCard">
            <h3>🚴 Swift E-Bike</h3>
            <p>Lightweight, eco-friendly, perfect for city rides.</p>
            <button>Add to Cart</button>
          </div>
          <div className="productCard">
            <h3>🛵 Urban Glide</h3>
            <p>Compact design with long-lasting battery.</p>
            <button>Add to Cart</button>
          </div>
          <div className="productCard">
            <h3>🚴 Mountain E-Bike</h3>
            <p>Powerful motor, rugged build for rough terrains.</p>
            <button>Add to Cart</button>
          </div>
        </div>
      </section>

      {/* Top Brands */}
      <section className="brands">
        <h2>Top Brands</h2>
        <div className="brandGrid">
          <div className="brandCard">⚡ VoltX</div>
          <div className="brandCard">🚴 PedalPro</div>
          <div className="brandCard">🛵 UrbanZoom</div>
          <div className="brandCard">🔋 E-Power</div>
        </div>
      </section>

      {/* Performance Specs */}
      <section className="specs">
        <h2>Performance Specs</h2>
        <div className="specGrid">
          <div className="specCard">Top Speed: 45km/h</div>
          <div className="specCard">Battery Life: 60km</div>
          <div className="specCard">Motor: 500W</div>
          <div className="specCard">Weight: 18kg</div>
        </div>
      </section>

      
      {/* Special Offers */}
      <section className="offers">
        <h2>Special Offers</h2>
        <div className="offerGrid">
          <div className="offerCard">E-Scooter 10% Off</div>
          <div className="offerCard">E-Bike Free Charger</div>
          <div className="offerCard">Buy 1, Get 1 Accessory</div>
        </div>
      </section>

      {/* Reviews / Testimonials */}
      <section className="testimonials">
        <h2>Customer Reviews</h2>
        <div className="testimonialGrid">
          <div className="testimonialCard">“Amazing ride! Smooth and fast.”</div>
          <div className="testimonialCard">“Battery lasts long, highly recommended.”</div>
          <div className="testimonialCard">“Excellent customer service and quality.”</div>
        </div>
      </section>

      

      {/* Blog / Tips */}
      <section className="blog">
        <h2>Riding Tips & News</h2>
        <div className="blogGrid">
          <div className="blogCard">Top 5 E-Bike Maintenance Tips</div>
          <div className="blogCard">How to Extend Battery Life</div>
          <div className="blogCard">Choosing the Perfect Scooter</div>
        </div>
      </section>

      

      

      <br></br>
    
 <footer className="footer">
  <div className="footerContainer">

    {/* Brand */}
    <div className="footerBox">
      <h2 className="logo">EcoRide</h2>
      <p>
        Ride smart with our premium e-bikes & scooters. 
        Eco-friendly, powerful, and built for the future.
      </p>
    </div>

    {/* Quick Links */}
    <div className="footerBox">
      <h3>Quick Links</h3>
      <ul>
        <li>Home</li>
        <li>Products</li>
        <li>Service</li>
        <li>Contact</li>
      </ul>
    </div>

    {/* Services */}
    <div className="footerBox">
      <h3>Services</h3>
      <ul>
        <li>Test Ride</li>
        <li>Battery Service</li>
        <li>Warranty</li>
        <li>Support</li>
      </ul>
    </div>

    {/* Newsletter */}
    <div className="footerBox">
      <h3>Subscribe</h3>
      <p>Get latest offers & updates</p>
      <div className="footerInput">
        <input type="email" placeholder="Enter email" />
        <button>→</button>
      </div>
    </div>

  </div>

  {/* Bottom */}
  <div className="footerBottom">
    <p>© 2026 EcoRide. All Rights Reserved.</p>
  </div>
</footer>
 
    </>
  );
}

export default Home;
