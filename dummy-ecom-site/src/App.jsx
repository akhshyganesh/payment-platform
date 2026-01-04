import React, { useState } from 'react';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import Checkout from './components/Checkout';

const PRODUCTS = [
  { id: 1, name: 'Premium Headphones', price: 299.99, emoji: '🎧' },
  { id: 2, name: 'Smart Watch', price: 399.99, emoji: '⌚' },
  { id: 3, name: 'Laptop Pro', price: 1299.99, emoji: '💻' },
  { id: 4, name: 'Wireless Mouse', price: 79.99, emoji: '🖱️' },
  { id: 5, name: 'Mechanical Keyboard', price: 159.99, emoji: '⌨️' },
  { id: 6, name: 'USB-C Hub', price: 89.99, emoji: '🔌' },
];

function App() {
  const [cart, setCart] = useState([]);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: ''
  });

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(productId);
    } else {
      setCart(cart.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  };

  const getTotalAmount = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  return (
    <>
      <header>
        <div className="container">
          <h1>🛒 Demo E-Commerce Store</h1>
        </div>
      </header>
      
      <div className="container">
        <ProductGrid products={PRODUCTS} onAddToCart={addToCart} />
        
        <Cart 
          cart={cart}
          onUpdateQuantity={updateQuantity}
          onRemove={removeFromCart}
          totalAmount={getTotalAmount()}
        />
        
        {cart.length > 0 && (
          <Checkout 
            totalAmount={getTotalAmount()}
            customerInfo={customerInfo}
            setCustomerInfo={setCustomerInfo}
            cart={cart}
          />
        )}
      </div>
    </>
  );
}

export default App;
