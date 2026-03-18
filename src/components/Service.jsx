
import React from 'react';
import { Link } from 'react-router-dom';

import icon from '../assets/images/icon.jpg';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

function Service() {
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


        
  <div className="servicePage">

      <h1>Our Premium Services 🛠️</h1>
        <p>Reliable maintenance, repair, and customization for your e-bikes and scooters.</p>

      {/* Service Cards */}
      <section className="serviceGrid">
        <div className="serviceCard">
          <h3>⚡ Battery Check & Upgrade</h3>
          <p>Optimize your battery life and upgrade to long-lasting power solutions.</p>
        </div>
        <div className="serviceCard">
          <h3>🛠️ Motor & Engine Tune-up</h3>
          <p>Ensure peak performance with expert motor maintenance and tuning.</p>
        </div>
        <div className="serviceCard">
          <h3>🚴 Brake & Suspension Service</h3>
          <p>Safety first! Smooth brakes and suspension adjustments for comfort.</p>
        </div>
        <div className="serviceCard">
          <h3>🔧 Tire & Wheel Care</h3>
          <p>Wheel alignment, puncture repair, and tire upgrades for a perfect ride.</p>
        </div>
        <div className="serviceCard">
          <h3>🎨 Custom Paint & Decals</h3>
          <p>Make your ride unique with custom colors, decals, and design options.</p>
        </div>
        <div className="serviceCard">
          <h3>⚙️ Full Service Package</h3>
          <p>Comprehensive maintenance package for all components of your bike or scooter.</p>
        </div>
      </section>

      {/* Call to Action */}
      <section className="serviceCTA">
        <h2>Book a Service Today!</h2>
        <p>Get your bike or scooter checked by our expert team.</p>
        <button>Schedule Now</button>
      </section>

    </div>
  

      
      
      
      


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

export default Service;

    