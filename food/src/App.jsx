
import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Menu from './pages/Menu';
import CartPage from './pages/CartPage';
import './App.css';

function App() {
  const [cart, setCart] = useState([]);

  return (
    <div className="App">
      <Header cartCount={cart.reduce((count, item) => count + item.quantity, 0)} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route 
          path="/menu/:category" 
          element={<Menu cart={cart} setCart={setCart} />} 
        />
        <Route 
          path="/cart" 
          element={<CartPage cart={cart} setCart={setCart} />} 
        />
      </Routes>
    </div>
  );
}

export default App;