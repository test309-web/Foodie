
const API_BASE = 'https://www.themealdb.com/api/json/v1/1';

export const fetchMenuByCategory = async (category) => {
  try {
    let apiUrl;
    
    switch(category) {
      case 'French':
        apiUrl = `${API_BASE}/filter.php?a=French`;
        break;
      case 'Italian':
        apiUrl = `${API_BASE}/filter.php?a=Italian`;
        break;
      case 'Japanese':
        apiUrl = `${API_BASE}/filter.php?a=Japanese`;
        break;
      case 'American':
        apiUrl = `${API_BASE}/search.php?s=burger`;
        break;
      case 'Mexican':
        apiUrl = `${API_BASE}/filter.php?a=Mexican`;
        break;
      case 'Indian':
        apiUrl = `${API_BASE}/filter.php?a=Indian`;
        break;
      case 'Chinese':
        apiUrl = `${API_BASE}/filter.php?a=Chinese`;
        break;
      case 'Thai':
        apiUrl = `${API_BASE}/filter.php?a=Thai`;
        break;
      case 'Greek':
        apiUrl = `${API_BASE}/filter.php?a=Greek`;
        break;
      case 'Spanish':
        apiUrl = `${API_BASE}/filter.php?a=Spanish`;
        break;
      default:
        apiUrl = `${API_BASE}/search.php?s=`;
    }

    const response = await fetch(apiUrl);
    if (!response.ok) throw new Error('Network response was not ok');
    
    const data = await response.json();
    if (!data.meals) throw new Error('No meals found');

    
    const mealsWithDetails = await Promise.all(
      data.meals.slice(0, 8).map(async (meal) => {
        const detailResponse = await fetch(`${API_BASE}/lookup.php?i=${meal.idMeal}`);
        const detailData = await detailResponse.json();
        return detailData.meals[0];
      })
    );

   
    return mealsWithDetails.map((meal, index) => {
      const ingredients = [];
      
      
      for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`];
        
        if (ingredient && ingredient.trim() !== '') {
          ingredients.push(`${measure || ''} ${ingredient}`.trim());
        }
      }

      return {
        id: meal.idMeal,
        name: meal.strMeal,
        price: (Math.random() * 15 + 5).toFixed(2), 
        ingredients: ingredients.filter(Boolean).slice(0, 5).join(', '),
        calories: Math.floor(Math.random() * 500 + 200),
        image: meal.strMealThumb,
        description: meal.strInstructions ? meal.strInstructions.substring(0, 120) + '...' : 'Description non disponible',
        category: meal.strCategory || category
      };
    });

  } catch (error) {
    console.error('Error fetching menu:', error);
    throw error;
  }
};

