// API service layer.
// API 1  -> TheMealDB (food items)
// API 2  -> RandomUser (used to generate restaurant / location data)

const MEALDB_BASE = 'https://www.themealdb.com/api/json/v1/1';
const RANDOMUSER_BASE = 'https://randomuser.me/api';

// Deterministic pseudo price/rating so the same meal always looks the same.
const priceFromId = (id) => {
  const n = parseInt(String(id).slice(-3), 10) || 100;
  return (5 + (n % 20) + 0.99).toFixed(2);
};
const ratingFromId = (id) => {
  const n = parseInt(String(id).slice(-2), 10) || 40;
  return (3.5 + (n % 15) / 10).toFixed(1);
};

// Map a raw TheMealDB meal object into our app's food shape.
const mapMeal = (meal) => ({
  id: meal.idMeal,
  name: meal.strMeal,
  category: meal.strCategory || 'Food',
  area: meal.strArea || '',
  image: meal.strMealThumb,
  instructions: meal.strInstructions || '',
  price: priceFromId(meal.idMeal),
  rating: ratingFromId(meal.idMeal),
});

// API 1: fetch a list of food items (search optional).
export const fetchFoods = async (query = '') => {
  const url = query
    ? `${MEALDB_BASE}/search.php?s=${encodeURIComponent(query)}`
    : `${MEALDB_BASE}/search.php?f=b`; // default seed list

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Server returned ${res.status}`);
  }
  const data = await res.json();
  if (!data.meals) {
    return [];
  }
  return data.meals.map(mapMeal);
};

// API 1: fetch a single food item's full details by id.
export const fetchFoodDetails = async (id) => {
  const res = await fetch(`${MEALDB_BASE}/lookup.php?i=${id}`);
  if (!res.ok) {
    throw new Error(`Server returned ${res.status}`);
  }
  const data = await res.json();
  if (!data.meals || !data.meals[0]) {
    throw new Error('Food item not found');
  }
  return mapMeal(data.meals[0]);
};

// API 1: fetch the list of food categories.
export const fetchCategories = async () => {
  const res = await fetch(`${MEALDB_BASE}/categories.php`);
  if (!res.ok) {
    throw new Error(`Server returned ${res.status}`);
  }
  const data = await res.json();
  return (data.categories || []).map((c) => ({
    id: c.idCategory,
    name: c.strCategory,
    image: c.strCategoryThumb,
  }));
};

// API 2: fetch nearby "restaurants".
// RandomUser gives us names, addresses and photos; we add ratings & hours.
export const fetchRestaurants = async (count = 8) => {
  const res = await fetch(`${RANDOMUSER_BASE}/?results=${count}&nat=us`);
  if (!res.ok) {
    throw new Error(`Server returned ${res.status}`);
  }
  const data = await res.json();

  const suffixes = ['Kitchen', 'Diner', 'Bistro', 'Grill', 'House', 'Cafe'];
  const hours = ['9:00 AM - 10:00 PM', '8:00 AM - 11:00 PM', '10:00 AM - 9:00 PM'];

  return (data.results || []).map((u, i) => {
    const loc = u.location;
    return {
      id: u.login.uuid,
      name: `${u.name.last}'s ${suffixes[i % suffixes.length]}`,
      address: `${loc.street.number} ${loc.street.name}, ${loc.city}, ${loc.state}`,
      rating: (3.6 + ((i * 7) % 14) / 10).toFixed(1),
      hours: hours[i % hours.length],
      image: u.picture.large,
      phone: u.phone,
    };
  });
};
