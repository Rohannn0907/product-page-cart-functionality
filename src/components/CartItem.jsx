import React from "react";
import Button from "./Button";

function CartItem({ item, onIncrease, onDecrease, onRemove, maxQty }) {
  const subtotal = item.price * item.quantity;
  
  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-image" />
      <div className="cart-item-details">
        <h4>{item.name}</h4>
        <p className="cart-item-price">₹{item.price.toLocaleString()}</p>
      </div>
      <div className="cart-item-controls">
        <div className="quantity-controls">
          <Button 
            label="−" 
            onClick={() => onDecrease(item.id)} 
            variant="outline" 
          />
          <span className="quantity-display">{item.quantity}</span>
          <Button 
            label="+" 
            onClick={() => onIncrease(item.id)} 
            disabled={item.quantity >= maxQty}
            variant="outline" 
          />
        </div>
        <p className="cart-item-subtotal">₹{subtotal.toLocaleString()}</p>
        <Button 
          label="Remove" 
          onClick={() => onRemove(item.id)} 
          variant="danger" 
        />
      </div>
    </div>
  );
}

export default CartItem;
