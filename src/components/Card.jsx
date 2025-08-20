import React from "react";
import './card.css'
import { Card, Container, Row, Col } from "react-bootstrap";
import { FaMobileAlt, FaLaptop, FaKeyboard, FaTv, FaNetworkWired, FaGamepad } from "react-icons/fa";

const categories = [
  { name: "Phones", icon: <FaMobileAlt size={40} color="#0d6efd" /> },
  { name: "Computers", icon: <FaLaptop size={40} color="#0d6efd" /> },
  { name: "Accessories", icon: <FaKeyboard size={40} color="#0d6efd" /> },
  { name: "Laptops", icon: <FaLaptop size={40} color="#0d6efd" /> },
  { name: "Monitors", icon: <FaTv size={40} color="#0d6efd" /> },
  { name: "Networking", icon: <FaNetworkWired size={40} color="#0d6efd" /> },
  { name: "PC Gaming", icon: <FaGamepad size={40} color="#0d6efd" /> }
];

const Cards = () => {
  return (
    <div style={{ padding: "40px 0", background: "#fff" }}>
      <Container>
        <h4 className="mb-4" style={{ fontWeight: "bold" }}>Browse by Category</h4>
        <Row>
          {categories.map((cat, index) => (
            <Col key={index} xs={6} sm={4} md={3} lg={2} className="mb-4">
              <Card className="shadow-sm text-center p-3 border-0 category-card">
                {cat.icon}
                <Card.Body>
                  <Card.Title style={{ fontSize: "14px", marginTop: "10px" }}>{cat.name}</Card.Title>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Cards;
