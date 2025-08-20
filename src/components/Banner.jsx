import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import "./Banner.css"
const Banner = () => {
  return (
    <div
      style={{
        background: "linear-gradient(90deg, #f8f9fa, #e9ecef)",
        padding: "60px 0",
         position: "relative",
      }}
    >
              
      <Container className="container" style={{ width: "80%", maxWidth: "400px" }} >
        <Row className="align-items-center">
          {/* Left Content */}
          <Col md={6} className="text-center text-md-start mb-4 mb-md-0">
            <h1 style={{ fontSize: "2.5rem", fontWeight: "bold" }}>
              Enhance your 
              <br/>
              music Exprience
            </h1>
            <p style={{ fontSize: "1.2rem", color: "#6c757d", marginTop: "10px" }}>
              High-quality sound at the best price. Limited time offer!
            </p>
            <Button
              variant="primary"
              size="lg"
              style={{
                marginTop: "20px",
                padding: "12px 30px",
                fontSize: "1.1rem",
                borderRadius: "30px"
              }}
            >
              Shop Now
            </Button>
          </Col>

          {/* Right Image */}
          <Col  className="text-center">
            <img
              className="rotate-banner"
              src="ChatGPT Image Aug 16, 2025, 01_38_27 PM.png"
              alt="Headphones"
              style={{ 
                width: "150%",
                height:  "400px",
             objectfit: "contain",
                display: "block",
                
}
              }

            />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Banner;
             // style={{ maxWidth: "100%", height: "auto" }}
 //style={{width:"800px",height:"400px" 
