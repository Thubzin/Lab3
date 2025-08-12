import React from "react";
import "./ProductCard.css"; 

function ProductCard({ product }) {
  return (
    <li className="product-card">
      <img
        src={product.image}
        alt={product.title}
        className="product-image"
      />
      <p className="product-title">{product.title}</p>
      <p className="product-price">Price: ${product.price}</p>
    </li>
  );
}

export default ProductCard;
