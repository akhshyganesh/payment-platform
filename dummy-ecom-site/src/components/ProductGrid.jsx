import React from 'react';

function ProductGrid({ products, onAddToCart }) {
  return (
    <div className="products-grid">
      {products.map(product => (
        <div key={product.id} className="product-card">
          <div className="product-image">{product.emoji}</div>
          <h3 className="product-name">{product.name}</h3>
          <div className="product-price">${product.price.toFixed(2)}</div>
          <button 
            className="add-to-cart-btn"
            onClick={() => onAddToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductGrid;
