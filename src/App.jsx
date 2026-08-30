import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ProductDescription from './components/ProductDescription';
import SearchBar from './components/SearchBar';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import { products as initialProducts } from './data/products';
import './index.css';

function App() {
  // State for products, search, sort
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('default');

  // State for cart with lazy initialization from localStorage
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Helper to sync state and localStorage
  const updateCart = (newCart) => {
    setCartItems(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  // Event Handlers
  const handleAddToCart = (product) => {
    const existingItem = cartItems.find((item) => item.id === product.id);
    if (existingItem) {
      handleIncrease(product.id);
    } else {
      updateCart([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  const handleIncrease = (id) => {
    const newCart = cartItems.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    updateCart(newCart);
  };

  const handleDecrease = (id) => {
    const item = cartItems.find(i => i.id === id);
    if (item && item.quantity === 1) {
      handleRemove(id);
    } else {
      const newCart = cartItems.map((i) =>
        i.id === id ? { ...i, quantity: i.quantity - 1 } : i
      );
      updateCart(newCart);
    }
  };

  const handleRemove = (id) => {
    const newCart = cartItems.filter((item) => item.id !== id);
    updateCart(newCart);
  };

  // Derived data
  const filteredProducts = initialProducts.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container" id="top">
      <Navbar />
      
      <main className="main-content">
        <ProductDescription />
        
        <div className="catalog-container">
          <div className="catalog-header-actions">
            <SearchBar value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          </div>
          
          <ProductList 
            products={filteredProducts} 
            cartItems={cartItems}
            onAddToCart={handleAddToCart}
            sortOrder={sortOrder}
            onSortChange={setSortOrder}
          />
        </div>

        <Cart 
          cartItems={cartItems}
          onIncrease={handleIncrease}
          onDecrease={handleDecrease}
          onRemove={handleRemove}
        />
      </main>
    </div>
  );
}

export default App;
