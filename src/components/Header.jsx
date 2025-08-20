import React from "react";
import { Navbar, Nav, Container, Form, InputGroup } from "react-bootstrap";
import { FaSearch, FaUser, FaShoppingCart } from "react-icons/fa";
import './header.css'

const Header = () => {
  return (
    <>
     
      {/* Main Navbar */}
      <Navbar expand="lg" bg="white" className="shadow-sm py-3">
        <Container>
          {/* Logo */}
          <Navbar.Brand href="/" style={{ fontWeight: "bold", fontSize: "1.8rem", color: "#0d6efd" }}>
            eTrade
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="main-navbar" />
          <Navbar.Collapse id="main-navbar">
            <Nav className="mx-auto">
              <Nav.Link href="/" className="mx-2">Home</Nav.Link>
              <Nav.Link href="/shop" className="mx-2">Shop</Nav.Link>
              <Nav.Link href="/about" className="mx-2">About</Nav.Link>
              <Nav.Link href="/blog" className="mx-2">Blog</Nav.Link>
              <Nav.Link href="/contact" className="mx-2">Contact</Nav.Link>
            </Nav>

            {/* Icons */}
            <div className="d-flex align-items-center">
              <FaSearch size={20} style={{ marginRight: "20px", cursor: "pointer" }} />
              <FaUser size={20} style={{ marginRight: "20px", cursor: "pointer" }} />
              <FaShoppingCart size={20} style={{ cursor: "pointer" }} />
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
};

export default Header;
