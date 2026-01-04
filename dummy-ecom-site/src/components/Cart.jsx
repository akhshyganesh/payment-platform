import React from 'react';

function Cart({ cart, onUpdateQuantity, onRemove, totalAmount }) {
  if (cart.length === 0) {
    return (
      <div className="cart-section">
        <h2>Shopping Cart</h2>
        <div className="cart-empty">Your cart is empty</div>
      </div>
    );
  }

  return (
    <div className="cart-section">
      <h2>Shopping Cart ({cart.length} {cart.length === 1 ? 'item' : 'items'})</h2>
      <div className="cart-items">
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-info">
              <div className="cart-item-name">{item.emoji} {item.name}</div>
              <div className="cart-item-price">${item.price.toFixed(2)} each</div>
            </div>
            <div className="cart-item-quantity">
              <button 
                className="qty-btn"
                onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button 
                className="qty-btn"
                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              >
                +
              </button>
            </div>
            <div style={{ fontWeight: 600, minWidth: '100px', textAlign: 'right' }}>
              ${(item.price * item.quantity).toFixed(2)}
            </div>
            <button 
              className="remove-btn"
              onClick={() => onRemove(item.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      <div className="cart-total">
        Total: ${totalAmount.toFixed(2)}
      </div>
    </div>
  );
}

export default Cart;
