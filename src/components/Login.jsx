
import React from 'react';
import { Link } from 'react-router-dom';

import icon from '../assets/images/icon.jpg';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

function Login() {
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


        
    <div className="loginPage">

      <section className="loginHero">
        <div className="loginCard">
          <h2>Login to EcoRide</h2>
          <p>Access your account to book rides and view orders.</p>
          <form>
            <input type="email" placeholder="Email" required />
            <input type="password" placeholder="Password" required />
            <button type="submit">Login</button>
          </form>
          <p className="signupLink">
            Don't have an account? <a href="/signup">Sign Up</a>
          </p>
        </div>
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

export default Login;

    