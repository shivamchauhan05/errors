import React from "react";
import "./ProductCard.css"
const ProductCard = ({ product }) => {
  return (
    <div style={styles.card} className="cards">
      <img src={product.image} alt={product.name} style={styles.image} />
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      {product.timer && (
        <p style={{ color: "red", fontWeight: "bold" }}>Offer ends in {product.timer}</p>
      )}
      <button style={styles.button1}>Add to Cart</button> <br></br>
      <button style={styles.button2}>Add review</button>

    </div>
  );
};

const styles = {
  card: {
    borderRadius: "10px",
    padding: "`10px",
    textAlign: "center",
    width: "300px",
    height:"350px",
    marginTop:"20px"
  },
  image: {
    width: "50%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "8px",
    paddingTop:"20px"
  },
  button1: {
    backgroundColor: "#0d6efd",
    color: "#fff",
    padding: "10px",
    border: "none",
    borderRadius: "5px",
    marginTop: "10px",
    cursor: "pointer",
    width:"200px"
  },
  button2: {
    backgroundColor: "#f70c46ff",
    color: "#fff",
    padding: "10px",
    border: "none",
    borderRadius: "5px",
    marginTop: "10px",
    cursor: "pointer",
    width:"200px"

  },
  

};

export default ProductCard;
