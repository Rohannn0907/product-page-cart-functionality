import React from "react";
import Button from "./Button";
import Badge from "./Badge";

function ProductCard({ product, inCart, onAddToCart }) {
  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img src={product.image} alt={product.name} className="product-image" />
        <div className="product-category">
          <Badge text={product.category} color="secondary" />
        </div>
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">₹{product.price.toLocaleString()}</p>
        <div className="product-actions">
          {inCart ? (
            <Button label="Added ✓" disabled={true} variant="outline" />
          ) : (
            <Button label="Add to Cart" onClick={() => onAddToCart(product)} variant="primary" />
          )}
          {inCart && <Badge text="In Cart" color="success" />}
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
