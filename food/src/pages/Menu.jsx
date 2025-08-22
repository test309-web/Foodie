
import React, { useState, useEffect } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { fetchMenuByCategory } from '../api/mealDb';
import './Menu.css';

const Menu = ({ cart, setCart }) => {
  const { category } = useParams();
  const location = useLocation();
  const restaurant = location.state?.restaurant;
  
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    const loadMenu = async () => {
      try {
        setLoading(true);
        const menuData = await fetchMenuByCategory(category);
        setMenuItems(menuData);
      } catch (err) {
        setError('Erreur de chargement du menu');
        console.error('Error loading menu:', err);
      } finally {
        setLoading(false);
      }
    };

    loadMenu();
  }, [category]);

  const addToCart = (item) => {
    const itemWithNumericPrice = {
      ...item,
      price: typeof item.price === 'string' ? parseFloat(item.price) : item.price
    };
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
      setCart(cart.map(cartItem => 
        cartItem.id === item.id 
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
    
    alert(`${item.name} ajouté au panier!`);
    setSelectedItem(null);
  };

  if (loading) {
    return (
      <div className="menu-page">
        <div className="loading">Chargement du menu...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="menu-page">
        <div className="error">{error}</div>
        <Link to="/" className="back-button">← Retour aux restaurants</Link>
      </div>
    );
  }

  if (selectedItem) {
    return (
      <div className="menu-page">
        <div className="item-detail">
          <button className="back-button" onClick={() => setSelectedItem(null)}>
            ← Retour au menu
          </button>
          
          <img src={selectedItem.image} alt={selectedItem.name} className="detail-image" />
          
          <div className="detail-content">
            <h1>{selectedItem.name}</h1>
            <p className="detail-price">{selectedItem.price}€</p>
            
            <div className="detail-section">
              <h3>Ingrédients</h3>
              <p>{selectedItem.ingredients}</p>
            </div>
            
            <div className="detail-section">
              <h3>Description</h3>
              <p>{selectedItem.description}</p>
            </div>
            
            <div className="detail-section">
              <h3>Informations nutritionnelles</h3>
              <p>Calories: {selectedItem.calories} kcal</p>
            </div>
            
            <button 
              className="add-to-cart-btn large"
              onClick={() => addToCart(selectedItem)}
            >
              Ajouter au panier - {selectedItem.price}€
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="menu-page">
      <header className="menu-header">
        <Link to="/" className="back-button">← Retour aux restaurants</Link>
        <div className="restaurant-info">
          <h1>{restaurant?.name || category} Menu</h1>
          <p>{restaurant?.description || `Découvrez nos délicieux plats ${category}`}</p>
        </div>
      </header>

      <section className="menu-section">
        <h2>Notre Menu</h2>
        <div className="menu-grid">
          {menuItems.map(item => (
            <div key={item.id} className="menu-item-card">
              <img src={item.image} alt={item.name} />
              <div className="menu-item-info">
                <h3>{item.name}</h3>
                <p className="item-ingredients">{item.ingredients}</p>
                <div className="item-footer">
                  <span className="item-price">{item.price}€</span>
                  <div className="item-actions">
                    <button 
                      className="view-details-btn"
                      onClick={() => setSelectedItem(item)}
                    >
                      Détails
                    </button>
                    <button 
                      className="add-to-cart-btn"
                      onClick={() => addToCart(item)}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Menu;
