import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Character } from '../types';

interface FavoritesState {
  favorites: Character[];
}

const loadFavoritesFromStorage = (): Character[] => {
  try {
    const stored = localStorage.getItem('rickAndMortyFavorites');
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Failed to load favorites from localStorage:', error);
  }
  return [];
};

const saveFavoritesToStorage = (favorites: Character[]) => {
  try {
    localStorage.setItem('rickAndMortyFavorites', JSON.stringify(favorites));
  } catch (error) {
    console.error('Failed to save favorites to localStorage:', error);
  }
};

const initialState: FavoritesState = {
  favorites: loadFavoritesFromStorage(),
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite: (state, action: PayloadAction<Character>) => {
      const exists = state.favorites.some((fav) => fav.id === action.payload.id);
      if (!exists) {
        state.favorites.push(action.payload);
        saveFavoritesToStorage(state.favorites);
      }
    },
    removeFavorite: (state, action: PayloadAction<number>) => {
      state.favorites = state.favorites.filter((fav) => fav.id !== action.payload);
      saveFavoritesToStorage(state.favorites);
    },
    toggleFavorite: (state, action: PayloadAction<Character>) => {
      const index = state.favorites.findIndex((fav) => fav.id === action.payload.id);
      if (index >= 0) {
        state.favorites.splice(index, 1);
      } else {
        state.favorites.push(action.payload);
      }
      saveFavoritesToStorage(state.favorites);
    },
  },
});

export const { addFavorite, removeFavorite, toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
