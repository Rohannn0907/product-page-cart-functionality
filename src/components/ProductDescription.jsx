import React from "react";

function ProductDescription() {
  return (
    <section id="description" className="description-section">
      <div className="description-content">
        <h2>Premium Quality for Everyday Life</h2>
        <p>
          Welcome to ShopLite, where quality meets convenience. We source the finest electronics, 
          home goods, and fitness equipment designed to elevate your daily routine. Browse our 
          curated collection below and find exactly what you need.
        </p>
      </div>
      <div className="description-image">
        <img 
          src="https://images.unsplash.com/photo-1491933382434-500287f9b54b?w=800&q=80" 
          alt="Premium lifestyle" 
        />
      </div>
    </section>
  );
}

export default ProductDescription;
