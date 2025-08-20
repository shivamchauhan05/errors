import React from 'react';
import Header from '../components/Header';

const AboutPage = () => {
  return (
        <>
        <Header/>
    <div className="container py-5">
      <div className="row align-items-center">
        {/* Left Image */}
        <div className="col-md-6 mb-4 mb-md-0">
          <img 
            src="151e1b190696671.65bf5f3b19b1d.webp" 
            alt="About Us" 
            className="img-fluid rounded shadow" 
          />
        </div>

        {/* Right Content */}
        <div className="col-md-6">
          <h2 className="mb-3 text-primary">About eTrade</h2>
          <p className="text-muted">
            Welcome to <strong>eTrade</strong> – your ultimate destination for smart gadgets and modern accessories. 
            We are committed to delivering top-quality products that enhance your lifestyle, at affordable prices.
          </p>
          <p>
            Our journey began with a simple mission: to make technology accessible and convenient for everyone. 
            Today, we serve thousands of satisfied customers across the country with our wide range of products.
          </p>
          <h5 className="mt-4">Why Choose Us?</h5>
          <ul>
            <li>Premium Quality Products</li>
            <li>Affordable Prices</li>
            <li>Fast & Secure Delivery</li>
            <li>24/7 Customer Support</li>
          </ul>
          <a href="/contact" className="btn btn-primary mt-3">Contact Us</a>
        </div>
      </div>
    </div>
    </>
  );
};

export default AboutPage;
