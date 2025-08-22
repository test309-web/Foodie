
import { useNavigate } from 'react-router-dom';
import '../styles.css';

export default function Cart({ cart, updateQuantity, removeFromCart }) {
  const navigate = useNavigate();

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-header">
          <button onClick={() => navigate('/')} className="back-btn">
            ← Continuer les achats
          </button>
          <h1>Panier d'achat</h1>
        </div>
        
        <div className="empty-cart">
          <div className="empty-icon">🛒</div>
          <h2>Votre panier est vide</h2>
          <p>Ajoutez des plats délicieux à votre panier !</p>
          <button onClick={() => navigate('/')} className="shop-btn">
            Explorer les restaurants
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <button onClick={() => navigate('/')} className="back-btn">
          ← Continuer les achats
        </button>
        <h1>Panier d'achat ({cart.length} articles)</h1>
      </div>

      <div className="cart-items">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} className="cart-item-image" />
            
            <div className="cart-item-details">
              <h3>{item.name}</h3>
              <p className="item-restaurant">de {item.restaurant}</p>
              <p className="item-price">{item.price} €</p>
            </div>

            <div className="quantity-controls">
              <button 
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="quantity-btn"
              >
                -
              </button>
              <span className="quantity">{item.quantity}</span>
              <button 
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="quantity-btn"
              >
                +
              </button>
            </div>

            <button 
              onClick={() => removeFromCart(item.id)}
              className="remove-btn"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="summary-card">
          <h3>Récapitulatif de commande</h3>
          
          <div className="summary-row">
            <span>Sous-total:</span>
            <span>{calculateTotal().toFixed(2)} €</span>
          </div>
          
          <div className="summary-row">
            <span>Livraison:</span>
            <span>2.99 €</span>
          </div>
          
          <div className="summary-row total">
            <span>Total:</span>
            <span>{(calculateTotal() + 2.99).toFixed(2)} €</span>
          </div>
          
          <button className="checkout-btn">
            Commander maintenant
          </button>
        </div>
      </div>
    </div>
  );
}
          
          
          