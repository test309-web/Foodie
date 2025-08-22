
import React from 'react';
import { Link } from 'react-router-dom';


const Home = () => {
  
  const restaurants = [
    {
      id: 1,
      name: "Le Gourmet Parisien",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8cmVzdGF1cmFudHxlbnwwfHwwfHw%3D&auto=format&fit=crop&w=500&q=60",
      description: "Cuisine française authentique",
      category: "French"
    },
    {
      id: 2,
      name: "La Pasta Italiana",
      image: "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8NXx8cmVzdGF1cmFudHxlbnwwfHwwfHw%3D&auto=format&fit=crop&w=500&q=60",
      description: "Pâtes fraîches italiennes",
      category: "Italian"
    },
    {
      id: 3,
      name: "Sakura Sushi",
      image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTh8fHJlc3RhdXJhbnR8ZW58MHx8MHx8&auto=format&fit=crop&w=500&q=60",
      description: "Sushi japonais traditionnel",
      category: "Japanese"
    },
    {
      id: 4,
      name: "Burger Mania",
      image: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8OXx8cmVzdGF1cmFudHxlbnwwfHwwfHw%3D&auto=format&fit=crop&w=500&q=60",
      description: "Burgers américains gourmands",
      category: "American"
    },
    {
      id: 5,
      name: "El Sombrero",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8NXx8Zm9vZHxlbnwwfHwwfHw%3D&auto=format&fit=crop&w=500&q=60",
      description: "Saveurs mexicaines épicées",
      category: "Mexican"
    },
    {
      id: 6,
      name: "Taj Mahal",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8cmVzdGF1cmFudHxlbnwwfHwwfHw%3D&auto=format&fit=crop&w=500&q=60",
      description: "Cuisine indienne authentique",
      category: "Indian"
    },
    {
      id: 7,
      name: "Dragon d'Or",
      image: "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8NXx8cmVzdGF1cmFudHxlbnwwfHwwfHw%3D&auto=format&fit=crop&w=500&q=60",
      description: "Spécialités chinoises",
      category: "Chinese"
    },
    {
      id: 8,
      name: "Siam Orchid",
      image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTh8fHJlc3RhdXJhbnR8ZW58MHx8MHx8&auto=format&fit=crop&w=500&q=60",
      description: "Saveurs thaïlandaises",
      category: "Thai"
    },
    {
      id: 9,
      name: "Opa! Taverna",
      image: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8OXx8cmVzdGF1cmFudHxlbnwwfHwwfHw%3D&auto=format&fit=crop&w=500&q=60",
      description: "Cuisine grecque méditerranéenne",
      category: "Greek"
    },
    {
      id: 10,
      name: "El Toro",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8NXx8Zm9vZHxlbnwwfHwwfHw%3D&auto=format&fit=crop&w=500&q=60",
      description: "Tapas et spécialités espagnoles",
      category: "Spanish"
    }
  ];

  return (
    <div className="home-page">
      <header className="hero-section">
        <h1>Bienvenue chez Foodie</h1>
        <p>Découvrez les meilleurs restaurants de la ville</p>
      </header>
      
      <section className="restaurants-section">
        <h2>Nos 10 Restaurants Partenaires</h2>
        <div className="restaurants-grid">
          {restaurants.map(restaurant => (
            <Link 
              key={restaurant.id} 
              to={`/menu/${restaurant.category}`}
              state={{ restaurant }}
              className="restaurant-card"
            >
              <img src={restaurant.image} alt={restaurant.name} />
              <div className="restaurant-info">
                <h3>{restaurant.name}</h3>
                <p>{restaurant.description}</p>
                <span className="restaurant-category">{restaurant.category}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;