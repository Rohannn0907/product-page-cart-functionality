import React from "react";
import ProductCard from "./ProductCard";
import EmptyState from "./EmptyState";

function ProductList({ products, cartItems, onAddToCart, sortOrder, onSortChange }) {
  // Check if a product is in cart
  const isInCart = (productId) => cartItems.some((item) => item.id === productId);

  // Apply sorting
  const sortedProducts = [...products].sort((a, b) => {
    if (sortOrder === "low-to-high") return a.price - b.price;
    if (sortOrder === "high-to-low") return b.price - a.price;
    return 0; // default
  });

  return (
    <section id="products" className="products-section">
      <div className="products-header">
        <h2>All Products</h2>
        <div className="sort-controls">
          <label htmlFor="sort">Sort by:</label>
          <select 
            id="sort" 
            value={sortOrder} 
            onChange={(e) => onSortChange(e.target.value)}
            className="sort-select"
          >
            <option value="default">Default</option>
            <option value="low-to-high">Price: Low to High</option>
            <option value="high-to-low">Price: High to Low</option>
          </select>
        </div>
      </div>
      
      {sortedProducts.length === 0 ? (
        <EmptyState message="No products found matching your search." />
      ) : (
        <div className="product-grid">
          {sortedProducts.map((product) => (
            <ProductCard 
              key={product.id}
              product={product}
              inCart={isInCart(product.id)}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductList;
