import { useState } from "react";
import { motion } from "framer-motion";
import "../cart.css";

// Quantity controls for cart items
const CartQuantityControls = ({ value, onChange }) => {
  const increase = () => onChange(value + 1);
  const decrease = () => onChange(value > 1 ? value - 1 : 1);

  return (
    <div className="cart-quantity-controls">
      <button onClick={increase} className="cart-quantity-btn cart-plus">
        +
      </button>
      <span className="cart-quantity-value">{value}</span>
      <button
        onClick={decrease}
        disabled={value === 1}
        className={`cart-quantity-btn cart-minus${value === 1 ? " cart-disabled" : ""}`}
      >
        −
      </button>
    </div>
  );
};

// Main Cart component
const Cart = ({ setCartOpen }) => {
  const [items, setItems] = useState([
    { id: 1, name: "Pink Pooper", price: 15, quantity: 1, image: "assets/Product.JPG" },
    { id: 2, name: "Pink Pooper", price: 15, quantity: 1, image: "assets/Product.JPG" },
    { id: 3, name: "Pink Pooper", price: 15, quantity: 1, image: "assets/Product.JPG" }
  ]);

  // Update item quantity
  const updateQuantity = (id, newQuantity) => {
    setItems(prev =>
      prev.map(item => (item.id === id ? { ...item, quantity: newQuantity } : item))
    );
  };

  // Remove item from cart
  const removeItem = id => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  // Calculate total price
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <motion.div 
      className="cart-container"
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="cart-body">
        <div className="cart-header">
          <h1>Your Cart</h1>
          <img 
            src="assets/close-circle-icon.svg" 
            alt="close cart" 
            className="cart-close-icon"
            onClick={() => setCartOpen(false)}
          />
        </div>

        <div className="cart-divider"></div>

        <div className="cart-items">
          {items.map(item => (
            <div key={item.id} className="cart-item">
              <img className="cart-product-image" src={item.image} alt={item.name} />
              <div className="cart-product-details">
                <div className="cart-left">
                  <p className="cart-product-name">{item.name}</p>
                  <CartQuantityControls
                    value={item.quantity}
                    onChange={q => updateQuantity(item.id, q)}
                  />
                </div>
                <div className="cart-right">
                  <p className="cart-product-price">${(item.price * item.quantity).toFixed(2)}</p>
                  <img
                    src="assets/bin-icon.svg"
                    alt="remove from cart"
                    className="cart-remove-btn"
                    onClick={() => removeItem(item.id)}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-divider"></div>

        <div className="cart-footer">
          <p>Total</p>
          <p className="cart-total-price">${total.toFixed(2)}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default Cart;