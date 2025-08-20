import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import "./Banner.css"
const Firstbanner = () => {
  return (
    <div
      style={{
        background: "linear-gradient(90deg, #fff6f6, #fbeeee)",
        padding: "50px 0",
        position: "relative",
      }}
    >
      <Container>
        <Row className="align-items-center">
          {/* Left Side Content */}
          <Col md={6} className="text-center text-md-start mb-4 mb-md-0">
            <p style={{ color: "#ff4d4f", fontWeight: "bold", fontSize: "1rem" }}>
              Hot Deal In This Week
            </p>
            <h1 style={{ fontSize: "2.8rem", fontWeight: "bold", marginBottom: "20px" }}>
              Roco Wireless <br /> Headphone
            </h1>

            {/* Shop Now Button */}
            <Button
              variant="dark"
              style={{
                borderRadius: "30px",
                padding: "10px 25px",
                fontSize: "1rem",
                marginBottom: "15px",
              }}
            >
              Shop Now
            </Button>

            {/* Reviews */}
            <div style={{ display: "flex", alignItems: "center", marginTop: "15px" }}>
              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt="user1"
                style={{
                  width: "35px",
                  height: "35px",
                  borderRadius: "50%",
                  marginRight: "-10px",
                  border: "2px solid #fff",
                }}
              />
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="user2"
                style={{
                  width: "35px",
                  height: "35px",
                  borderRadius: "50%",
                  marginRight: "-10px",
                  border: "2px solid #fff",
                }}
              />
              <span style={{ marginLeft: "20px", fontSize: "0.9rem", color: "#6c757d" }}>
                ⭐⭐⭐⭐⭐ 100+ Reviews
              </span>
            </div>
          </Col>

          {/* Right Side Image */}
          <Col md={6} className="text-center position-relative">
            <img
              src="headphones_PNG7641.png"
              alt="Headphones"
              style={{ width: "80%", maxWidth: "400px" }}
            />
            {/* Price Tag */}
            <div
              style={{
                position: "absolute",
                top: "10%",
                right: "30%",
                backgroundColor: "#fff",
                borderRadius: "50%",
                padding: "15px 10px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                fontWeight: "bold",
              }}
            >
              From <br /> $49.00
            </div>
            {/* Small Watch Image */}
            <img
              className=""
              src="ChatGPT Image Aug 18, 2025, 12_20_46 PM.png"
              alt="Smartwatch"
              style={{
                position: "absolute",
                bottom: "2%",
                right: "2%",
                width: "100px",
                backgroundColor: " #fbeeee",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                border:"none"
                
              }}
            />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Firstbanner;
