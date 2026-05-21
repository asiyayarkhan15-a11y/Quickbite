// Favorites context — persists favorite foods locally with AsyncStorage
// so they survive an app restart.
import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@quickbite_favorites';

const FavoritesContext = createContext(null);

export const useFavorites = () => useContext(FavoritesContext);

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);
  const [loaded, setLoaded] = useState(false);

  // Load saved favorites once when the app starts.
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          setFavorites(JSON.parse(raw));
        }
      } catch (e) {
        console.warn('Failed to load favorites', e);
      } finally {
        setLoaded(true);
      }
    })();
  }, []);

  // Persist the list to AsyncStorage whenever it changes.
  const persist = async (list) => {
    setFavorites(list);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      console.warn('Failed to save favorites', e);
    }
  };

  const isFavorite = (id) => favorites.some((f) => f.id === id);

  // Add a food item to favorites (ignores duplicates).
  const addFavorite = (food) => {
    if (isFavorite(food.id)) return;
    persist([...favorites, food]);
  };

  // Remove a single food item from favorites.
  const removeFavorite = (id) => {
    persist(favorites.filter((f) => f.id !== id));
  };

  // Toggle favorite state for a food item.
  const toggleFavorite = (food) => {
    if (isFavorite(food.id)) {
      removeFavorite(food.id);
    } else {
      addFavorite(food);
    }
  };

  // Remove every favorite.
  const clearFavorites = () => persist([]);

  const value = {
    favorites,
    loaded,
    isFavorite,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    clearFavorites,
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}
