import React from 'react';
import Header from '../components/Header';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

const ContactPage = () => {
  return (
    <>
    <Header/>    
    <footer className="bg-dark text-white pt-4 pb-2">
      <div className="container">
        <div className="row">
          {/* About Section */}
          <div className="col-md-4 mb-3">
            <h5>e-Trade</h5>
            <p>Your one-stop shop for smart gadgets and accessories. Shop now and enjoy exclusive deals!</p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-3">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-white text-decoration-none">Home</a></li>
              <li><a href="/shop" className="text-white text-decoration-none">Shop</a></li>
              <li><a href="/about" className="text-white text-decoration-none">About Us</a></li>
              <li><a href="/contact" className="text-white text-decoration-none">Contact</a></li>
            </ul>
          </div>

          {/* Social Icons */}
          <div className="col-md-4 mb-3">
            <h5>Follow Us</h5>
            <div>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">
              <FaFacebook size={24} /> 
            </a> <br/>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">
              <FaTwitter size={24} />
            </a><br/> 
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">
              <FaInstagram size={24} />
            </a> <br/>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">
              <FaLinkedin size={24} />
            </a><br/>            </div>
          </div>
        </div>
        <hr className="border-top border-secondary" />
        <p className="text-center mb-0">© 2025 e-Trade. All rights reserved.</p>
      </div>
    </footer>
    </>
  );
};

export default ContactPage;
