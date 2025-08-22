
import React from 'react';
import { Link } from 'react-router-dom';


const CartPage = ({ cart, setCart }) => {
  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(itemId);
      return;
    }
    setCart(cart.map(item => 
      item.id === itemId ? { ...item, quantity: newQuantity } : item
    ));
  };

  // تأكد أن السعر رقم قبل استخدام toFixed()
  const totalPrice = cart.reduce((total, item) => {
    const price = typeof item.price === 'string' ? parseFloat(item.price) : item.price;
    return total + (price * item.quantity);
  }, 0);

  return (
    <div className="cart-page">
      <h1>Votre Panier</h1>
      
      {cart.length === 0 ? (
        <div className="empty-cart">
          <p>Votre panier est vide</p>
          <Link to="/" className="back-to-restaurants">
            ← Retour aux restaurants
          </Link>
        </div>
      ) : (
        <div className="cart-items">
          {cart.map(item => {
            // تحويل السعر إلى رقم إذا كان نصاً
            const price = typeof item.price === 'string' ? parseFloat(item.price) : item.price;
            
            return (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p>{price.toFixed(2)}€ x {item.quantity}</p>
                  <div className="quantity-controls">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  </div>
                </div>
                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                  Supprimer
                </button>
              </div>
            );
          })}
          
          <div className="cart-total">
            <h3>Total: {totalPrice.toFixed(2)}€</h3>
            <button className="checkout-btn">Passer la commande</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;