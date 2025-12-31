import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Character, CharacterFilters, ApiResponse } from '../types';
import { fetchCharacters, fetchCharacterById } from '../api/rickAndMorty';

interface CharactersState {
  characters: Character[];
  selectedCharacter: Character | null;
  filters: CharacterFilters;
  totalPages: number;
  totalCount: number;
  loading: boolean;
  error: string | null;
  detailLoading: boolean;
  detailError: string | null;
}

const initialState: CharactersState = {
  characters: [],
  selectedCharacter: null,
  filters: {
    name: '',
    status: '',
    species: '',
    page: 1,
  },
  totalPages: 0,
  totalCount: 0,
  loading: false,
  error: null,
  detailLoading: false,
  detailError: null,
};

export const getCharacters = createAsyncThunk<
  ApiResponse<Character>,
  CharacterFilters,
  { rejectValue: string }
>('characters/getCharacters', async (filters, { rejectWithValue }) => {
  try {
    const data = await fetchCharacters(filters);
    return data;
  } catch (error: unknown) {
    if (error && typeof error === 'object' && 'response' in error) {
      const axiosError = error as { response?: { status: number } };
      if (axiosError.response?.status === 404) {
        return { info: { count: 0, pages: 0, next: null, prev: null }, results: [] };
      }
    }
    return rejectWithValue('Failed to fetch characters');
  }
});

export const getCharacterById = createAsyncThunk<
  Character,
  number,
  { rejectValue: string }
>('characters/getCharacterById', async (id, { rejectWithValue }) => {
  try {
    const data = await fetchCharacterById(id);
    return data;
  } catch {
    return rejectWithValue('Failed to fetch character details');
  }
});

const charactersSlice = createSlice({
  name: 'characters',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<Partial<CharacterFilters>>) => {
      state.filters = { ...state.filters, ...action.payload, page: 1 };
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.filters.page = action.payload;
    },
    clearSelectedCharacter: (state) => {
      state.selectedCharacter = null;
      state.detailError = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCharacters.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCharacters.fulfilled, (state, action) => {
        state.loading = false;
        state.characters = action.payload.results;
        state.totalPages = action.payload.info.pages;
        state.totalCount = action.payload.info.count;
      })
      .addCase(getCharacters.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'An error occurred';
        state.characters = [];
      })
      .addCase(getCharacterById.pending, (state) => {
        state.detailLoading = true;
        state.detailError = null;
      })
      .addCase(getCharacterById.fulfilled, (state, action) => {
        state.detailLoading = false;
        state.selectedCharacter = action.payload;
      })
      .addCase(getCharacterById.rejected, (state, action) => {
        state.detailLoading = false;
        state.detailError = action.payload || 'An error occurred';
      });
  },
});

export const { setFilters, setPage, clearSelectedCharacter, clearError } =
  charactersSlice.actions;
export default charactersSlice.reducer;
