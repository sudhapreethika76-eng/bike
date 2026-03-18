
import React from 'react';
import { Link } from 'react-router-dom';

import icon from '../assets/images/icon.jpg';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

function Contact() {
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


        <h2>Get in Touch 📞</h2>
        <p>Have questions or need assistance? We’re here to help!</p>
  
      

      

      {/* Contact Info */}
      <section className="contactInfo">
        <div className="infoCard">
          <h3>📍 Address</h3>
          <p>12/76 valluvar street,Anna nagar,Chennai</p>
        </div>
        <div className="infoCard">
          <h3>📧 Email</h3>
          <p>ecoride@.com</p>
        </div>
        <div className="infoCard">
          <h3>📞 Phone</h3>
          <p>+91 9842365882</p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="contactFormSection">
        <h2>Send Us a Message</h2>
        <form className="contactForm">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <input type="text" placeholder="Subject" />
          <textarea placeholder="Your Message" rows="6" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>

    
  {/* FAQ Accordion */}
      <section className="faq">
        <h2>Frequently Asked Questions</h2>
        <div className="faqItem">
          <button>Do you offer test rides? ✅</button>
          <div className="faqContent">
            <p>Yes! Book a test ride using our form above or call us directly.</p>
          </div>
        </div>
        <div className="faqItem">
          <button>What is the warranty on scooters and e-bikes? ✅</button>
          <div className="faqContent">
            <p>All our rides come with a 2-year warranty on motors and batteries.</p>
          </div>
        </div>
        <div className="faqItem">
          <button>Do you provide after-sales service? ✅</button>
          <div className="faqContent">
            <p>Absolutely! We have service centers in major cities.</p>
          </div>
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

export default Contact;

    