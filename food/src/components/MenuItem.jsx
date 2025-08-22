
import React from 'react';

const MenuItem = ({ item, cart, setCart }) => {
  const addToCart = () => {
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
  };

  return (
    <div className="menu-item">
      <img src={item.image} alt={item.name} />
      <div className="item-info">
        <h3>{item.name}</h3>
        <p className="ingredients">{item.ingredients}</p>
        <p className="calories">{item.calories} calories</p>
        <div className="item-footer">
          <span className="price">{item.price.toFixed(2)}€</span>
          <button className="add-to-cart-btn" onClick={addToCart}>
            Ajouter au panier
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuItem;
          