import axios from 'axios';
import type { ApiResponse, Character, Episode, CharacterFilters } from '../types';

const BASE_URL = 'https://rickandmortyapi.com/api';

const api = axios.create({
  baseURL: BASE_URL,
});

export const fetchCharacters = async (
  filters: CharacterFilters
): Promise<ApiResponse<Character>> => {
  const params = new URLSearchParams();

  if (filters.name) params.append('name', filters.name);
  if (filters.status) params.append('status', filters.status);
  if (filters.species) params.append('species', filters.species);
  params.append('page', filters.page.toString());

  const response = await api.get<ApiResponse<Character>>(`/character?${params.toString()}`);
  return response.data;
};

export const fetchCharacterById = async (id: number): Promise<Character> => {
  const response = await api.get<Character>(`/character/${id}`);
  return response.data;
};

export const fetchEpisodeById = async (id: number): Promise<Episode> => {
  const response = await api.get<Episode>(`/episode/${id}`);
  return response.data;
};

export const fetchEpisodeByUrl = async (url: string): Promise<Episode> => {
  const response = await axios.get<Episode>(url);
  return response.data;
};
