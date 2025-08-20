import React from "react";
import products from "../data/product";
import ProductCard from "../components/ProductCard";

const ProductPage = () => {
  return (
    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", justifyContent: "center", marginTop: "20px" }}>
      {products.map((item) => (
        <ProductCard key={item.id} product={item} />
      ))}
    </div>
  );
};

export default ProductPage;
