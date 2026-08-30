import React, { useState } from "react";
import CartItem from "./CartItem";
import EmptyState from "./EmptyState";
import Button from "./Button";

function Cart({ cartItems, onIncrease, onDecrease, onRemove }) {
  const [discountCode, setDiscountCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0); // e.g. 0.1 for 10%
  const MAX_QTY = 10;

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const discountAmount = subtotal * appliedDiscount;
  const finalTotal = subtotal - discountAmount;

  const handleApplyDiscount = (e) => {
    e.preventDefault();
    if (discountCode.trim().toUpperCase() === "SAVE10") {
      setAppliedDiscount(0.1);
    } else {
      setAppliedDiscount(0);
      alert("Invalid discount code");
    }
  };

  return (
    <section id="cart" className="cart-section">
      <div className="cart-header">
        <h2>Shopping Cart <span className="cart-count-badge">{totalItems}</span></h2>
      </div>

      {cartItems.length === 0 ? (
        <EmptyState message="Your cart is empty. Start shopping!" />
      ) : (
        <div className="cart-content">
          <div className="cart-items-list">
            {cartItems.map((item) => (
              <CartItem 
                key={item.id} 
                item={item} 
                onIncrease={onIncrease}
                onDecrease={onDecrease}
                onRemove={onRemove}
                maxQty={MAX_QTY}
              />
            ))}
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal ({totalItems} items)</span>
              <span>₹{subtotal.toLocaleString()}</span>
            </div>
            
            {appliedDiscount > 0 && (
              <div className="summary-row discount-row">
                <span>Discount (10%)</span>
                <span>-₹{discountAmount.toLocaleString()}</span>
              </div>
            )}

            <div className="summary-row total-row">
              <span>Total</span>
              <span>₹{finalTotal.toLocaleString()}</span>
            </div>

            <form onSubmit={handleApplyDiscount} className="discount-form">
              <input 
                type="text" 
                placeholder="Promo Code (e.g. SAVE10)" 
                value={discountCode}
                onChange={(e) => setDiscountCode(e.target.value)}
                className="discount-input"
              />
              <Button type="submit" label="Apply" variant="outline" />
            </form>

            <Button label="Proceed to Checkout" variant="primary" />
          </div>
        </div>
      )}
    </section>
  );
}

export default Cart;
