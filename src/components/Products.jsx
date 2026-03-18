
import React from 'react';
import { Link } from 'react-router-dom';

import icon from '../assets/images/icon.jpg';
import image1 from '../assets/images/i1.avif';
import image2 from '../assets/images/i2.avif';
import image3 from '../assets/images/i3.avif';
import image4 from '../assets/images/i4.jpg';
import image5 from '../assets/images/i5.avif';
import image6 from '../assets/images/i6.avif';
import image7 from '../assets/images/i7.avif';
import image8 from '../assets/images/i8.avif';
import image9 from '../assets/images/i9.jpg';
import image10 from '../assets/images/i10.avif';

import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

function Products() {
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
<h1>🚴 Explore Our Rides</h1>
        <p>Premium scooters & e-bikes for every rider</p>
    
      <section className="productGrid">
        <div className="productCard">
          <img src={image1} alt="Zoom E-Scooter" />
          <h3>⚡ Zoom E-Scooter</h3>
          
          <button>Add to Cart</button>
        </div>

        <div className="productCard">
          <img src={image2} alt="Urban Glide" />
          <h3>🛵 Urban Glide</h3>
        
          <button>Add to Cart</button>
        </div>

        <div className="productCard">
          <img src={image3} alt="Swift E-Bike" />
          <h3>🚴 Swift E-Bike</h3>
          
          <button>Add to Cart</button>
        </div>

        <div className="productCard">
          <img src={image4} alt="Mountain E-Bike" />
          <h3>🚴 Mountain E-Bike</h3>
          
          <button>Add to Cart</button>
        </div>

    


        <div className="productCard">
          <img src={image5} alt="Zoom E-Scooter" />
          <h3>⚡Volt X </h3>
          
          <button>Add to Cart</button>
        </div>



        <div className="productCard">
          <img src={image6} alt="Zoom E-Scooter" />
          <h3>🛵 City Sprint</h3>
          
          <button>Add to Cart</button>
        </div>



        <div className="productCard">
          <img src={image7} alt="Zoom E-Scooter" />
          <h3>🚴 Eco Cruiser</h3>
          
          <button>Add to Cart</button>
        </div>



        <div className="productCard">
          <img src={image8} alt="Zoom E-Scooter" />
          <h3>🚴 Swift E-Bike</h3>
          
          <button>Add to Cart</button>
        </div>



        <div className="productCard">
          <img src={image9} alt="Zoom E-Scooter" />
          <h3>🚴 Trail Blazer</h3>
          
          <button>Add to Cart</button>
        </div>



        <div className="productCard">
          <img src={image10} alt="Zoom E-Scooter" />
          <h3>⚡ Neon Rider</h3>
          
          <button>Add to Cart</button>
        </div>

      </section>
    
  

      
      
      {/* CTA */}
      <section className="cta">
        <h2>Ready to Ride?</h2>
        <button>Shop Now</button>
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

export default Products;
